// Çini: karolar dönerek duvara oturur, desen tamamlanır / glazed tiles flip onto the wall and complete a pattern
import{T,M,PM,RB,PI,add,cv,gunes,ss,cl,lerp,hash,noise,bak}from'../engine.js';
export const ayar={fov:30,env:.42,ao:.6,isik:'studyo'};
const LA='#12399b',TU='#17a3b8',KI='#c8321f',YE='#1c7a55',BE='#f6f3ea';
function desen(c,w){c.fillStyle=BE;c.fillRect(0,0,w,w);c.translate(w/2,w/2);const s=w/2;c.lineJoin='round';
 const yap=(r0,r1,g,dolgu,ciz=LA)=>{c.beginPath();c.moveTo(0,-r0*s);c.bezierCurveTo(g*s,-lerp(r0,r1,.3)*s,g*.9*s,-lerp(r0,r1,.75)*s,0,-r1*s);c.bezierCurveTo(-g*.9*s,-lerp(r0,r1,.75)*s,-g*s,-lerp(r0,r1,.3)*s,0,-r0*s);c.fillStyle=dolgu;c.fill();c.strokeStyle=ciz;c.lineWidth=w*.007;c.stroke()};
 const don=(n,f,a0=0)=>{for(let i=0;i<n;i++){c.save();c.rotate(a0+i*2*PI/n);f();c.restore()}};
 don(4,()=>{c.translate(0,-s);c.beginPath();c.arc(0,0,s*.3,0,2*PI);c.fillStyle=TU;c.fill();c.strokeStyle=LA;c.lineWidth=w*.009;c.stroke();don(8,()=>yap(.06,.27,.055,BE));c.beginPath();c.arc(0,0,s*.07,0,2*PI);c.fillStyle=KI;c.fill()});
 don(4,()=>{c.translate(s,-s);c.beginPath();c.arc(0,0,s*.5,0,2*PI);c.fillStyle=LA;c.fill();don(12,()=>yap(.15,.47,.07,BE));don(12,()=>yap(.2,.4,.035,KI,KI));c.beginPath();c.arc(0,0,s*.15,0,2*PI);c.fillStyle=TU;c.fill()});
 don(4,()=>{c.strokeStyle=YE;c.lineWidth=w*.014;c.beginPath();c.moveTo(0,-s*.3);c.bezierCurveTo(s*.26,-s*.42,s*.22,-s*.6,s*.34,-s*.66);c.moveTo(0,-s*.3);c.bezierCurveTo(-s*.26,-s*.42,-s*.22,-s*.6,-s*.34,-s*.66);c.stroke();for(const k of[-1,1]){c.save();c.translate(k*s*.2,-s*.44);c.rotate(k*1.1);yap(0,.17,.04,YE,YE);c.restore()}});
 don(8,()=>{yap(.2,.62,.12,LA);yap(.26,.55,.07,TU,BE);yap(.32,.47,.03,BE,BE)});don(8,()=>{yap(.18,.46,.08,KI,BE)},PI/8);
 c.beginPath();c.arc(0,0,s*.2,0,2*PI);c.fillStyle=BE;c.fill();c.strokeStyle=LA;c.lineWidth=w*.01;c.stroke();don(8,()=>yap(.03,.17,.05,LA));c.beginPath();c.arc(0,0,s*.045,0,2*PI);c.fillStyle=KI;c.fill()}
export default({sc,cam})=>{
 sc.background=new T.Color(0x20303c);const g=gunes(sc,0xffe8cc,2.9,-7,5,8,8,7);sc.add(new T.HemisphereLight(0xdfeaff,0x8a6a50,.9));
 const map=cv(1024,1024,desen),sir=cv(256,256,(c,w)=>{const d=c.createImageData(w,w);for(let i=0;i<w*w;i++){const x=i%w,y=i/w|0,f=k=>noise(x/w*k,y/w*k),v=128+34*(f(5)-.5)+16*(f(13)-.5);d.data.set([v,v,v,255],i*4)}c.putImageData(d,0,0)},false);
 const on=new T.MeshPhysicalMaterial({map,roughness:.22,clearcoat:1,clearcoatRoughness:.06,bumpMap:sir,bumpScale:1.6}),yan=M(0xd9c7a8,.9),geo=new T.BoxGeometry(.985,.985,.09);
 add(sc,new T.PlaneGeometry(14,18),M(0x5d5347,.95,0,{bumpMap:sir,bumpScale:4}),0,0,-.06);
 const K=[],N=7,R=11;for(let j=0;j<R;j++)for(let i=0;i<N;i++){const m=add(sc,geo,[yan,yan,yan,yan,on,yan]),x=i-(N-1)/2,y=j-(R-1)/2;K.push({m,x,y,b:-.75+Math.hypot(x,y)*.66+hash(i,j)*.45,e:hash(j+9,i)-.5})}
 return t=>{for(const{m,x,y,b,e}of K){const u=cl((t-b)/.95),k=1-Math.pow(1-u,3),z=1-k;m.visible=u>0;m.position.set(x+z*e*2.4,y+z*1.6,z*4.6+.0+(u<1?0:0));m.rotation.set(-z*PI*1.15,z*e*4,z*e*2);m.scale.setScalar(Math.min(1,u*6))}
 const s=ss(0,5,t);g.position.x=lerp(-7,6,s);bak(cam,lerp(-4.6,2.2,s),lerp(-3.4,.6,s),lerp(5.6,9.6,s),lerp(-.4,.1,s),lerp(.2,0,s),0)}}
