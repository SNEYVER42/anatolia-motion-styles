// Bakır dövme: çekiç indikçe tepside iz ve motif oluşur / hammered copper; every strike leaves a real dent in the mesh
import{T,M,RB,add,ahsap,gunes,ss,cl,lerp,hash,fbm,bak,PI,cv,lat}from'../engine.js';
export const ayar={fov:30,env:2.6,ao:.6,bloom:.12,isik:'studyo',poz:1};
export default({sc,cam})=>{
 sc.background=new T.Color(0x17120f);gunes(sc,0xffdcae,3,-5,7,2,6,6);const a=new T.PointLight(0xff7a2a,14,14);a.position.set(3.6,1.6,-2.4);sc.add(a);sc.add(new T.DirectionalLight(0x9fc4ff,.5));
 const NR=300,NA=720,R=2.35,g=new T.BufferGeometry(),n=(NR+1)*(NA+1),p=new Float32Array(n*3),c=new Float32Array(n*3),I=[];for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const k=j*(NA+1)+i;I.push(k,k+1,k+NA+1,k+1,k+NA+2,k+NA+1)}
 g.setIndex(I);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));
 const tp=add(sc,g,new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:1,roughness:.3,side:T.DoubleSide,envMapIntensity:1.25}));
 // vuruş sırası: dıştan içe halkalar / strikes spiral inwards
 const D=[];for(let h=0;h<13;h++){const r=1.88-h*.132,k=Math.max(5,Math.round(2*PI*r/.15));for(let i=0;i<k;i++)D.push([(i+h*.5)/k*2*PI+hash(h,i)*.05,r+(hash(i,h)-.5)*.03,.082+.02*hash(i+3,h)])}
 const ta=new Float32Array(n),yk=new Float32Array(n),vur=[];const V0=20,HZ=4;// HZ = saniyede vuruş; aradaki izler de aynı vuruşla açılır
 const TOP=D.length,sira=i=>i/TOP; const dm=new Float32Array(n).fill(9);
 for(let j=0,k=0;j<=NR;j++){const r=j/NR*R;for(let i=0;i<=NA;i++,k++){const q=i/NA*2*PI;p[k*3]=Math.cos(q)*r;p[k*3+2]=-Math.sin(q)*r;const ken=ss(1.98,2.16,r)*.34-ss(2.2,2.35,r)*.05,m8=Math.cos(q*8),ros=.52*(.62+.38*Math.abs(Math.cos(q*4)));
  let y=ken;if(r>2.18)y+=.012*Math.sin(q*96);yk[k]=y;let d=9,w=0,e=9;for(let s=0;s<TOP;s++){const[da,dr,ds]=D[s];if(Math.abs(dr-r)>ds*1.5)continue;const f=Math.atan2(Math.sin(q-da),Math.cos(q-da))*r,u=Math.hypot(f,r-dr)/ds;if(u<1.5){const z=u<1?-(1-u*u)*(1-u*u)*.022:0;if(z<w){w=z}if(u<e){e=u;d=s}}}ta[k]=d<9||e<9?sira(d):9;dm[k]=w}}
 const Q=[0xa84a20,0xe08a50].map(x=>new T.Color(x));
 const cek=new T.Group();sc.add(cek);const ce=M(0xd5dbe0,.38,.85),w=M(0xffffff,.55,0,{map:ahsap(0x6b4021,0xa8713f)});lat(cek,[[0,0],[.1,.015],[.17,.05],[.2,.11],[.2,.3],[.15,.38],[.15,.62],[.21,.7],[.21,.95],[.17,1],[0,1]],ce,0,64);const sp=add(cek,new T.CylinderGeometry(.055,.075,3.4,24).rotateZ(PI/2),w,1.75,.5,0);sp.scale.z=.8;
 const kt=add(sc,new T.CylinderGeometry(2.05,2.3,1.5,72),M(0xffffff,.85,0,{map:ahsap(0x33200f,0x5a3b22,3)}),0,-.86,0);add(sc,new T.PlaneGeometry(30,30),M(0x2a211b,.95),0,-1.6,0,-PI/2);
 const HZ2=3.2,ilk=.34;let son=-1;
 return t=>{const f=t*HZ2,v=Math.floor(f),u=f-v,ac=x=>cl(ilk+x/(5*HZ2)*(1.02-ilk)),simdi=u>.0?ac(v):ac(v-1);// iz, çekiç değdiği an açılır
  if(simdi!==son){son=simdi;for(let k=0;k<n;k++){const o=ta[k]<simdi?1:0;p[k*3+1]=yk[k]+dm[k]*o;const x=p[k*3],z=p[k*3+2],z0=fbm(x*3+9,z*3+4,3),m=o?.75+.25*z0:.25+.5*z0,C=Q[0].clone().lerp(Q[1],m);c[k*3]=C.r;c[k*3+1]=C.g;c[k*3+2]=C.b}g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals();const N=g.attributes.normal;for(let j=0;j<=NR;j++){const a=j*(NA+1),b=a+NA;for(const e of['X','Y','Z']){const s=(N['get'+e](a)+N['get'+e](b))/2;N['set'+e](a,s);N['set'+e](b,s)}}}
  const hd=i=>D[Math.min(TOP-1,Math.max(0,Math.floor(ac(i)*TOP)-1))],A=hd(v),B=hd(v+1),k=ss(.15,.85,u),pa=lerp(0,1,k),xa=Math.cos(A[0])*A[1],za=-Math.sin(A[0])*A[1],xb=Math.cos(B[0])*B[1],zb=-Math.sin(B[0])*B[1],y=u<.62?1.15*Math.sin(Math.min(1,u/.62)*PI/2):1.15*(1-Math.pow((u-.62)/.38,2.2));
  cek.position.set(lerp(xa,xb,k),y-.01,lerp(za,zb,k));cek.rotation.set(0,-.5,-.34*y*-1);tp.position.y=-.012*Math.exp(-u*9)*Math.cos(u*40);
  const s=ss(0,5,t);bak(cam,lerp(-1.6,.8,s),lerp(6.6,7.8,s),lerp(7.6,6.9,s),0,.1,.1)}}
