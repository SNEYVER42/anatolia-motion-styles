// Sabun kesme: çizilmiş küpler bıçakla kat kat dökülür / satisfying soap cutting, scored cubes flake off layer by layer
import{T,M,PM,RB,PI,add,ahsap,gunes,ss,cl,lerp,hash,bak}from'../engine.js';
export const ayar={fov:30,env:.35,ao:.95};
const RN=['#f6a6b8','#f7d08a','#9fd8c4','#9db8f0'].map(c=>new T.Color(c));
export default({sc,cam})=>{
 sc.background=new T.Color(0xbfa3cf);sc.fog=new T.Fog(0xbfa3cf,20,50);gunes(sc,0xfff3e4,2.6,-5,8,6,6,6);sc.add(new T.HemisphereLight(0xffffff,0xd8c2dc,.3));add(sc,new T.PlaneGeometry(200,200),M(0xb495c6,.8),0,0,0,-PI/2);
 const NX=9,NY=11,NZ=6,B=.3,g=new RB(B*.955,B*.955,B*.955,2,.022),m=new T.InstancedMesh(g,PM(0xffffff,.42,{sheen:.5,sheenColor:new T.Color(0xffffff),clearcoat:.25,clearcoatRoughness:.4}),NX*NY*NZ),O=new T.Object3D(),K=new T.Color();m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);
 const P=[];for(let z=0;z<NZ;z++)for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const i=P.length;P.push({x:(x-(NX-1)/2)*B,y:.05+(y+.5)*B,z:(NZ/2-z-.5)*B,k:z,r:NY-1-y,a:hash(i,1),b:hash(i,2),c:hash(i,3)});K.copy(RN[z%4]).lerp(RN[(z+1)%4],y/NY*.35).multiplyScalar(.94+.1*hash(i,5));m.setColorAt(i,K)}
 const w=M(0xffffff,.5,0,{map:ahsap(0x8a5a34,0xc79a66)}),ta=add(sc,new RB(4.6,.1,5.6,4,.04),w,0,0,.9);
 const bc=new T.Group();sc.add(bc);const sh=new T.Shape();sh.moveTo(-1.75,0);sh.lineTo(1.75,0);sh.lineTo(1.75,.9);sh.quadraticCurveTo(0,1.12,-1.75,.9);const ce=M(0xe6ebef,.15,1);add(bc,new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:24}),ce,0,0,-.015);add(bc,new RB(3.7,.34,.24,5,.1),M(0xffffff,.45,0,{map:ahsap(0x3b1d10,0x74421f,3)}),0,1.12,0);
 // dilim başına süre; bıçak yukarıdan aşağı iner
 const DT=1.55,INI=1.12,b0=-.35,KS=4,yb=(k,t)=>lerp(NY*B+.15,.06,cl((t-b0-k*DT)/INI)),F=9;
 // satır kesim anı
 const an=(k,r)=>b0+k*DT+INI*cl((NY*B+.15-(.05+(NY-1-r)*B+B))/(NY*B+.09))+.02;
 return t=>{P.forEach((p,i)=>{let x=p.x,y=p.y,z=p.z,rx=0,ry=0,rz=0;if(p.k<KS){const q=t-an(p.k,p.r)-p.a*.05;if(q>0){const vz=.75+1.1*p.b,vx=(p.c-.5)*1.5,h=p.y-.05-B/2+0,vy=.35+.5*p.a,T0=(vy+Math.sqrt(vy*vy+2*F*Math.max(0,h-p.a*.22)))/F,u=Math.min(q,T0);const yer=.05+B/2+p.a*.22*(p.r<8?1:0);x+=vx*u;z+=vz*u+.03;y=q<T0?p.y+vy*u-F/2*u*u:yer;const e=q<T0?0:q-T0;y+=.09*Math.exp(-e*7)*Math.abs(Math.sin(e*13))*(e>0);const a=u*(5+4*p.b);rx=a;ry=vx*u*2;rz=(p.a-.5)*a;if(q>=T0){const s=ss(0,.18,e),n=v=>lerp(v,Math.round(v/(PI/2))*PI/2,s);rx=n(rx);rz=n(rz)}y=Math.max(y,.05+B/2)}}O.position.set(x,y,z);O.rotation.set(rx,ry,rz);O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.instanceMatrix.needsUpdate=true;
  const f=(t-b0)/DT,k=Math.min(KS-1,Math.max(0,Math.floor(f))),u=(f-k)*DT,zk=i=>(NZ/2-i-1)*B+.004;let y,z=zk(k);if(u<INI)y=yb(k,t);else{const a=(u-INI)/(DT-INI);y=lerp(.06,NY*B+.15,ss(0,1,a));z=zk(k)+.0;const g=Math.sin(cl(a)*PI)*.55;z+=g;if(k<KS-1)z=lerp(zk(k),zk(k+1),ss(.75,1,a))+g}bc.position.set(.05*Math.sin(t*3),y,z);bc.rotation.x=.1*Math.sin(cl(u/INI)*PI);
  const s=ss(0,5,t);bak(cam,lerp(4.2,-3.2,s),lerp(5.2,6.2,s),lerp(12.2,12.8,s),0,1.45,.7)}}
