// Domino: sarmal dizilen taşlar sırayla devrilir / a rainbow spiral of dominoes topples one after another
import{T,M,PM,RB,PI,V,add,gunes,ss,cl,lerp,bak}from'../engine.js';
export const ayar={fov:30,env:.4,ao:.9};
export default({sc,cam})=>{
 sc.background=new T.Color(0xe6d3b8);sc.fog=new T.Fog(0xe6d3b8,24,60);const g=gunes(sc,0xfff1dc,3,-6,11,5,9,6);sc.add(new T.HemisphereLight(0xffffff,0xe8cfae,.25));add(sc,new T.PlaneGeometry(200,200),M(0xdcc6a6,.75),0,0,0,-PI/2);
 // dıştan içe sarmal; eşit aralık
 const P=[],ar=.3;let a=0;while(true){const r=3.25-a*.118;if(r<.62)break;P.push([Math.cos(a)*r*.9,Math.sin(a)*r*1.42,a]);const q=Math.hypot(r*.9*Math.sin(a),r*1.42*Math.cos(a));a+=ar/q}
 const N=P.length,H=.86,D=.13,geo=new RB(.44,H,D,3,.035).translate(0,H/2,-D/2),m=new T.InstancedMesh(geo,PM(0xffffff,.32,{clearcoat:.7,clearcoatRoughness:.15}),N),O=new T.Object3D(),K=new T.Color();m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);
 const nk=new T.InstancedMesh(new T.CylinderGeometry(.036,.036,.012,18).rotateX(PI/2),M(0xffffff,.5),N*4),L=[];nk.frustumCulled=false;sc.add(nk);
 for(let i=0;i<N;i++){const n=P[Math.min(N-1,i+1)],b=P[Math.max(0,i-1)];L.push(Math.atan2(n[0]-b[0],n[1]-b[1]));K.setHSL((.98+i/N*.86)%1,.9,.46);m.setColorAt(i,K)}
 const son=Math.asin(Math.min(1,(ar-D)/H))*1,yat=Math.acos(D/ar)*.995,dt=4.35/N,mt=new T.Matrix4(),lo=new T.Matrix4();
 // son taş topu itmez; ortada altın kupa
 const al=M(0xe8b23a,.22,1),ku=new T.Group();sc.add(ku);const lt=(p,P)=>add(p,new T.LatheGeometry(P.map(a=>new T.Vector2(...a)),64),al);lt(ku,[[0,0],[.3,0],[.3,.08],[.1,.14],[.07,.34],[.2,.5],[.32,.78],[.33,.95],[.29,.95],[.27,.78],[0,.55]]);for(const s of[-1,1]){const h=add(ku,new T.TorusGeometry(.15,.028,12,32,PI),al,s*.31,.74,0,0,0,s>0?-PI/2:PI/2)}
 return t=>{for(let i=0;i<N;i++){const b=-.25+i*dt,q=t-b,u=cl(q/.42),e=u*u*(1.0),s=q>.42?.02*Math.exp(-(q-.42)*12)*Math.sin((q-.42)*50):0,a=i==N-1?PI/2*.0+yat*e:yat*(e+s);O.position.set(P[i][0],0,P[i][1]);O.rotation.set(0,L[i],0);O.scale.set(1,1,1);O.updateMatrix();
   // ön alt kenar etrafında devrilir
   mt.copy(O.matrix).multiply(lo.makeRotationX(a));m.setMatrixAt(i,mt);for(let k=0;k<4;k++){const w=(i*7+k*3)%5;O.position.set(((k&1)-.5)*.2,.2+(k>>1)*.42,.004);O.rotation.set(0,0,0);O.scale.setScalar(k<=(i%4)?1:0);O.updateMatrix();nk.setMatrixAt(i*4+k,lo.copy(mt).multiply(O.matrix))}}
  m.instanceMatrix.needsUpdate=nk.instanceMatrix.needsUpdate=true;const z=t-(-.25+N*dt);ku.position.y=z>0?.55*Math.abs(Math.sin(z*7))*Math.exp(-z*3.5):0;ku.rotation.y=t*.8;
  const s=ss(0,5,t),c=lerp(-.55,.25,s),r=lerp(15,20.5,s),e=lerp(.62,1.02,s);bak(cam,Math.sin(c)*r*Math.cos(e),Math.sin(e)*r,Math.cos(c)*r*Math.cos(e),0,.1,lerp(.7,.2,s))}}
