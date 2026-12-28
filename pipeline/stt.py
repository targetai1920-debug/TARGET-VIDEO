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

GAP = 1.0
def pack(todo, limit=26.0):
    """Agrupa frases cortas en tandas de menos de 30 s (Whisper tarda lo mismo con 3 s que con 30 s)."""
    import wave
    packs, cur, t = [], [], 0.0
    for f, h in todo:
        w = wave.open(f); d = w.getnframes() / w.getframerate(); w.close()
        if cur and t + d > limit: packs.append(cur); cur, t = [], 0.0
        cur.append((f, h, t, t + d)); t += d + GAP
    if cur: packs.append(cur)
    return packs

def join(p):
    import wave, tempfile
    path = os.path.join(tempfile.gettempdir(), f'stt_pack_{os.getpid()}.wav'); o = None
    for f, *_ in p:
        w = wave.open(f)
        if o is None: o = wave.open(path, 'w'); o.setparams(w.getparams())
        o.writeframes(w.readframes(w.getnframes())); o.writeframes(b'\0' * int(GAP * w.getframerate()) * w.getsampwidth() * w.getnchannels()); w.close()
    o.close(); return path

def engine(model_name):
    """Devuelve transcribir(archivo) → (texto, palabras). Usa faster-whisper si el entorno lo tiene (4× más rápido)."""
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        import whisper
        model = whisper.load_model(model_name)
        def run(f):
            r = model.transcribe(f, language=LANG, word_timestamps=True, fp16=False, condition_on_previous_text=False, temperature=0)
            return r['text'].strip(), [{'w': w['word'].strip(), 's': round(w['start'], 2), 'e': round(w['end'], 2)} for s in r['segments'] for w in s['words']]
        return run
    os.environ.setdefault('HF_HOME', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'work/hf'))
    model = WhisperModel(model_name, device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('TMA_THREADS', os.cpu_count() or 4)))
    def run(f):
        segs = list(model.transcribe(f, language=LANG, word_timestamps=True, condition_on_previous_text=False, temperature=0)[0])
        return ''.join(s.text for s in segs).strip(), [{'w': w.word.strip(), 's': round(float(w.start), 2), 'e': round(float(w.end), 2)} for s in segs for w in s.words]
    return run

def main():
    out, model_name, files = sys.argv[1], sys.argv[2], sys.argv[3:]
    cache = json.load(open(out)) if os.path.exists(out) else {}
    todo = []
    for f in files:
        h = hashlib.sha1(open(f, 'rb').read()).hexdigest()[:16]
        if cache.get(f, {}).get('sha') != h:
            todo.append((f, h))
    if todo:
        run = engine(model_name)
        packs = pack(todo) if os.environ.get('TMA_PACK', '1') == '1' and LANG != 'en' else [[(f, h, 0.0, 1e9)] for f, h in todo]
        for p in packs:
            src = p[0][0] if len(p) == 1 else join(p)
            text, words = run(src)
            for f, h, a, b in p:
                ww = [{'w': w['w'], 's': round(max(0.0, w['s'] - a), 2), 'e': round(max(0.0, min(w['e'], b) - a), 2)} for w in words if a - GAP / 2 <= (w['s'] + w['e']) / 2 < b + GAP / 2]
                cache[f] = {'sha': h, 'text': text if len(p) == 1 else ' '.join(w['w'] for w in ww), 'words': ww}
            json.dump(cache, open(out, 'w'), indent=0)
    print('transcritos', len(todo), 'en caché', len(files) - len(todo))

if __name__ == '__main__':
    main()
