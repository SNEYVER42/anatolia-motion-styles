// Mozaik: taşlar halka halka düşer, çiçek belirir / stone tesserae drop ring by ring and reveal a flower
import{T,M,RB,PI,add,gunes,ss,cl,lerp,hash,noise,bak}from'../engine.js';
export const ayar={fov:30,env:1.1,ao:.9,isik:'studyo'};
const C={lac:'#14306e',mavi:'#2f7fc1',tur:'#2fb3a8',kr:'#efe3c8',kir:'#b8321f',tu:'#e0842a',al:'#d8a12c',ko:'#3a1d18'};
const renk=(r,a)=>{const p=Math.abs(Math.cos(a*4)),q=Math.abs(Math.sin(a*4));if(r<.28)return'al';if(r<.42)return'ko';
 const d=.55+1.15*Math.pow(p,.8);if(r<d*.62)return'tu';if(r<d*.86)return'kir';if(r<d)return'kr';const e=.6+1.05*Math.pow(q,1.1);if(r<e*.95)return'tur';if(r<e*1.08)return'lac';
 if(r<1.86)return'mavi';if(r<1.98)return'al';if(r<2.34)return Math.floor((a/PI+1)*20+(r-1.98)*0)%2?'kr':'lac';if(r<2.46)return'al';if(r<2.95){const w=2.7+.13*Math.sin(a*16);return Math.abs(r-w)<.07?'kr':r<w?'kir':'tur'}return r<3.08?'al':noise(Math.cos(a)*r*2+9,Math.sin(a)*r*2)>.5?'lac':'mavi'};
export default({sc,cam})=>{
 sc.background=new T.Color(0x2a241f);const g=gunes(sc,0xffe6c4,3.4,-6,8,5,7,4);sc.add(new T.HemisphereLight(0xdfe8ff,0x6b5038,.8));
 add(sc,new T.PlaneGeometry(30,30),M(0x8d7f6c,1),0,0,0,-PI/2);
 const P=[],d=.098;for(let k=1;k<54;k++){const r=k*d,n=Math.round(2*PI*r/d);for(let i=0;i<n;i++){const a=i/n*2*PI+k*.37;if(Math.abs(Math.cos(a)*r)>2.9||Math.abs(Math.sin(a)*r)>5)continue;P.push({r,a,c:renk(r,Math.atan2(Math.sin(a),Math.cos(a))),h:hash(i,k),h2:hash(k+7,i),n})}}
 const geo=new RB(d*.9,.07,d*.86,2,.012),tas=P.filter(p=>p.c!='al'),alt=P.filter(p=>p.c=='al'),O=new T.Object3D(),K=[[tas,M(0xffffff,.45)],[alt,M(0xffffff,.38,.7)]].map(([L,m])=>{const q=new T.InstancedMesh(geo,m,L.length);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;L.forEach((p,i)=>q.setColorAt(i,new T.Color(C[p.c]).multiplyScalar(.78+.4*p.h)));sc.add(q);return[L,q]});
 return t=>{for(const[L,q]of K){L.forEach((p,i)=>{const b=-1.15+p.r*1.1+p.h*.45,u=cl((t-b)/.5),z=1-u*u,c=Math.cos(p.a),s=Math.sin(p.a),v=t-b-.5,j=v>0?.05*Math.exp(-v*9)*Math.abs(Math.sin(v*20)):0;O.position.set(c*p.r*(1+z*.15),.035+z*2.6+j+(p.h2-.5)*.014,-s*p.r*(1+z*.15));O.rotation.set((p.h-.5)*.07+z*4*(p.h-.5),p.a+PI/2+z*3*(p.h2-.5),(p.h2-.5)*.07+z*5*(p.h2-.5));O.scale.setScalar(u>0?1:0);O.updateMatrix();q.setMatrixAt(i,O.matrix)});q.instanceMatrix.needsUpdate=true}
 const s=ss(0,5,t),a=lerp(-.35,.1,s),r=lerp(9,15.6,s),e=lerp(.82,1.36,s);g.position.x=lerp(-7,3,s);bak(cam,Math.sin(a)*r*Math.cos(e),Math.sin(e)*r,Math.cos(a)*r*Math.cos(e),0,0,0)}}
