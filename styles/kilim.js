// Kilim: tezgâhta sıra sıra büyüyen dokuma / a flat-woven rug grows row by row on the loom
import{T,M,RB,add,ahsap,gunes,ss,cl,lerp,hash,bak,PI,cv}from'../engine.js';
export const ayar={fov:30,env:.55,ao:1};
const C=['#8e1b1b','#e9dcc0','#14284d','#d08a1d','#1f6b5c','#2a1512'].map(c=>new T.Color(c));
const NX=66,NY=104;
function renk(i,j){const x=Math.abs(i-(NX-1)/2),B=NX/2-x;if(B<2)return 5;if(B<7){const k=(j+(B<4.5?0:0))%8;return Math.abs(k-3.5)+Math.abs(B-4.5)<2.6?1:2}if(B<8)return 1;
 const P=48,y=((j+8)%P)-P/2+.5,d=x+Math.abs(y);if(d<3)return 3;if(d<6)return 5;if(d<9)return 1;if(d<14)return(x+ (Math.abs(y)|0)*1|0)%4<2&&d>10?0:4;if(d<15.5)return 1;if(d<20)return 2;if(d<21.5)return 3;
 const e=Math.abs(x-19)+Math.abs(Math.abs(y)-19);if(e<2)return 1;if(e<4)return 4;if(e<5)return 3;const h=Math.abs(Math.abs(y)-23.5);if(h<1)return 1;if(x>9&&x<14&&Math.abs(Math.abs(y)-18)<1)return 3;return 0}
export default({sc,cam})=>{
 sc.background=new T.Color(0x2b1d16);gunes(sc,0xffe3bd,3.1,-6,6,8,8,6);sc.add(new T.HemisphereLight(0xfff0dd,0x40281c,.7));
 const dx=.058,dy=.056,g=new T.SphereGeometry(1,12,8),m=new T.InstancedMesh(g,M(0xffffff,.92,0),NX*NY),O=new T.Object3D(),X=i=>(i-(NX-1)/2)*dx,Y=j=>-3.1+j*dy;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);
 for(let j=0,n=0;j<NY;j++)for(let i=0;i<NX;i++,n++){const c=C[renk(i,j)].clone(),k=.82+.3*hash(i*3.1,j*1.7)+.1*Math.sin(j*.9+hash(j,2)*6)*.5;m.setColorAt(n,c.multiplyScalar(k))}
 const cz=new T.InstancedMesh(new T.CylinderGeometry(.011,.011,9,6),M(0xe9dfca,.9),NX+1);cz.castShadow=true;for(let i=0;i<=NX;i++){O.position.set((i-NX/2)*dx,1,i%2?.028:-.028);O.scale.set(1,1,1);O.updateMatrix();cz.setMatrixAt(i,O.matrix)}sc.add(cz);
 const w=M(0xffffff,.6,0,{map:ahsap(0x4a2a15,0x8a5730)}),a=new T.CylinderGeometry(.24,.24,5.6,40).rotateZ(PI/2);add(sc,a,w,0,-3.35,-.1);add(sc,a,w,0,4.3,-.1);for(const k of[-1,1])add(sc,new RB(.42,10,.42,4,.07),w,k*2.55,0,-.25);
 add(sc,new T.PlaneGeometry(20,20),M(0x6d5443,.95,0,{map:cv(512,512,(c,w,h)=>{c.fillStyle='#b69a80';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=`rgba(${60+90*hash(i,1)|0},45,30,.09)`;c.fillRect(hash(i,2)*w,hash(i,3)*h,3+9*hash(i,4),2+5*hash(i,5))}})}),0,0,-1.6);
 // kirkit (tarak) / beater comb and shuttle yarn
 const kr=new T.Group();sc.add(kr);const me=M(0x9aa1a8,.35,.9);add(kr,new RB(.95,.34,.14,4,.05),w,0,.4,.22);add(kr,new T.CylinderGeometry(.07,.085,1.1,20),w,0,.95,.3,.25);for(let i=0;i<17;i++)add(kr,new T.BoxGeometry(.018,.34,.05),me,(i-8)*dx*.98,.12,.14);
 const ip=add(sc,new T.CapsuleGeometry(.022,1,6,12).rotateZ(PI/2),M(0xffffff,.9)),mk=add(sc,new T.SphereGeometry(.14,32,20),M(0xffffff,.92,0));
 return t=>{const q=lerp(26,NY-.01,ss(-.4,4.55,t)),r=Math.floor(q),f=q-r;for(let j=0,n=0;j<NY;j++)for(let i=0;i<NX;i++,n++){let s=j<r?1:0,y=Y(j);if(j==r){const u=r%2?1-(i+.5)/NX:(i+.5)/NX;s=u<f*1.02?1:0}y+=j>r-3?.02*(1-(r-j)/3)*0:0;O.position.set(X(i),y,(i+j)%2?.03:-.012);O.scale.set(s*dx*.62,s*dy*.62,s*.036);O.rotation.set(0,0,((i+j)%2?.5:-.5)*.5);O.updateMatrix();m.setMatrixAt(n,O.matrix)}O.rotation.set(0,0,0);m.instanceMatrix.needsUpdate=true;
 // iplik yumağı sıranın üstünde gidip gelir (göz yakalayabilsin diye yavaşlatılmış)
 const sx=Math.sin(t*3.1)*1.7,bit=ss(4.3,4.8,t);mk.position.set(sx+bit*4*0,Y(q)+.03+bit*1.1,.17+bit*.5);mk.rotation.set(0,0,-sx*5);const c=C[renk(cl(Math.round(sx/dx+NX/2),0,NX-1),Math.min(r,NY-1))];mk.material.color.lerpColors(C[0],C[3],.5+.5*Math.sin(t*1.3));ip.visible=bit<.3;ip.material.color.copy(mk.material.color);const x0=-NX/2*dx,l=Math.max(.05,sx-x0);ip.scale.set(l/1.044,1,1);ip.position.set((sx+x0)/2,Y(q)+.01,.045);
 const v=Math.abs(Math.sin(t*PI*1.5));kr.position.set(lerp(-1.1,1.1,.5+.5*Math.sin(t*1.7+2)),Y(q)+.02+.5*v+bit*2.6,.12+.18*v);kr.rotation.x=.25*v;
 const s=ss(0,5,t);bak(cam,lerp(-2.6,.3,s),lerp(-1.7,-.2,s),lerp(5.6,12.6,s),lerp(-.35,0,s),lerp(-1.5,.05,s),0)}}
