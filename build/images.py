# Genera las versiones web de las fotos (1600 y 800 px de ancho) y un manifest con medidas y color de borde.
import json, os, sys, glob
from PIL import Image
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# uso: python3 build/images.py <carpeta con una subcarpeta de originales por proyecto>
SRC=sys.argv[1] if len(sys.argv)>1 else os.path.join(ROOT,'originales'); OUT=os.path.join(ROOT,'public','img')
MAP={'11':'yuku','ramplaxph':'ramplax','13':'macarena','andreaph':'andrea','14':'pau-coworking','10':'pagina-internacional','artdirection':'estraperlo','12':'las-pepas'}
SKIP={'37','38','40'}
man={}
for d,slug in MAP.items():
    os.makedirs(f'{OUT}/{slug}',exist_ok=True); man[slug]=[]
    for f in sorted(glob.glob(f'{SRC}/{d}/*')):
        n=os.path.basename(f)[:2]
        if n in SKIP: continue
        im=Image.open(f)
        im=im.convert('RGB')
        for w,q in((1600,82),(800,78)):
            h=round(im.height*w/im.width); r=im.resize((w,h),Image.LANCZOS)
            r.save(f'{OUT}/{slug}/{n}-{w}.jpg',quality=q,progressive=True,optimize=False)
        t=np.asarray(im.resize((60,round(60*im.height/im.width))))
        edge=np.concatenate([t[0],t[-1],t[:,0],t[:,-1]]); e=np.median(edge,axis=0).astype(int)
        m=np.median(t.reshape(-1,3),axis=0).astype(int)
        man[slug].append({'n':n,'w':im.width,'h':im.height,'edge':'#%02x%02x%02x'%tuple(e),'med':'#%02x%02x%02x'%tuple(m)})
json.dump(man,open(os.path.join(ROOT,'src','images.json'),'w'),indent=1)
for s,v in man.items(): print(s,[(x['n'],x['edge'],'L' if x['w']>x['h'] else 'P') for x in v])
