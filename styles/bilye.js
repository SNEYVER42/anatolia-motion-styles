// Bilye yolu: cam bilyeler sarmal raydan kayar / glass marbles race down a spiral rail; seamless loop
import{T,M,PM,RB,V,PI,add,lat,ahsap,cv,gunes,ss,cl,lerp,bak,gok,hash}from'../engine.js';
export const ayar={fov:30,env:.5,ao:.8,bloom:.15};
export default({sc,cam})=>{
 sc.background=gok([0,'#ffd9a8'],[1,'#f79a7a']);gunes(sc,0xfff0da,2.8,-6,10,7,8,6);sc.add(new T.HemisphereLight(0xffffff,0xf0a080,.3));const w=M(0xffffff,.5,0,{map:ahsap(0xb98450,0xe3b985)}),w2=M(0xffffff,.5,0,{map:ahsap(0x6b3d1f,0x9a5f34,2)}),me=M(0xe9edf0,.18,1);
 add(sc,new T.CylinderGeometry(2.9,3.05,.42,96),w2,0,-.21,0);add(sc,new T.CylinderGeometry(.26,.26,8.6,48),w,0,4.3,0);add(sc,new T.SphereGeometry(.42,48,32),w2,0,8.75,0);
 // yol: 5 dönüş, iniş; sonunda çanağa
 const TU=5,yol=u=>{const a=u*TU*2*PI,R=1.75+.18*Math.sin(u*PI*4);return V(Math.cos(a)*R,7.6-6.75*u-.0*u,Math.sin(a)*R)},P=Array.from({length:401},(_,i)=>yol(i/400)),c=new T.CatmullRomCurve3(P),U=600,A=[],yan=[];c.arcLengthDivisions=1200;const L=c.getLength();
 for(let i=0;i<=U;i++){const p=c.getPointAt(i/U),q=c.getTangentAt(i/U),n=V(q.z,0,-q.x).normalize();if(n.dot(V(p.x,0,p.z))<0)n.negate();A.push({p,q,n})}
 const at=u=>{const k=cl(u)*U,i=Math.min(U-1,k|0),f=k-i;return{p:A[i].p.clone().lerp(A[i+1].p,f),n:A[i].n.clone().lerp(A[i+1].n,f).normalize(),q:A[i].q}},Rb=.27,Ra=.165;
 for(const s of[-1,1]){const E=A.filter((_,i)=>i%2==0).map(({p,n})=>p.clone().addScaledVector(n,s*Ra).add(V(0,s>0?.05:0,0)));add(sc,new T.TubeGeometry(new T.CatmullRomCurve3(E),900,.034,10),me)}
 // dış korkuluk teli ve destek kolları
 for(let k=0;k<TU*8;k++){const{p,n}=at((k+.5)/(TU*8)),y=p.y-.05,d=V(p.x,0,p.z),l=d.length()+Ra;const o=add(sc,new T.CylinderGeometry(.03,.045,l-.2,12).rotateZ(PI/2),w2,0,0,0);const a=Math.atan2(p.z,p.x);o.position.set(Math.cos(a)*(l+.2)/2,y-.04,Math.sin(a)*(l+.2)/2);o.rotation.y=-a}
 const b0=at(1),ca=lat(sc,[[0,0],[1.1,.02],[1.5,.2],[1.62,.42],[1.54,.44],[1.4,.24],[1,.08],[0,.06]],w,0,72);ca.visible=false;
 // girdaplı bilye dokusu
 const RK=[['#e23b3b','#ffe28a'],['#1f6fd6','#bfeaff'],['#17a673','#f3ffd0'],['#8b3fd1','#ffc6f0'],['#f08a1c','#fff0c0'],['#e0408a','#ffffff'],['#1aa7b8','#fff3a0']],NB=28,B=[];
 const mk=RK.map(([a,b],k)=>PM(0xffffff,.06,{clearcoat:1,clearcoatRoughness:.02,map:cv(256,128,(c,w,h)=>{c.fillStyle=a;c.fillRect(0,0,w,h);c.strokeStyle=b;for(let i=0;i<5;i++){c.lineWidth=5+7*hash(i,k);c.beginPath();for(let x=0;x<=w;x+=4)c.lineTo(x,h*(.15+.18*i)+13*Math.sin(x/w*2*PI*(1+i%2)+i*2+k));c.stroke()}})}));
 for(let i=0;i<NB;i++)B.push(add(sc,new T.SphereGeometry(Rb,48,32),mk[i%7]));
 // aynı desen her 2.5 sn'de 7 bilye ilerler → 5 sn'de döngü
 const eks=V();return t=>{B.forEach((m,i)=>{let u=((i/NB+t/5)%1);const s=u*.985+.006,{p,n,q}=at(s);m.position.copy(p).add(V(0,.26,0)).addScaledVector(n,.0);const g=ss(0,.02,u)*(1-ss(.985,1,u));m.scale.setScalar(Math.max(.001,g));eks.set(q.z,0,-q.x).normalize();m.quaternion.setFromAxisAngle(eks,s*L/Rb%(2*PI))});
  const a=t/5*2*PI,d=22.5;const s=.45*Math.sin(a);bak(cam,Math.sin(s)*d,7.4+.8*Math.cos(a),Math.cos(s)*d,0,4.05,0)}}
