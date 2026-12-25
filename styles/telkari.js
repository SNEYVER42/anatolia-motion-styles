// Telkâri: gümüş tel kıvrılarak motif örer / silver filigree wire curls itself into a brooch
import{T,M,PM,V,PI,add,cv,gunes,ss,cl,lerp,hash,noise,bak}from'../engine.js';
export const ayar={fov:30,env:2.8,ao:.6,bloom:.2,isik:'studyo'};
export default({sc,cam})=>{
 sc.background=new T.Color(0x24060f);gunes(sc,0xffe9cc,2.2,-5,8,5,5,4);sc.add(new T.HemisphereLight(0xcfdcff,0x5a1a2a,.5));
 add(sc,new T.PlaneGeometry(40,40),new T.MeshPhysicalMaterial({color:0x4a0c1e,roughness:1,sheen:1,sheenColor:new T.Color(0xc04a68),sheenRoughness:.5,bumpMap:cv(256,256,(c,w)=>{for(let i=0;i<w*w;i++){const v=hash(i%w,i/w|0)*255|0;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i%w,i/w|0,1,1)}},false),bumpScale:.6}),0,0,-.12);
 const gu=M(0xe4e8ec,.2,1),W=[],tel=(P,r,b,d,z=0,kap=false)=>{const g=new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>V(p[0],p[1],(p[2]||0)+z)),kap),Math.max(24,P.length*5),r,8,kap),m=add(sc,g,gu);W.push({g,n:g.index.count,b,d});return m};
 const hal=(R,n=72,f)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI,q=f?f(a):R;return[Math.cos(a)*q,Math.sin(a)*q]}),kiv=(x,y,a,R,yon,tur=1.6,z=0)=>{const P=[];for(let i=0;i<=34;i++){const u=i/34,q=R*(1-u*.86),w=a+yon*u*tur*2*PI;P.push([x+Math.cos(w)*q-Math.cos(a)*R,y+Math.sin(w)*q-Math.sin(a)*R,z+u*.05])}return P},don=(P,a)=>P.map(([x,y,z])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z]);
 // ana iskelet
 tel(hal(.42),.035,-.4,.7,.05,true);tel(hal(.95),.04,-.2,.9,0,true);tel(hal(1.62,144,a=>1.72+.2*Math.abs(Math.cos(a*4))),.045,.5,1.4,0,true);tel(hal(2.3,200,a=>2.42+.26*Math.abs(Math.sin(a*8))),.045,1.1,1.6,0,true);
 const B=[];for(let k=0;k<8;k++){const a=k*PI/4,d=k*.05;
  // yaprak: iki telli damla ve içi kıvrım
  const y=(s,R0,R1,g)=>Array.from({length:22},(_,i)=>{const u=i/21;return[lerp(R0,R1,u),s*g*Math.sin(PI*Math.pow(u,.8))]});for(const s of[-1,1]){tel(don(y(s,.95,1.86,.3),a),.034,.55+d,.8);tel(don(kiv(1.38,s*.03,-s*PI/2,.115,s),a),.021,1.1+d,.7,.02);tel(don(kiv(1.13,s*.02,-s*PI/2,.075,s),a),.018,1.2+d,.6,.02);tel(don(kiv(.52,s*.02,s*.3,.17,s,1.4),a+PI/8),.024,.2+d,.7,.02);tel(don(kiv(2.02,s*.05,-s*1.2,.2,s,1.7),a+PI/8),.026,1.6+d,.8,.02);tel(don(kiv(2.2,s*.2,-s*.9,.13,-s,1.5),a+PI/8),.02,1.8+d,.7,.02);tel(don(kiv(1.98,s*.28,s*2.2,.12,s,1.5),a),.02,1.75+d,.7,.02);tel(don(kiv(.95+.4,s*.42,s*1.9,.13,-s,1.6),a),.02,1.35+d,.7,.02)}
  B.push([Math.cos(a)*1.95,Math.sin(a)*1.95,.075,2.5+d],[Math.cos(a)*.68,Math.sin(a)*.68,.06,1.2+d]);const e=a+PI/8;B.push([Math.cos(e)*1.6,Math.sin(e)*1.6,.09,2.3+d]);for(let j=0;j<2;j++){const f=k*PI/4+(j+.5)*PI/8;B.push([Math.cos(f)*2.8,Math.sin(f)*2.8,.1,3+d])}}
 for(let k=0;k<44;k++){const a=k/44*2*PI;B.push([Math.cos(a)*1.06,Math.sin(a)*1.06,.03,2+k*.012])}
 const gk=new T.SphereGeometry(1,24,16),BM=B.map(([x,y,s,b])=>({m:add(sc,gk,gu,x,y,.03),s,b}));
 const tas=add(sc,new T.SphereGeometry(.36,64,32,0,2*PI,0,PI/2).rotateX(PI/2),PM(0x0a9aa0,.08,{clearcoat:1,emissive:0x04484c,emissiveIntensity:.7}),0,0,.02);
 return t=>{for(const{g,n,b,d}of W)g.setDrawRange(0,Math.floor(n*ss(0,1,(t+.75-b)/d)/48)*48);for(const{m,s,b}of BM){const q=t+.6-b,u=q<=0?0:1-Math.exp(-q*11)*Math.cos(q*22);m.scale.setScalar(Math.max(.0001,s*u))}const q=t-2.7,u=q<=0?0:1-Math.exp(-q*6)*Math.cos(q*14);tas.scale.setScalar(Math.max(.0001,u));
  const s=ss(0,5,t),d=lerp(17.5,22,s),a=lerp(-.6,.22,s);bak(cam,Math.sin(a)*d,lerp(-5.5,-1.8,s),Math.cos(a)*d*.93,0,0,0)}}
