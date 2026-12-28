import json,sys,re,subprocess,difflib
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from stt import norm, LANG
stt=json.load(open(sys.argv[1])); prefix=sys.argv[2]
used=subprocess.run(['node','pipeline/vo-list.mjs'],capture_output=True,text=True).stdout.splitlines()
bad=0
for l in used:
    mm=re.match(r'^\d+ ([0-9a-f]{10}) (".*")$',l)
    if not mm: continue
    k,text=mm.group(1),json.loads(mm.group(2)); r=stt.get(f'{prefix}/{k}.wav')
    if not r: print('SIN',k,text); continue
    a,b=norm(text),norm(r['text'])
    # equivalencias numéricas habituales
    eq={'6':'six','9':'nine','3':'three','5':'five','10':'ten','100':'hundred','2000':'two thousand','1':'one','7':'seven','okay':'ok'}
    if LANG=='nl': eq={'1':'een','3':'drie','5':'vijf','6':'zes','10':'tien','14':'veertien','50':'vijftig','100':'honderd','700':'zevenhonderd','2000':'tweeduizend','9':'negen','oke':'ok','okay':'ok','zon':'zo n'}
    b2=[];
    for w in b: b2+= eq.get(w,w).split()
    a2=[]
    for w in a: a2+= eq.get(w,w).split()
    if a2!=b2:
        bad+=1; sm=difflib.SequenceMatcher(None,a2,b2); d=[f"{tag}: «{' '.join(a2[i1:i2])}» → «{' '.join(b2[j1:j2])}»" for tag,i1,i2,j1,j2 in sm.get_opcodes() if tag!='equal']
        w=r['words']; end=w[-1]['e'] if w else 0
        print(k,'|',text,'\n    oído:',r['text'],'\n    ',' ; '.join(d))
import os
dur=json.load(open(prefix+'/durations.json')) if os.path.exists(prefix+'/durations.json') else {}
extra=0
for l in used:
    mm=re.match(r'^\d+ ([0-9a-f]{10}) (".*")$',l)
    if not mm: continue
    k=mm.group(1); r=stt.get(f'{prefix}/{k}.wav')
    if not r or not r['words'] or k not in dur: continue
    head=r['words'][0]['s']; tail=dur[k]-r['words'][-1]['e']
    if head>0.6 or tail>0.9: extra+=1; print(f'SOBRA AUDIO {k}: {head:.2f}s antes, {tail:.2f}s después |',json.loads(mm.group(2)))
print('con diferencias:',bad,'| con audio sobrante:',extra)
