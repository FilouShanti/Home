# Compact, Latin-script prioritised adaptation of minishlab/potion-multilingual-128M
import json,numpy as np,re,struct,os
root="model-original/"
v=json.load(open(root+'tokenizer.json'))['model']['vocab']
idx=[i for i,(word,cost) in enumerate(v) if i>=2 and len(word)<=26 and (i<52000 or (i<305000 and re.match(r'^▁?[A-Za-zÀ-ÿœŒ]+$',word) and word==word.lower()))]
vocab=[v[i] for i in idx];print(len(idx))
raw=np.memmap(root+'model.safetensors',dtype='<f4',mode='r',offset=88,shape=(len(v),256))
x=raw[idx]; scale=np.linalg.norm(x,axis=1); print(np.percentile(scale,[0,20,50,80,100]))
# Truncated SVD projection on the retained lexicon. Per-row scale retained.
u,b=np.linalg.eigh(x.T@x); print('energy',u[-128:].sum()/u.sum())
m=x@b[:,::-1][:,:128]
scale=np.maximum(1e-10,np.abs(m).max(axis=1)/127)
a=np.rint(m/scale[:,None]).clip(-127,127).astype(np.int8)
open('assets/terms.json','w').write(json.dumps([[w,round(z,3)] for w,z in vocab],ensure_ascii=False,separators=(',',':')))
with open('assets/words.bin','wb') as fp:
 fp.write(scale.astype('<f4').tobytes());fp.write(a.tobytes())
