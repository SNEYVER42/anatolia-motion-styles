// Neon siluet: tuğla duvarda kedi, ay ve şehir neon tüplerle yanar / a neon cat, moon and skyline light up on a brick wall
import{T,M,PM,V,RB,PI,add,cv,ss,cl,lerp,hash,noise,bak}from'../engine.js';
export const ayar={fov:30,env:.12,ao:.6,bloom:.55,esik:.9};
export default({sc,cam})=>{
 sc.background=new T.Color(0x07060c);sc.add(new T.HemisphereLight(0x8a90c0,0x2a1a30,.35));
 // tuğla
 const TW=1024,b=(renk)=>cv(TW,TW,(c,w)=>{c.fillStyle=renk?'#2a2430':'#202020';c.fillRect(0,0,w,w);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){const x=(i+(j%2)*.5)*128+4,y=j*64+4,h=hash(((i+8)%8)*3+j,j),v=.75+.4*h;c.fillStyle=renk?`rgb(${128*v|0},${74*v|0},${76*v|0})`:`rgb(${150+70*h|0},${150+70*h|0},${150+70*h|0})`;c.beginPath();c.roundRect(x,y,120,56,7);c.fill()}for(let i=0;i<30000;i++){c.fillStyle=`rgba(${renk?'20,10,16':'60,60,60'},${.35*hash(i,1)})`;c.fillRect(hash(i,2)*w,hash(i,3)*w,2,2)}},renk),R=b(1),B=b(0);for(const m of[R,B]){m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(5,5)}add(sc,new T.PlaneGeometry(16,16),M(0xffffff,.85,0,{map:R,bumpMap:B,bumpScale:6}),0,0,-.42);
 const N=[],TK=M(0x3a3a44,.4,.6),tup=(P,renk,bs,sr=.3,r=.045,kap=false,tur='centripetal')=>{const e=new T.CatmullRomCurve3(P.map(a=>V(a[0],a[1],a[2]||0)),kap,tur),L=e.getLength(),g=new T.TubeGeometry(e,Math.max(16,Math.ceil(L*26)),r,10,kap),m=new T.MeshBasicMaterial();const o=add(sc,g,m);o.castShadow=false;for(let u=.12;u<1;u+=Math.max(.2,.9/L)){const p=e.getPointAt(u);add(sc,new T.CylinderGeometry(.02,.02,.4,8).rotateX(PI/2),TK,p.x,p.y,-.22)}N.push({m,c:new T.Color(renk),b:bs,s:sr,i:N.length});return o},da=(x,y,r,n=20,a0=0,a1=2*PI)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*i/(n-(a1-a0>6.2?0:1));return[x+Math.cos(a)*r,y+Math.sin(a)*r]});
 const pe='#ff3aa0',ma='#28c8ff',sa='#ffb52a',mo='#a05aff',ye='#38ffa0';
 // ay
 tup([...da(.75,2.35,1.02,26,.95,5.6),[1.12,1.72],[.62,2.0],[.5,2.5],[.78,2.95],[1.33,3.18]],sa,-.6,.3,.055,true);
 // şehir çizgisi
 const sh=[[-2.5,-1.62],[-2.5,-.55],[-2.05,-.55],[-2.05,-1.0],[-1.7,-1.0],[-1.7,.35],[-1.42,.72],[-1.14,.35],[-1.14,-.75],[-.8,-.75]],s2=[[1.0,-.9],[1.35,-.9],[1.35,.15],[1.95,.15],[1.95,-.7],[2.5,-.7]];const kd=P=>{const e=new T.CurvePath();return P};for(const P of[sh,s2]){const Q=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<6;k++)Q.push([lerp(P[i][0],P[i+1][0],k/6),lerp(P[i][1],P[i+1][1],k/6)]);Q.push(P.at(-1));tup(Q,ma,.5,.3,.035)}
 for(const[x,y,i]of[[-2.27,-.85,0],[-1.42,-.05,1],[-1.42,-.5,2],[1.65,-.2,3],[1.65,-.55,4],[2.22,-1.0,5]])tup([[x-.1,y],[x+.1,y]],sa,1.3+i*.12,.15,.035);
 // dam
 tup([[-2.55,-2.05],[-1.2,-2.05],[0,-2.05],[1.2,-2.05],[2.55,-2.05]],mo,.15,.3,.05);{const P=[];for(let i=0;i<=48;i++){const u=i/48;P.push([lerp(-2.55,2.55,u),-2.34-.13*Math.abs(Math.sin(u*PI*8))])}tup(P,mo,.3,.3,.035)}
 // kedi: oturur, sırt bize dönük yandan
 const ke=[[-.32,-1.95],[-.62,-1.7],[-.68,-1.2],[-.5,-.65],[-.28,-.2],[-.27,.1],[-.42,.38],[-.42,.68],[-.4,1.08],[-.14,.86],[.08,.88],[.34,1.08],[.36,.7],[.42,.45],[.3,.18],[.12,.02],[.2,-.4],[.36,-.95],[.4,-1.5],[.52,-1.82],[.42,-1.95],[.05,-1.95]];tup(ke,pe,.75,.35,.06,true);tup([[.02,-1.9],[.0,-1.55],[.08,-1.2]],pe,1.05,.2,.035);tup([[-.45,-1.9],[-.2,-1.72],[-.12,-1.42],[-.28,-1.2]],pe,1.1,.2,.035);const gz=[-.17,.17].map(x=>tup(da(x-.02,.5,.075,12),ye,1.45,.15,.032,true));tup([[-.07,.33],[-.02,.29],[.03,.33]],pe,1.5,.12,.028);for(const s of[-1,1])for(const y of[.34,.26])tup([[s*.16-.02,y],[s*.5-.02,y+(y>.3?.05:-.05)]],'#ffffff',1.55,.12,.016);
 const km=new T.MeshBasicMaterial(),kt=add(sc,new T.BufferGeometry(),km);kt.castShadow=false;const kn={m:km,c:new T.Color(pe),b:.95,s:.3,i:99};N.push(kn);
 // yıldızlar ve kayan yıldız
 [[-1.75,3.2,.17],[-1.0,2.2,.12],[-2.05,1.75,.13],[2.05,3.6,.13],[-.45,3.75,.14],[2.1,1.1,.12]].forEach(([x,y,r],i)=>{tup([[x-r,y],[x+r,y]],i%2?ma:'#ffffff',1.6+i*.1,.15,.022);tup([[x,y-r],[x,y+r]],i%2?ma:'#ffffff',1.6+i*.1,.15,.022)});
 const PL=[[0,-.4,1.1,pe,16,.8],[.75,2.35,1.1,sa,13,-.6],[-1.6,-.2,.9,ma,8,.5],[1.9,-.3,.9,ma,7,.6],[0,-2.4,.9,mo,10,.2]].map(([x,y,z,c,g,b])=>{const l=new T.PointLight(c,0,7,1.7);l.position.set(x,y,z);sc.add(l);return{l,g,b}});
 // yanış: birkaç kırpışma, sonra sabit
 const yan=(t,b,s,i)=>{const q=(t-b)/s;if(q<=0)return .035;if(q>=1)return 1-.05*Math.max(0,Math.sin(t*23+i*2.1))*(i%5==0?1:.3);return lerp(.05,1,ss(0,1,q))*(.55+.45*Math.sin(q*16+i))};
 return t=>{N.forEach(n=>{const k=yan(t,n.b,n.s,n.i);n.m.color.copy(n.c).multiplyScalar(lerp(.12,2.1,k)).addScalar(k>.5?.16*k:0)});PL.forEach(({l,g,b},i)=>l.intensity=g*yan(t,b,.35,i+1));
  const w=t*2*PI/2.5,P=[[.4,-1.88],[.85,-1.86],[1.2,-1.62],[1.3+.06*Math.sin(w),-1.2],[1.18+.16*Math.sin(w+.3),-.85],[1.3+.26*Math.sin(w+.6),-.55],[1.52+.3*Math.sin(w+.8),-.5]];kt.geometry.dispose();kt.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(P.map(a=>V(a[0],a[1],.04)),false,'centripetal'),60,.058,10);const kp=Math.abs(t-3.3)<.1||Math.abs(t-4.4)<.08?.12:1;gz.forEach(o=>{o.scale.y=kp;o.position.y=.5*(1-kp)});
  const s=ss(0,5,t),a=lerp(-.22,.2,s);bak(cam,Math.sin(a)*17.5,lerp(-.2,.6,s),Math.cos(a)*lerp(18.5,17.6,s),0,.55,0)}}
