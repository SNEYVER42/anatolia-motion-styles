# 50 klibi tek videoda birleştirir / joins the 50 clips into one trailer: python3 kurgu.py <klip klasörü> <çıktı.mp4> [W H]
import sys,json,re,subprocess,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
D,CIK=sys.argv[1:3];W,H=(int(x) for x in sys.argv[3:5]) if len(sys.argv)>4 else (1440,2560);k=W/1440
L=json.load(open('tanitim/liste.json'));AD={m[2]:(m[0],m[1]) for m in re.findall(r'\*\*(.+?)\*\*<br>(.+?)<br>`(\w+)`',open('README.md').read())}
def F(s,w=800):
    f=ImageFont.truetype('tanitim/Montserrat.ttf',round(s*k));f.set_variation_by_axes([w]);return f
def kat(ciz):
    im=Image.new('RGBA',(W,H));ciz(ImageDraw.Draw(im));a=np.asarray(im).astype(np.float32);return a[...,:3][...,::-1],a[...,3:]/255
def bind(f,K,g=1):
    ys=np.flatnonzero(K[1].any((1,2)));
    if g<=0 or not len(ys):return f
    y0,y1=ys[0],ys[-1]+1;a=K[1][y0:y1]*g;f[y0:y1]=(f[y0:y1]*(1-a)+K[0][y0:y1]*a).astype(np.uint8);return f
def orta(d,y,s,f,r='#fff'):
    d.text((W/2,y*k),s,font=f,fill=r,anchor='mm',stroke_width=round(7*k),stroke_fill='#14100c')
def oku(yol):
    c=cv2.VideoCapture(yol);R=[]
    while True:
        ok,f=c.read()
        if not ok:return R
        R.append(f)
ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-i','tanitim/ses.m4a','-map','0:v','-map','1:a','-c:a','copy','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','19','-preset','medium','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',CIK],stdin=subprocess.PIPE)
yaz=lambda f:ff.stdin.write(f.tobytes())
# altta yazıyı okutan koyuluk
go=np.interp(np.arange(H)/H,[.62,.74,1],[1,.62,.5]).astype(np.float32)[:,None,None]
soru=kat(lambda d:(orta(d,380,'Bu 50 sahnenin',F(108)),orta(d,515,'kaçı gerçek çekim?',F(122),'#ffd23f'),orta(d,650,'How many of these 50 are real?',F(74,700))))
ara=kat(lambda d:(orta(d,440,'Tahminin kaç?',F(124),'#ffd23f'),orta(d,575,"What's your guess?",F(80,700))))
for i,(s,_,n) in enumerate(L):
    R=oku(f'{D}/{s}.mp4');assert len(R)==n,(s,len(R),n)
    et=kat(lambda d:(d.text((96*k,1850*k),f'{i+1}/50',font=F(66),fill='#ffd23f',anchor='ls'),d.text((96*k,1960*k),AD[s][0],font=F(104),fill='#fff',anchor='ls'),d.text((99*k,2048*k),AD[s][1],font=F(66,600),fill='#fff',anchor='ls')))
    for f in R:
        f=cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA) if f.shape[1]!=W else f
        f=(f*go).astype(np.uint8);bind(f,et)
        if i<3:bind(f,soru)
        if 32<=i<35:bind(f,ara)
        yaz(f)
# hepsi bir arada: 5 x 10
KX,KY=W//5,H//10;T=[]
for s,_,_ in L:
    c=cv2.VideoCapture(f'docs/v/{s}.mp4');R=[]
    while True:
        ok,f=c.read()
        if not ok:break
        h,w=f.shape[:2];ch=round(w*KY/KX);y=round((h-ch)*.47);R.append(cv2.resize(f[y:y+ch],(KX,KY),interpolation=cv2.INTER_AREA))
    T.append(R)
sira=np.argsort([(i%5-2)**2*4+(i//5-4.5)**2 for i in range(50)]);bas={int(j):n*.55 for n,j in enumerate(sira)}
sifir=kat(lambda d:orta(d,1130,'0',F(760,900),'#ffd23f'));hep=kat(lambda d:(orta(d,1600,'Hepsi kodla çizildi.',F(116)),orta(d,1735,'All drawn by code.',F(82,700))))
son=kat(lambda d:(orta(d,900,'Yorumlara',F(110)),orta(d,1050,'50 SAHNE',F(190,900),'#ffd23f'),orta(d,1200,'yaz, depoyu göndereyim.',F(98)),orta(d,1410,'Comment "50 SAHNE"',F(80,700)),orta(d,1515,"and I'll send you the repo.",F(80,700))))
u=lambda t,a,b:min(1,max(0,(t-a)/(b-a)));KA=np.zeros((H,W,3),np.uint8)
for t in range(255):
    f=KA.copy()
    for j,R in enumerate(T):
        g=u(t,bas[j]-1,bas[j]+5)
        if g>0:
            x,y=j%5*KX,j//5*KY;q=1-(1-g)**3;w,h=max(2,int(KX*q)),max(2,int(KY*q));K=R[(t+j*7)%len(R)];X,Y=x+(KX-w)//2,y+(KY-h)//2;f[Y:Y+h,X:X+w]=K if g==1 else cv2.resize(K,(w,h))
    f=cv2.convertScaleAbs(f,alpha=1-.5*u(t,34,42)-.22*u(t,112,122));bind(f,sifir,u(t,36,41)*(1-u(t,110,116)));bind(f,hep,u(t,52,58)*(1-u(t,110,116)));bind(f,son,u(t,117,124));yaz(f)
ff.stdin.close();sys.exit(ff.wait())
