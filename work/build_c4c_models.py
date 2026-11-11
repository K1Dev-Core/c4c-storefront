import json,math,struct,io
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
R=Path('public/c4c'); M=R/'models'; M.mkdir(exist_ok=True)
COL={'black':(40,39,43),'white':(237,236,231),'burgundy':(108,21,49),'pink':(232,151,179),'navy':(27,49,87),'yellow':(232,196,78)}
def make_texture(name):
 w,h=1024,512; yy,xx=np.mgrid[0:h,0:w]; light=.97+.022*np.cos((yy/h-.52)*math.pi)+.004*np.sin(xx/31)+.002*np.cos((xx+yy)/7)
 a=np.zeros((h,w,4),np.uint8)
 for c in range(3):a[:,:,c]=np.clip(COL[name][c]*light,0,255)
 a[:,:,3]=255; im=Image.fromarray(a,'RGBA'); src=Image.open(R/f'{name}.png').convert('RGB')
 def decal(box,sample):
  c=src.crop(box); p=np.asarray(c).astype(np.int32); f=np.array(src.getpixel(sample),np.int32); d=np.sqrt(((p-f)**2).sum(2)); alpha=np.clip((d-20)*8,0,255).astype(np.uint8); return Image.fromarray(np.dstack((p.astype(np.uint8),alpha)),'RGBA')
 front=decal((1080,220,1375,405),(1240,510)); front.thumbnail((240,130),Image.Resampling.LANCZOS)
 back=decal((140,130,670,860),(400,240)); back.thumbnail((360,425),Image.Resampling.LANCZOS)
 im.alpha_composite(front,(int(w*.25-front.width/2),int(h*.22))); im.alpha_composite(back,(int(w*.75-back.width/2),int(h*.12)))
 d=ImageDraw.Draw(im)
 for u in (.25,.75):
  cx=int(w*u);cy=int(h*.065);d.arc((cx-62,cy-8,cx+62,cy+66),0,180,fill=COL[name]+(220,),width=3)
 path=R/f'tee-texture-{name}.png';im.save(path,optimize=True);return path

def geometry():
 P=[];N=[];U=[];I=[]
 rows,cols=22,18
 for side in (1,-1):
  st=len(P)
  for j in range(rows):
   v=j/(rows-1);y=1.05-2.15*v
   width=.48+.29*(v/.16) if v<.16 else (.77+.06*((v-.16)/.18) if v<.34 else (.83-.035*((v-.34)/.53) if v<.87 else .795-.035*((v-.87)/.13)))
   for i in range(cols):
    xr=i/(cols-1)*2-1;x=width*xr;z=side*(.10+.14*(1-xr*xr));P.append((x,y,z));dzdx=side*(-.28*xr/max(width,.01));normal=np.array((-dzdx,0,side),dtype=float);normal/=np.linalg.norm(normal);N.append(tuple(normal));u0,u1=(.02,.48) if side==1 else (.52,.98);U.append((u0+(u1-u0)*i/(cols-1),.98-.92*v))
  for j in range(rows-1):
   for i in range(cols-1):
    a=st+j*cols+i;b=a+1;c=a+cols;d=c+1;I.extend((a,c,b,b,c,d) if side==1 else (a,b,c,b,d,c))
 def tube(p0,p1,r0,r1):
  st=len(P); rings,segs=9,12;p0=np.array(p0);p1=np.array(p1);axis=p1-p0;axis/=np.linalg.norm(axis);h=np.array([0.,0.,1.]);e1=np.cross(axis,h);e1/=np.linalg.norm(e1);e2=np.cross(axis,e1)
  for j in range(rings):
   t=j/(rings-1);center=p0*(1-t)+p1*t;rad=r0*(1-t)+r1*t
   for k in range(segs):
    q=2*math.pi*k/segs;dn=e1*math.cos(q)+e2*math.sin(q);P.append(tuple(center+rad*dn));N.append(tuple(dn));U.append((.03,.98-t*.92))
  for j in range(rings-1):
   for k in range(segs):
    a=st+j*segs+k;b=st+j*segs+(k+1)%segs;c=a+segs;d=b+segs;I.extend((a,b,c,b,d,c))
 for s in (-1,1):tube((s*.53,.71,.055),(s*.94,.20,.055),.225,.16)
 st=len(P);segs,minor=32,8
 for i in range(segs):
  a=2*math.pi*i/segs;cx=math.cos(a)*.235;cy=.91+math.sin(a)*.10
  for j in range(minor):
   b=2*math.pi*j/minor;rr=.035;P.append((cx+math.cos(a)*math.cos(b)*rr,cy+math.sin(a)*math.cos(b)*rr,math.sin(b)*rr));N.append((math.cos(a)*math.cos(b),math.sin(a)*math.cos(b),math.sin(b)));U.append((.24,.05))
 for i in range(segs):
  for j in range(minor):
   a=st+i*minor+j;b=st+((i+1)%segs)*minor+j;c=st+i*minor+(j+1)%minor;d=st+((i+1)%segs)*minor+(j+1)%minor;I.extend((a,b,c,b,d,c))
 return np.array(P,np.float32),np.array(N,np.float32),np.array(U,np.float32),np.array(I,np.uint32)
def write_glb(path,tex,arr):
 P,N,U,I=arr;chunks=[];views=[];acc=[];cur=0
 def view(data,target=None):
  nonlocal cur
  raw=data.tobytes(); pad=(-cur)%4
  if pad:chunks.append(b'\0'*pad);cur+=pad
  off=cur;chunks.append(raw);cur+=len(raw);v={'buffer':0,'byteOffset':off,'byteLength':len(raw)}
  if target:v['target']=target
  views.append(v);return len(views)-1
 def accessor(data,ct,typ,target=None,lo=None,hi=None):
  v=view(data,target);o={'bufferView':v,'componentType':ct,'count':len(data),'type':typ}
  if lo is not None:o.update(min=lo,max=hi)
  acc.append(o);return len(acc)-1
 pa=accessor(P,5126,'VEC3',34962,P.min(0).tolist(),P.max(0).tolist());na=accessor(N,5126,'VEC3',34962);ua=accessor(U,5126,'VEC2',34962);ia=accessor(I,5125,'SCALAR',34963)
 b=io.BytesIO();Image.open(tex).save(b,format='PNG',optimize=True);iv=view(np.frombuffer(b.getvalue(),np.uint8));binary=b''.join(chunks);binary+=b'\0'*((-len(binary))%4)
 doc={'asset':{'version':'2.0','generator':'C4C custom tee model'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'mesh':0,'name':'C4C Crew Neck Tee'}],'meshes':[{'name':'C4C Tee','primitives':[{'attributes':{'POSITION':pa,'NORMAL':na,'TEXCOORD_0':ua},'indices':ia,'material':0}]}],'materials':[{'name':'C4C printed cotton','pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':.88},'doubleSided':True}],'textures':[{'sampler':0,'source':0}],'images':[{'bufferView':iv,'mimeType':'image/png'}],'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}],'buffers':[{'byteLength':len(binary)}],'bufferViews':views,'accessors':acc}
 j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*((-len(j))%4);total=12+8+len(j)+8+len(binary);path.write_bytes(struct.pack('<4sII',b'glTF',2,total)+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(binary),b'BIN\0')+binary)
arr=geometry()
for name in COL:
 t=make_texture(name);p=M/f'c4c-crewneck-{name}.glb';write_glb(p,t,arr);print(p,p.stat().st_size)
