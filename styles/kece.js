// Keçe: tüylü keçe koyunlar çitten atlar / needle-felted sheep hop over a fence; seamless loop
import{T,M,V,PI,add,gunes,ss,cl,lerp,rng,noise,bak}from'../engine.js';
export const ayar={fov:30,env:.3,ao:.9};
export default({sc,cam})=>{
 sc.background=new T.Color(0x9fc7cf);sc.fog=new T.Fog(0x9fc7cf,22,60);gunes(sc,0xfff0d8,2.5,-6,9,7,8,6);sc.add(new T.HemisphereLight(0xffffff,0x7a8a5a,.35));const r=rng(77);
 // tüy: üçgen yüzeylere serpilen ince lifler
 const lif=new T.ConeGeometry(.0075,.13,4).translate(0,.055,0);lif.computeVertexNormals();const A=V(),B=V(),C=V(),N=V(),O=new T.Object3D(),K=new T.Color();
 const tuy=(p,m,n,renk,u=1,yat=.9)=>{const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry,q=g.attributes.position,nt=q.count/3,al=[];let top=0;for(let i=0;i<nt;i++){A.fromBufferAttribute(q,i*3).multiply(m.scale);B.fromBufferAttribute(q,i*3+1).multiply(m.scale);C.fromBufferAttribute(q,i*3+2).multiply(m.scale);top+=B.sub(A).cross(C.sub(A)).length();al.push(top)}
  const h=new T.InstancedMesh(lif,M(0xffffff,1),n);h.castShadow=false;h.receiveShadow=true;h.frustumCulled=false;for(let i=0;i<n;i++){const e=r()*top;let a=0,b=nt-1;while(a<b){const c=a+b>>1;al[c]<e?a=c+1:b=c}A.fromBufferAttribute(q,a*3).multiply(m.scale);B.fromBufferAttribute(q,a*3+1).multiply(m.scale);C.fromBufferAttribute(q,a*3+2).multiply(m.scale);let x=r(),y=r();if(x+y>1){x=1-x;y=1-y}N.copy(B).sub(A).cross(C.clone().sub(A)).normalize();O.position.copy(A).addScaledVector(B.sub(A),x).addScaledVector(C.sub(A),y);N.x+=(r()-.5)*yat*2;N.y+=(r()-.5)*yat*2;N.z+=(r()-.5)*yat*2;O.quaternion.setFromUnitVectors(V(0,1,0),N.normalize());O.scale.set(1,u*(.5+.9*r()),1);O.updateMatrix();h.setMatrixAt(i,O.matrix);h.setColorAt(i,K.set(renk).offsetHSL((r()-.5)*.025,(r()-.5)*.08,(r()-.5)*.13))}h.position.copy(m.position);h.quaternion.copy(m.quaternion);p.add(h);return h};
 const top=(p,x,y,z,sx,sy,sz,c,n,u,rz=0)=>{const m=add(p,new T.SphereGeometry(1,28,20),M(c,1),x,y,z,0,0,rz);m.scale.set(sx,sy,sz);if(n)tuy(p,m,n,c,u);return m};
 // tepeler
 for(const[x,y,z,a,b,c,n]of[[0,-3.05,0,6.5,3.05,4.6,30000],[-4.5,-3.4,-7,7,5,4,9000],[5,-3.8,-9.5,8,6.6,4,9000]])top(sc,x,y,z,a,b,c,z==0?0x7fae55:z>-8?0x5f9a68:0x4f8a78,n,z==0?1:1.7);
 const gn=top(sc,1.9,5.5,-10,1.15,1.15,1.15,0xf4b63a,5000,2);for(const[x,y,z,s]of[[-2.2,5.4,-6,.7],[1.4,7.9,-7,.55]]){top(sc,x,y,z,s,s*.62,s*.6,0xf7f4ec,2600,1.3);top(sc,x-s*.8,y-.1,z,s*.62,s*.42,s*.5,0xf7f4ec,1300,1.3);top(sc,x+s*.8,y-.08,z,s*.68,s*.45,s*.5,0xf7f4ec,1500,1.3)}
 // çiçekler
 for(let i=0;i<34;i++){const x=(r()-.5)*5,z=1+r()*2.6,y=-3.05+3.05*Math.sqrt(Math.max(0,1-(x/6.5)**2-(z/4.6)**2));top(sc,x,y+.06,z,.07,.06,.07,[0xe8604a,0xf4c542,0xf4f0ff,0xb76fd0][i%4],70,.55)}
 // çit
 const ct=0x9a6238,ci=new T.Group();ci.rotation.y=.62;sc.add(ci);for(const z of[-.75,.75])top(ci,0,.38,z,.11,.55,.11,ct,900,.7);for(const y of[.38,.72]){const m=add(ci,new T.CapsuleGeometry(.075,1.55,8,16).rotateX(PI/2),M(ct,1),0,y,0);tuy(ci,m,900,ct,.7)}
 const koyun=()=>{const o=new T.Group(),g=new T.Group();sc.add(o);o.add(g);const be=0xf6efe0,si=0x3f3230;top(g,0,.78,0,.62,.47,.45,be,5200,1.15);for(let i=0;i<13;i++){const a=i*2.4,q=(i+.5)/13*2-1;top(g,q*.5,.8+Math.sin(a)*.3*Math.sqrt(1-q*q*.6),Math.cos(a)*.3*Math.sqrt(1-q*q*.6),.21,.2,.2,be,650,1.1)}
  const h=new T.Group();h.position.set(.66,1.12,0);g.add(h);top(h,.06,0,0,.25,.215,.19,si,1500,.55,-.25);top(h,-.09,.19,0,.2,.13,.18,be,900,1);for(const s of[-1,1]){top(h,-.06,.06,s*.24,.07,.05,.15,si,350,.5);const e=add(h,new T.SphereGeometry(.045,20,14),M(0xffffff,.3),.2,.06,s*.125);add(h,new T.SphereGeometry(.026,16,12),M(0x0a0a0a,.15),.232,.066,s*.145)}
  const L=[];for(const[x,z]of[[.34,.2],[.34,-.2],[-.34,.2],[-.34,-.2]]){const b=new T.Group();b.position.set(x,.5,z);g.add(b);top(b,0,-.22,0,.085,.26,.085,si,500,.5);L.push(b)}top(g,-.66,.92,0,.13,.12,.12,be,500,1);return{o,g,h,L}};
 const S=[koyun(),koyun(),koyun()];
 const zem=x=>-3.05+3.05*Math.sqrt(1-(x/6.5)**2);
 return t=>{S.forEach(({o,g,h,L},i)=>{const p=((t/5+i/3)%1),x=lerp(-4.6,4.6,p),k=Math.abs(x)<1.25?1-(x/1.25)**2:0,ad=Math.sin(p*3*2*PI*2.2),hp=k?1.28*k:.1*Math.abs(ad);o.position.set(x,zem(x)+hp,0);g.rotation.z=k?-.42*x/1.25:.05*ad;h.rotation.z=k?.12:-.06*ad;L.forEach((b,j)=>b.rotation.z=k?(j<2?.85:-.85)*Math.min(1,k*2):(j%3?1:-1)*.42*ad);const sq=k&&k<.25?1-.0:1+.03*ad;g.scale.set(1/sq,sq,1/sq)});
  const w=t/5*2*PI;bak(cam,Math.sin(w)*.7,2.9+.15*Math.cos(w),14.6,0,1.75,0);gn.rotation.z=w}}
