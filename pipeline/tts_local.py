#!/usr/bin/env python3
"""Locución local y gratuita (Chatterbox Multilingual V3, licencia MIT): misma voz del anuncio en otro idioma.

Usa como referencia locuciones en inglés ya generadas para esta campaña, de modo que la voz se conserva.
Con "accent" (muestra de un hablante nativo) la pronunciación sale nativa y el timbre sigue siendo el de la
voz de referencia: la muestra solo guía al modelo de texto→sonidos; el de sonidos→voz usa siempre "ref".
No llama a ningún servicio: los pesos se descargan una vez en work/hf.
Uso: work/venv-tts/bin/python pipeline/tts_local.py <tareas.json> [parte/total]
  tareas.json: {"ref": ["a.wav", …], "lang": "nl", "jobs": [{"out": "x.wav", "text": "…", "seed": 1, "cfg": 0.3, "exag": 0.5, "temp": 0.8}]}
"""
import os, sys, json, time, subprocess, wave
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('HF_HOME', f'{ROOT}/work/hf'); os.environ.setdefault('HF_HUB_DISABLE_XET', '1'); os.environ.setdefault('HF_HUB_DISABLE_TELEMETRY', '1')
import numpy as np, torch
from huggingface_hub import hf_hub_download
from safetensors.torch import load_file
from chatterbox import mtl_tts
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

def load_model():
    files = ['ve.pt', 't3_mtl23ls_v3.safetensors', 's3gen.pt', 'grapheme_mtl_merged_expanded_v1.json', 'conds.pt', 'Cangjie5_TC.json']
    d = os.path.dirname([hf_hub_download(mtl_tts.REPO_ID, f) for f in files][0])
    orig = mtl_tts.load_safetensors
    mtl_tts.load_safetensors = lambda p: load_file(str(p).replace('_v2.', '_v3.'))
    try: return ChatterboxMultilingualTTS.from_local(d, 'cpu')
    finally: mtl_tts.load_safetensors = orig

def accelerate(m):
    """bfloat16 en las dos redes pesadas (AMX/AVX512): varias veces más rápido en CPU. El resto queda en float32."""
    def wrap(mod):
        f = mod.forward
        def g(*a, **k):
            with torch.autocast('cpu', dtype=torch.bfloat16): r = f(*a, **k)
            return r.float() if torch.is_tensor(r) else r
        mod.forward = g
    wrap(m.s3gen.flow.decoder.estimator)
    # El transformer se convierte una sola vez (autocast volvería a convertir los pesos en cada token). Las frecuencias rotatorias siguen en float32.
    t = m.t3.tfmr
    for mod in t.modules():
        if isinstance(mod, torch.nn.Linear) or 'Norm' in type(mod).__name__: mod.to(torch.bfloat16)
    f = t.forward
    def g(*a, **k):
        k['inputs_embeds'] = k['inputs_embeds'].to(torch.bfloat16); r = f(*a, **k)
        r.hidden_states = tuple(h.float() for h in r.hidden_states[-1:]); return r
    t.forward = g

def write(path, x, sr):
    w = wave.open(path, 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()

def main():
    spec = json.load(open(sys.argv[1])); part, tot = map(int, (sys.argv[2] if len(sys.argv) > 2 else '0/1').split('/'))
    torch.set_num_threads(max(1, (os.cpu_count() or 4) // tot))
    jobs = [j for i, j in enumerate(spec['jobs']) if i % tot == part and not os.path.exists(j['out'])]
    if not jobs: print('nada que generar'); return
    m = load_model()
    if os.environ.get('TMA_BF16', '1') == '1': accelerate(m)
    ref = f'{ROOT}/work/ref_{os.getpid()}.wav'
    ins = sum([['-i', r] for r in spec['ref']], []); n = len(spec['ref'])
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *ins, '-filter_complex', ''.join(f'[{i}:a]' for i in range(n)) + f'concat=n={n}:v=0:a=1', '-ac', '1', '-ar', '24000', ref], check=True)
    conds = {}
    def cond(mode):  # '': todo de ref · 'tok': ritmo/pronunciación nativos, identidad de ref · 'full': texto→sonidos nativo por completo
        if mode in conds: return conds[mode]
        m.prepare_conditionals(ref); base = m.conds
        if mode:
            m.prepare_conditionals(f"{ROOT}/{spec['accent']}"); nat = m.conds.t3
            emb = base.t3.speaker_emb if mode == 'tok' else nat.speaker_emb
            base = mtl_tts.Conditionals(mtl_tts.T3Cond(speaker_emb=emb, cond_prompt_speech_tokens=nat.cond_prompt_speech_tokens, emotion_adv=base.t3.emotion_adv), base.gen)
        conds[mode] = base; return base
    print('modelo listo', flush=True)
    for j in jobs:
        t = time.time(); torch.manual_seed(j.get('seed', 1)); os.makedirs(os.path.dirname(j['out']), exist_ok=True)
        m.conds = cond(j.get('mode', spec.get('mode', '')))
        x = m.generate(j['text'], language_id=spec['lang'], cfg_weight=j.get('cfg', 0.3), exaggeration=j.get('exag', 0.5), temperature=j.get('temp', 0.8)).squeeze(0).numpy()
        write(j['out'], x, m.sr); print(os.path.basename(j['out']), f'{len(x) / m.sr:.2f}s en {time.time() - t:.0f}s', flush=True)
    os.remove(ref)

if __name__ == '__main__':
    main()
