#!/usr/bin/env python3
"""Transcribe audio con Whisper (palabra a palabra) y lo compara con el texto esperado.

Sirve para dos cosas: detectar locuciones dañadas (palabras cortadas, ausentes o inventadas) y
obtener los tiempos de cada palabra para sincronizar subtítulos y cortes.
Uso: stt.py <salida.json> <modelo> <archivo> [<archivo> ...]   (caché por contenido del archivo)
Se ejecuta con el entorno local: work/venv/bin/python pipeline/stt.py ...
"""
import sys, json, os, hashlib, re, unicodedata

LANG = os.environ.get('TMA_LANG', 'en')

def norm(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c))
    t = t.lower().replace('24/7', 'twenty four seven').replace('24-7', 'twenty four seven').replace('%', ' percent')
    t = re.sub(r"[’']", '', t)
    return re.findall(r'[a-z0-9]+', t)

def main():
    out, model_name, files = sys.argv[1], sys.argv[2], sys.argv[3:]
    cache = json.load(open(out)) if os.path.exists(out) else {}
    todo = []
    for f in files:
        h = hashlib.sha1(open(f, 'rb').read()).hexdigest()[:16]
        if cache.get(f, {}).get('sha') != h:
            todo.append((f, h))
    if todo:
        import whisper
        model = whisper.load_model(model_name)
        for f, h in todo:
            r = model.transcribe(f, language=LANG, word_timestamps=True, fp16=False, condition_on_previous_text=False, temperature=0)
            words = [{'w': w['word'].strip(), 's': round(w['start'], 2), 'e': round(w['end'], 2)} for s in r['segments'] for w in s['words']]
            cache[f] = {'sha': h, 'text': r['text'].strip(), 'words': words}
            json.dump(cache, open(out, 'w'), indent=0)
    print('transcritos', len(todo), 'en caché', len(files) - len(todo))

if __name__ == '__main__':
    main()
