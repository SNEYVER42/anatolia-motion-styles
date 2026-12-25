// Dişli saat: gerçek oranlı dişliler birbirini çevirir / watch movement; tooth counts and phases really mesh
import{T,M,PM,PI,add,cv,gunes,ss,cl,lerp,bak}from'../engine.js';
export const ayar={fov:28,env:.95,ao:.8,bloom:.1};
const MD=.105;// modül: diş adımı ortak olmalı
function disli(N,kol,h=.13){const R=MD*N/2,s=new T.Shape(),ro=R+MD*.95,ri=R-MD*1.1;for(let i=0;i<N;i++){const a=i/N*2*PI,w=2*PI/N,P=[[ri,-.29],[R,-.235],[ro,-.1],[ro,.1],[R,.235],[ri,.29]];P.forEach(([r,k],j)=>{const x=Math.cos(a+k*w)*r,y=Math.sin(a+k*w)*r;i+j?s.lineTo(x,y):s.moveTo(x,y)})}s.closePath();
 const d=(x,y,r)=>{const p=new T.Path();p.absarc(x,y,r,0,2*PI,true);s.holes.push(p)};d(0,0,.06);if(kol){const a=ri*.8,b=Math.max(.17,ri*.26);for(let i=0;i<kol;i++){const p=new T.Path(),w=PI/kol,c=i*2*PI/kol,g1=.075/a+.02,g2=.075/b+.02;p.absarc(0,0,a,c-w+g1*1.2,c+w-g1*1.2,false);p.absarc(0,0,b,c+w-g2*1.2,c-w+g2*1.2,true);p.closePath();s.holes.push(p)}}
 return new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.012,bevelThickness:.014,bevelSegments:2,curveSegments:32}).translate(0,0,-h/2)}
export default({sc,cam})=>{
 sc.background=new T.Color(0x14110f);gunes(sc,0xffecd2,1.8,-5,6,8,6,4);sc.add(new T.HemisphereLight(0xcfe0ff,0x4a3524,.6));
 const al=M(0xe0ac4c,.24,1),gu=M(0xd6dade,.22,1),ba=M(0xc9713e,.26,1),mv=PM(0x18389a,.2,{metalness:.8,clearcoat:1}),ya=PM(0xd0103a,.08,{clearcoat:1,emissive:0x7a0020,emissiveIntensity:.5});
 // ana levha: güneş ışını bezeme
 add(sc,new T.PlaneGeometry(16,22),new T.MeshStandardMaterial({color:0x59626e,metalness:.95,roughness:.42,roughnessMap:cv(1024,1024,(c,w)=>{c.fillStyle='#888';c.fillRect(0,0,w,w);for(let y=-1;y<24;y++)for(let x=-1;x<24;x++){const X=x*46+(y&1)*23,Y=y*40,g=c.createConicGradient((x*7+y*3)%6,X,Y);for(let k=0;k<=8;k++)g.addColorStop(k/8,k%2?'#4d4d4d':'#cfcfcf');c.fillStyle=g;c.beginPath();c.arc(X,Y,30,0,7);c.fill()}},false)}),0,0,-.5);
 // zincir: [diş, malzeme, kol, bağlı olduğu, açı, kat]
 const T0=[[44,al,5,-1,0,0],[18,gu,0,0,.62,0],[32,ba,4,1,1.5,0],[14,gu,0,2,2.5,0],[38,al,5,3,2.25,0],[16,gu,0,0,-1.05,0],[34,ba,4,5,-1.75,0],[12,gu,0,6,-2.9,0],[28,al,4,7,-2.35,0]],G=[];
 T0.forEach(([N,m,k,b,a],i)=>{const o=new T.Group();let x=-.55,y=-.25,f=0,w=.55;if(b>=0){const q=G[b],d=MD*(N+q.N)/2;x=q.x+Math.cos(a)*d;y=q.y+Math.sin(a)*d;w=-q.w*q.N/N;/* karşı dişin boşluğuna otur */f=a+PI-PI/N-(a-q.f)*-1*q.N/N;f=a+PI+PI/N+(a-q.f)*q.N/N}o.position.set(x,y,0);sc.add(o);add(o,disli(N,k),m);G.push({o,N,x,y,w,f});
  add(sc,new T.CylinderGeometry(.055,.055,.62,24).rotateX(PI/2),gu,x,y,-.12);add(sc,new T.TorusGeometry(.1,.035,16,40),al,x,y,.2);add(sc,new T.SphereGeometry(.085,32,20),ya,x,y,.18).scale.z=.6});
 // balans çarkı ve yay
 const bl=new T.Group();bl.position.set(G[0].x,G[0].y,.62);sc.add(bl);add(bl,new T.TorusGeometry(1.25,.075,20,120),al);for(let i=0;i<3;i++){const q=add(bl,new T.BoxGeometry(1.25,.1,.07),al,Math.cos(i*2.094)*.62,Math.sin(i*2.094)*.62,0,0,0,i*2.094)}for(let i=0;i<12;i++){const a=i/12*2*PI;add(bl,new T.CylinderGeometry(.05,.05,.12,16).rotateZ(PI/2),gu,Math.cos(a)*1.36,Math.sin(a)*1.36,0,0,0,a)}add(bl,new T.SphereGeometry(.12,32,20),ya,0,0,.06).scale.z=.6;
 const yy=add(sc,new T.BufferGeometry(),mv);yy.position.set(G[0].x,G[0].y,.74);yy.frustumCulled=false;
 for(const[x,y]of[[1.75,2.9],[-1.75,-3.0],[1.8,-3.2],[-1.8,3.1]]){add(sc,new T.CylinderGeometry(.17,.17,.14,40).rotateX(PI/2),mv,x,y,-.4);add(sc,new T.BoxGeometry(.26,.035,.02),M(0x05070f,.8),x,y,-.33,0,0,x+y)}
 return t=>{// tik tak: kısa adımlarla döner
  const k=t*3,z=Math.floor(k)+ss(0,.45,k-Math.floor(k)),a=z/3;for(const q of G)q.o.rotation.z=q.f+q.w*a;const b=1.5*Math.sin(t*3*PI);bl.rotation.z=b;const C=[];for(let i=0;i<=150;i++){const u=i/150,q=lerp(.13,.78,u),w=u*2*PI*5+b*(1-u);C.push(new T.Vector3(Math.cos(w)*q*(1+.02*b*Math.sin(u*PI)),Math.sin(w)*q,0))}yy.geometry.dispose();yy.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(C),420,.016,6,false);
  const s=ss(0,5,t);bak(cam,lerp(-3.4,2.2,s),lerp(-3.8,-1.8,s),lerp(13.5,25,s),lerp(-.4,.15,s),lerp(-.2,0,s),0)}}
