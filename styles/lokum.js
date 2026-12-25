// Lokum kesimi: bıçak iner, saydam lokum küplere ayrılır, pudra uçar / translucent Turkish delight sliced into cubes
import{T,M,PM,RB,PI,V,add,ahsap,gunes,ss,cl,lerp,rng,hash,bak}from'../engine.js';
export const ayar={fov:30,env:.65,ao:.7,poz:.95};
export default({sc,cam})=>{
 sc.background=new T.Color(0x4a2830);sc.fog=new T.Fog(0x4a2830,14,40);gunes(sc,0xffe9cf,3,-5,7,-3,6,6);sc.add(new T.HemisphereLight(0xffeedd,0x6a3a34,.5));const r=rng(41);
 add(sc,new RB(6.4,.3,8,5,.1),M(0xffffff,.55,0,{map:ahsap(0x6a3d20,0xb07a48)}),0,-.16,0);add(sc,new T.PlaneGeometry(200,200),M(0x3a2028,.9),0,-.32,0,-PI/2);
 // 3x5 küp; dilimler sırayla ayrılır / bars split one after another
 const NX=3,NZ=6,B=.86,lk=PM(0xe8506e,.34,{sheen:.4,sheenColor:new T.Color(0xffc0cc),clearcoat:.25,clearcoatRoughness:.5,emissive:0xb01638,emissiveIntensity:.16,transparent:true,opacity:.7}),ic=PM(0xf0a0ae,.9,{transparent:true,opacity:.32}),fs=M(0xd9a45c,.65),fk=M(0x7a3a22,.7),K=[];
 const g=new RB(B*.985,B*.92,B*.985,6,.07),dk=new T.SphereGeometry(1,14,10),pz=M(0xfffafa,1);
 for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){const o=new T.Group();sc.add(o);const m=add(o,g,lk);m.renderOrder=2;
  for(let i=0;i<9;i++){const s=.055+.05*r(),f=add(o,dk,i%4==3?fk:fs,(r()-.5)*.5,(r()-.5)*.5,(r()-.5)*.5);f.scale.set(s*1.5,s,s);f.rotation.set(r()*3,r()*3,r()*3);if(i<3){f.position.z=(i-1)*.29||.29;f.castShadow=false}}
  // pudra şekeri: yüzeye yapışan zerreler
  const P=new T.InstancedMesh(dk,pz,260),O=new T.Object3D();for(let i=0;i<260;i++){const a=r()-.5,b=r()-.5,u=i<170?0:1+(i%4);const h=B*.46+.004,q=B*.4925+.002;u==0?O.position.set(a*.83,h-.002,b*.83):u==1?O.position.set(a*.8,b*.75,q):u==2?O.position.set(a*.8,b*.75,-q):O.position.set(u==3?q:-q,b*.75,a*.8);const s=.005+.011*r()*r();O.scale.set(s,s*.7,s);O.updateMatrix();P.setMatrixAt(i,O.matrix)}P.castShadow=false;o.add(P);K.push({o,x:x-(NX-1)/2,z,e:hash(x,z)-.5,e2:hash(z+5,x)-.5})}
 const TZ=400,toz=new T.InstancedMesh(dk,pz,TZ),TT=Array.from({length:TZ},(_,i)=>({k:i%5,x:(r()-.5)*2.8,vx:(r()-.5)*1.6,vy:.5+1.7*r(),vz:(r()-.5)*2.6,s:.005+.012*r()}));toz.frustumCulled=false;sc.add(toz);
 // yere serpilmiş şeker
 const ys=new T.InstancedMesh(dk,pz,2600),O=new T.Object3D();for(let i=0;i<2600;i++){const a=r()*2*PI,q=1.2+r()*r()*2.4;O.position.set(Math.cos(a)*q*.9,-.005,Math.sin(a)*q*1.5);const s=.006+.02*r()*r();O.scale.set(s,s*.5,s);O.updateMatrix();ys.setMatrixAt(i,O.matrix)}ys.receiveShadow=true;sc.add(ys);
 // bıçak
 const bc=new T.Group();sc.add(bc);const sh=new T.Shape();sh.moveTo(-1.9,0);sh.lineTo(1.75,0);sh.quadraticCurveTo(2.35,.3,2.3,.95);sh.lineTo(-1.9,.95);add(bc,new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:24}).translate(0,0,-.017),M(0xe4e9ee,.16,1));add(bc,new RB(1.7,.36,.16,5,.07),M(0xffffff,.45,0,{map:ahsap(0x25130a,0x5b341c,4)}),-2.7,.72,0);for(let i=0;i<3;i++)add(bc,new T.CylinderGeometry(.045,.045,.19,20).rotateX(PI/2),M(0xd9b25a,.25,1),-2.15-i*.5,.72,0);
 const KS=5,b0=.35,DT=.8,kes=i=>b0+i*DT;// kesim anları
 return t=>{// öndeki dilimden başlar
  for(const k of K){const i=NZ-1-k.z;let z=(k.z-(NZ-1)/2)*B,rx=0,y=B*.46,x=k.x*B;if(i<KS){const u=cl((t-kes(i)-.02)/.7),e=1-Math.pow(1-u,3);z+=e*(.62-.0*i)*(1)+ (KS-1-i)*0;}
   let it=0;for(let j=i+1;j<KS;j++)it+=0;const u=i<KS?cl((t-kes(i))/.55):0,h=Math.sin(PI*u)*.1;z+=it;k.o.position.set(x*(1+.16*ss(0,.6,u)),y+h*.5,z+(KS-i>0&&i<KS?(KS-1-i)*.32*ss(0,1,u):0));k.o.rotation.set(h*1.1,k.e*.26*ss(0,1,u),0);const q=i<KS?t-kes(i):-1,j=q>0?.06*Math.exp(-q*7)*Math.sin(q*34):0;const on=i==Math.floor(cl((t-b0)/DT,0,KS-1))+1?1:0,bs=on?cl(1-Math.abs(t-kes(i-1))/.12)*.05:0;k.o.scale.set(1+j,1-j*1.4-bs,1+j)}
  const n=Math.min(KS-1,Math.max(0,Math.floor((t-b0+DT*.55)/DT))),q=t-kes(n),zk=i=>((NZ-1-i)-(NZ-1)/2-.5)*B,z=n+1<KS?lerp(zk(n),zk(n+1),ss(.16,.42,q)):zk(n),y=q<0?1.45*Math.pow(cl(-q/.34),1.6):1.45*ss(.02,.34,q)+(n==KS-1?1.6*ss(.2,.8,q):0);bc.position.set(.15+.25*Math.sin(cl(-q/.34)*2),y+.005,z);bc.rotation.set(0,0,.12*cl(y));
  TT.forEach((p,i)=>{const a=t-kes(p.k);if(a<0||a>1.1){O.scale.setScalar(0)}else{O.position.set(p.x*.5+p.vx*a*.6+p.x*.4,Math.max(.0,.86+p.vy*a-2.6*a*a),zk(p.k)+p.vz*a*.5);O.scale.setScalar(p.s)}O.updateMatrix();toz.setMatrixAt(i,O.matrix)});toz.instanceMatrix.needsUpdate=true;
  const s=ss(0,5,t);bak(cam,lerp(3.4,-2.2,s),lerp(3.7,5.6,s),lerp(9.2,10.2,s),0,.35,lerp(.7,.95,s))}}
