# 50 klibi tek videoda birleştirir / joins the 50 clips into one trailer: python3 kurgu.py <klip klasörü> <çıktı.mp4> [W H] (DIL=en: English)
import os,sys,json,re,subprocess,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
D,CIK=sys.argv[1:3];W,H=(int(x) for x in sys.argv[3:5]) if len(sys.argv)>4 else (1440,2560);k=W/1440
L=json.load(open('tanitim/liste.json'));AD={m[2]:(m[0],m[1]) for m in re.findall(r'\*\*(.+?)\*\*<br>(.+?)<br>`(\w+)`',open('README.md').read())}
EN=os.environ.get('DIL')=='en'
Y=dict(s1='How many of these',s2='50 scenes are real?',a1='Halfway there.',a2="What's your guess?",h='All drawn by code.',k1='50 styles, free',k2='Open source') if EN else dict(s1='Bu 50 sahnenin',s2='kaçı gerçek çekim?',a1='Yarısı bitti.',a2='Tahminin kaç?',h='Hepsi kodla çizildi.',k1='50 stil, ücretsiz',k2='Kodları herkese açık')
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
ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','19','-preset','medium','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',CIK],stdin=subprocess.PIPE)
yaz=lambda f:ff.stdin.write(f.tobytes())
# altta yazıyı okutan koyuluk
go=np.interp(np.arange(H)/H,[.62,.74,1],[1,.62,.5]).astype(np.float32)[:,None,None]
soru=kat(lambda d:(orta(d,400,Y['s1'],F(112)),orta(d,540,Y['s2'],F(124),'#ffd23f')))
ara=kat(lambda d:(orta(d,400,Y['a1'],F(112)),orta(d,540,Y['a2'],F(124),'#ffd23f')))
for i,(s,_,n) in enumerate(L):
    R=oku(f'{D}/{s}.mp4');assert len(R)==n,(s,len(R),n)
    et=kat(lambda d:(d.text((96*k,1850*k),f'{i+1}/50',font=F(66),fill='#ffd23f',anchor='ls'),d.text((96*k,1960*k),AD[s][EN],font=F(104),fill='#fff',anchor='ls'),d.text((100*k,2030*k),AD[s][not EN],font=F(48,600),fill='#ffffffd0',anchor='ls')))
    for f in R:
        f=cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA) if f.shape[1]!=W else f
        f=(f*go).astype(np.uint8);bind(f,et)
        if i<3:bind(f,soru)
        if 24<=i<28:bind(f,ara)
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
sifir=kat(lambda d:orta(d,1130,'0',F(760,900),'#ffd23f'));hep=kat(lambda d:orta(d,1600,Y['h'],F(116)))
son=kat(lambda d:(orta(d,1010,Y['k1'],F(138),'#ffd23f'),orta(d,1190,Y['k2'],F(92)),orta(d,1420,'GitHub',F(72,600)),orta(d,1535,'anatolia-motion-styles',F(96))))
u=lambda t,a,b:min(1,max(0,(t-a)/(b-a)));KA=np.zeros((H,W,3),np.uint8)
for t in range(210):
    f=KA.copy()
    for j,R in enumerate(T):
        g=u(t,bas[j]-1,bas[j]+5)
        if g>0:
            x,y=j%5*KX,j//5*KY;q=1-(1-g)**3;w,h=max(2,int(KX*q)),max(2,int(KY*q));K=R[(t+j*7)%len(R)];X,Y=x+(KX-w)//2,y+(KY-h)//2;f[Y:Y+h,X:X+w]=K if g==1 else cv2.resize(K,(w,h))
    f=cv2.convertScaleAbs(f,alpha=1-.5*u(t,34,42)-.22*u(t,112,122));bind(f,sifir,u(t,36,41)*(1-u(t,110,116)));bind(f,hep,u(t,52,58)*(1-u(t,110,116)));bind(f,son,u(t,117,124));yaz(f)
ff.stdin.close();sys.exit(ff.wait())
