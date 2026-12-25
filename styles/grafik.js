// Büyüyen grafik: sütunlar yükselir, sayılar sayar, ok tırmanır / bars rise, numbers count up and an arrow climbs over them
import{T,M,PM,V,RB,PI,add,cv,gunes,ss,cl,lerp,bak}from'../engine.js';
export const ayar={fov:30,env:.5,ao:.8};
// kendi verin: etiket ve değer
export const VERI=[['OCA',12],['ŞUB',19],['MAR',27],['NİS',23],['MAY',38],['HAZ',56]];
export default({sc,cam})=>{
 sc.background=new T.Color(0xf3ead9);sc.fog=new T.Fog(0xf3ead9,28,80);gunes(sc,0xfff4e2,2.4,-7,10,8,7,4);sc.add(new T.HemisphereLight(0xffffff,0xb0a080,.45));add(sc,new T.PlaneGeometry(200,200),M(0xeadfc8,.85),0,-.2,0,-PI/2);
 const N=VERI.length,DX=.76,EN=Math.max(...VERI.map(v=>v[1])),HM=4.6,RK=[0x1f4f86,0x2a7f9a,0x3aa08a,0xe9a22e,0xe5702c,0xd0312a];add(sc,new RB(N*DX+.35,.2,1.5,4,.06),PM(0xffffff,.35,{clearcoat:.6}),0,-.1,0);
 // arka ızgara
 for(let i=1;i<=5;i++)add(sc,new T.BoxGeometry(N*DX+.2,.018,.018),M(0xcdbf9f,.8),0,i*HM/5,-.62);for(const s of[-1,1])add(sc,new T.BoxGeometry(.03,HM+.1,.03),M(0xcdbf9f,.8),s*(N*DX/2+.1),HM/2,-.62);
 const ya=(w,h,f)=>{const m=cv(w,h,()=>{}),c=m.image.getContext('2d',{willReadFrequently:true});return{m,f:s=>{c.clearRect(0,0,w,h);c.font=f;c.textAlign='center';c.textBaseline='middle';return c}}};
 const S=VERI.map(([et,v],i)=>{const x=(i-(N-1)/2)*DX,g=new RB(.56,1,.56,5,.07);g.translate(0,.5,0);const m=add(sc,g,PM(RK[i%6],.28,{clearcoat:.9,clearcoatRoughness:.1}),x,0,0),H=v/EN*HM,p0=Float32Array.from(g.attributes.position.array),y=ya(256,144,'800 112px "DejaVu Sans",Arial,sans-serif'),e=ya(256,96,'800 70px "DejaVu Sans",Arial,sans-serif'),c=e.f();c.fillStyle='#3a3226';c.fillText(et,128,42);e.m.needsUpdate=true;const em=add(sc,new T.PlaneGeometry(.72,.27),new T.MeshBasicMaterial({map:e.m,transparent:true}),x,-.1,.756);em.castShadow=false;const ym=add(sc,new T.PlaneGeometry(.78,.44),new T.MeshBasicMaterial({map:y.m,transparent:true}),x,1,.1);ym.castShadow=false;return{m,g,p0,H,v,x,y,ym,b:-.35+i*.36,son:-1}});
 const boy=(s,t)=>{const q=t-s.b;return q<=0?.12:lerp(.12,s.H,Math.max(0,1-Math.exp(-q*3.4)*Math.cos(q*5.2)))};
 // tırmanan ok
 const om=PM(0x1d1b22,.3,{clearcoat:.8}),PT=S.map(s=>V(s.x-.3,s.H+.74,.1));PT.unshift(V(PT[0].x-.42,PT[0].y-.18,.1));const son=PT[PT.length-1];son.y+=.1;const C=new T.CatmullRomCurve3(PT,false,'centripetal'),NT=240,tg=new T.TubeGeometry(C,NT,.05,14),tb=add(sc,tg,om),uc=add(sc,new T.ConeGeometry(.16,.34,28),om),Y=V(0,1,0),A=V(),B=V();uc.frustumCulled=false;
 return t=>{S.forEach(s=>{const h=boy(s,t),p=s.g.attributes.position;for(let i=0;i<p.count;i++){const y=s.p0[i*3+1];p.setY(i,y>.5?h-(1-y):y*Math.min(1,h/.15))}p.needsUpdate=true;const k=Math.round(s.v*cl(h/s.H)*(t-s.b>1.6?1:1)),q=t-s.b>1.3?s.v:Math.min(s.v,k);if(q!==s.son){s.son=q;const c=s.y.f();c.fillStyle='#2a241c';c.fillText(q,128,74);s.y.m.needsUpdate=true}s.ym.position.y=h+.25});
  const u=ss(0,1,cl((t-2.35)/1.9)),n=Math.floor(u*NT);tg.setDrawRange(0,n*14*6);uc.visible=tb.visible=u>.004;C.getPointAt(Math.min(1,n/NT),A);C.getTangentAt(Math.min(1,n/NT),B);uc.position.copy(A).addScaledVector(B,.1);uc.quaternion.setFromUnitVectors(Y,B);
  // ok gelince sayılar okun altında kalmasın diye öne çıkar
  const s=ss(0,5,t),a=lerp(-.42,.3,s);bak(cam,Math.sin(a)*19,lerp(5.2,4.6,s),Math.cos(a)*19,0,2.45,0)}}
