// Müzik kutusu: silindirdeki iğneler tarağı çalar / pins on a brass drum pluck the steel comb of a music box; loop
import{T,M,PM,V,RB,PI,add,lat,cv,ahsap,gunes,ss,cl,lerp,hash,bak}from'../engine.js';
export const ayar={fov:30,env:.8,ao:.8,bloom:.18};
export default({sc,cam})=>{
 sc.background=new T.Color(0x1d2b3a);sc.fog=new T.Fog(0x1d2b3a,18,40);gunes(sc,0xffe4bd,2.6,-5,8,5,5,4);sc.add(new T.HemisphereLight(0xcfe0ff,0x4a3020,.35));add(sc,new T.PlaneGeometry(200,200),M(0x24384a,.8),0,-1.32,0,-PI/2);
 const w=M(0xffffff,.35,0,{map:ahsap(0x4a1f10,0x8a4422)}),al=M(0xe6b248,.24,1),ce=M(0xdfe5ea,.2,1),kd=new T.MeshPhysicalMaterial({color:0x4a0a1e,roughness:1,sheen:1,sheenColor:new T.Color(0xa03050)});
 // kutu: 4.2 x 1.5 x 3.6
 const X=2.1,Z=1.75;for(const s of[-1,1]){add(sc,new RB(.2,1.5,2*Z+.2,3,.05),w,s*X,-.55,0);add(sc,new RB(2*X+.2,1.5,.2,3,.05),w,0,-.55,s*Z);for(const k of[-1,1])add(sc,new T.SphereGeometry(.15,24,16),al,s*X*.93,-1.25,k*Z*.9)}add(sc,new RB(2*X,.1,2*Z,2,.02),w,0,-1.15,0);add(sc,new T.PlaneGeometry(2*X-.2,2*Z-.2),kd,0,-1.08,0,-PI/2);
 // kapak: arkada açık, içinde ayna
 const kp=new T.Group();kp.position.set(0,.22,-Z-.1);sc.add(kp);kp.rotation.x=-.28;add(kp,new RB(2*X+.24,3.6,.18,3,.06),w,0,1.8,0);add(kp,new T.PlaneGeometry(2*X-.35,3.05),kd,0,1.8,.095);const mt=cv(512,512,c=>{c.translate(256,256);c.strokeStyle='#f2c65a';c.lineWidth=7;for(let i=0;i<8;i++){c.save();c.rotate(i*PI/4);c.beginPath();c.moveTo(0,-60);c.bezierCurveTo(70,-110,40,-190,0,-215);c.bezierCurveTo(-40,-190,-70,-110,0,-60);c.stroke();c.beginPath();c.arc(0,-150,17,0,7);c.stroke();c.restore()}c.beginPath();c.arc(0,0,48,0,7);c.stroke();c.beginPath();c.arc(0,0,232,0,7);c.stroke()});const mm=add(kp,new T.PlaneGeometry(2.7,2.7),new T.MeshStandardMaterial({map:mt,transparent:true,metalness:.6,roughness:.35}),0,1.8,.105);mm.castShadow=false;
 // mekanizma tablası
 add(sc,new RB(3.7,.12,2.9,3,.03),al,0,-.72,0);for(const[x,z]of[[-1.7,1.3],[1.7,1.3],[-1.7,-1.3],[1.7,-1.3]])add(sc,new T.CylinderGeometry(.09,.09,.05,6),ce,x,-.64,z);
 // tarak dişleri ve şarkı (kendi ezgimiz)
 const ND=22,DX=.118,x0=-(ND-1)/2*DX-.15,SR=.56,NT=[];const ez=[4,7,9,11,9,7,12,14,11,9,7,4,2,4,7,9,16,14,11,12,9,7,4,7];ez.forEach((n,i)=>{NT.push([n,i/24]);if(i%3==0)NT.push([Math.max(0,n-4),i/24]);if(i%6==0)NT.push([n%5,i/24+.004]);if(i%4==2)NT.push([Math.min(21,n+5),(i+.5)/24])});
 const dr=new T.Group();dr.position.set(0,-.02,-.12);sc.add(dr);add(dr,new T.CylinderGeometry(SR,SR,3.05,96).rotateZ(PI/2),al,-.15,0,0);for(const x of[-1.7,1.4])add(dr,new T.CylinderGeometry(SR+.05,SR+.05,.05,96).rotateZ(PI/2),ce,x,0,0);const im=new T.InstancedMesh(new T.CylinderGeometry(.013,.02,.11,8).translate(0,.05,0),ce,NT.length),O=new T.Object3D();im.castShadow=true;im.frustumCulled=false;
 // temas: silindir önünde (z yönü), dönüş +x ekseninde; iğne açısı u=0'da temasta
 NT.forEach(([n,u],i)=>{const a=PI/2-u*2*PI;O.position.set(x0+n*DX,Math.cos(a)*SR,Math.sin(a)*SR);O.rotation.set(a,0,0);O.updateMatrix();im.setMatrixAt(i,O.matrix)});dr.add(im);
 for(const x of[-1.86,1.56]){add(sc,new RB(.1,.95,.4,3,.03),ce,x,-.25,-.12);add(sc,new T.CylinderGeometry(.09,.09,.16,24).rotateZ(PI/2),al,x,-.02,-.12)}
 add(sc,new RB(ND*DX+.24,.12,.5,3,.03),ce,-.15,-.07,1.35);add(sc,new RB(ND*DX+.1,.5,.36,3,.03),al,-.15,-.42,1.38);for(let i=0;i<4;i++)add(sc,new T.CylinderGeometry(.06,.06,.05,20),al,-1.2+i*.7,.01,1.38);
 const DS=Array.from({length:ND},(_,i)=>{const o=new T.Group();o.position.set(x0+i*DX,-.05,1.12);sc.add(o);const l=.62;const g=new T.BoxGeometry(DX*.74,.045,l).translate(0,0,-l/2);add(o,g,ce);return{o,N:NT.filter(n=>n[0]==i).map(n=>n[1])}});
 // yan dişli, kurma kolu
 const ds=(N,r,m)=>{const s=new T.Shape();for(let i=0;i<N*4;i++){const a=i/N/4*2*PI,q=(i%4<2?r+.045:r-.045);i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(q,0)}return new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}).rotateY(PI/2)};add(dr,ds(48,.66,al),al,1.6,0,0);const pk=new T.Group();pk.position.set(1.6,-.02+.0,-.12-.93);sc.add(pk);add(pk,ds(20,.27),ce);
 const kl=new T.Group();kl.position.set(X+.1,-.02,-.12);sc.add(kl);add(kl,new T.CylinderGeometry(.05,.05,.9,16).rotateZ(PI/2),ce,-.15,0,0);add(kl,new RB(.07,.75,.13,3,.025),ce,.3,.3,0);add(kl,new T.CylinderGeometry(.09,.075,.32,24).rotateZ(PI/2),w,.5,.62,0);
 // çalan dişten uçan altın toz
 const TZ=90,tz=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:new T.Color(2.4,1.6,.5)}),TZ);tz.frustumCulled=false;sc.add(tz);
 return t=>{const u=(t/5)%1;dr.rotation.x=u*2*PI;kl.rotation.x=u*2*PI;pk.rotation.x=-u*2*PI*48/20;
  DS.forEach(({o,N})=>{let a=0;for(const n of N){let q=((u-n)%1+1)%1*5;a+=.1*Math.exp(-q*7)*Math.sin(q*95);let e=((n-u)%1+1)%1*5;if(e<.09)a+=.09*(1-e/.09)}o.rotation.x=a});
  for(let i=0;i<TZ;i++){const[n,b]=NT[i%NT.length],q=(((u-b)%1+1)%1)*5+(i/NT.length|0)*.05,f=q/1.6;if(f>1)O.scale.setScalar(0);else{const h=hash(i,1)-.5,k=hash(i,2);O.position.set(x0+n*DX+h*.7*f+.1*Math.sin(q*4+i),.05+f*(1.2+k),.5+(k-.5)*.5*f);O.scale.setScalar(.024*Math.sin(PI*Math.min(1,f*1.02+.02)))}O.rotation.set(0,0,0);O.updateMatrix();tz.setMatrixAt(i,O.matrix)}tz.instanceMatrix.needsUpdate=true;
  const w=t/5*2*PI,a=-.28+.24*Math.sin(w);bak(cam,Math.sin(a)*15.5,12.4+.4*Math.cos(w),Math.cos(a)*15.5,.1,.35,-.2)}}
