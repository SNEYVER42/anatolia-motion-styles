// Kâğıt katlama: tek yaprak Miura katıyla kapanır, açılır / one sheet folds and unfolds along an exact Miura pattern; loop
import{T,M,V,PI,add,cv,gunes,ss,cl,lerp,hash,bak}from'../engine.js';
export const ayar={fov:30,env:.35,ao:.9};
export default({sc,cam})=>{
 sc.background=new T.Color(0xf2c14e);sc.fog=new T.Fog(0xf2c14e,26,70);gunes(sc,0xfff4e0,2.6,-7,8,4,7,4);sc.add(new T.HemisphereLight(0xffffff,0xb07a20,.4));add(sc,new T.PlaneGeometry(200,200),M(0xe9b23c,.9),0,-.02,0,-PI/2);
 const NI=10,NJ=12,ga=PI/3,b=.6,a=.5,tg=Math.tan(ga);
 // desen: düz açıkken yaprağın üstüne basılı
 const ds=cv(1024,1280,(c,w,h)=>{c.fillStyle='#17457f';c.fillRect(0,0,w,h);const q=w/5;for(let j=0;j<7;j++)for(let i=0;i<6;i++){const x=(i+(j&1)*.5)*q,y=(j+.35)*h/6.4;c.save();c.translate(x,y);for(let k=0;k<8;k++){c.rotate(PI/4);c.fillStyle='#f4efe2';c.beginPath();c.moveTo(0,0);c.lineTo(24,-52);c.lineTo(0,-92);c.lineTo(-24,-52);c.fill();c.fillStyle='#d8402f';c.beginPath();c.moveTo(0,-30);c.lineTo(10,-54);c.lineTo(0,-76);c.lineTo(-10,-54);c.fill()}c.fillStyle='#f2b632';c.beginPath();c.arc(0,0,20,0,7);c.fill();c.restore()}for(let j=0;j<8;j++)for(let i=0;i<7;i++){const x=(i+(j&1)*.5+.5)*q,y=(j+.35)*h/6.4;c.fillStyle='#35a08e';c.save();c.translate(x,y);c.rotate(PI/4);c.fillRect(-15,-15,30,30);c.restore()}c.strokeStyle='#f4efe2';c.lineWidth=14;c.strokeRect(14,14,w-28,h-28)});
 const g=new T.BufferGeometry(),n=NI*NJ*6,p=new Float32Array(n*3),nr=new Float32Array(n*3),uv=new Float32Array(n*2);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));
 const kose=(th,G=V)=>{const s=Math.sin(th),co=Math.cos(th),H=a*s*Math.sin(ga),k=Math.sqrt(1+co*co*tg*tg),S=b*co*tg/k,L=a*Math.sqrt(1-s*s*Math.sin(ga)**2),Vv=b/k;return{f:(i,j)=>[(i-NI/2)*S,(j%2)*H,(j-NJ/2)*L+((i%2)-.5)*Vv],H}};
 const F=kose(0),W0=NI*b*Math.sin(ga),H0=NJ*a+b*Math.cos(ga),TR=[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]];for(let j=0,k=0;j<NJ;j++)for(let i=0;i<NI;i++)for(const[x,y]of TR){const[X,,Z]=F.f(i+x,j+y);uv[k++]=X/W0+.5;uv[k++]=.5-Z/H0}
 add(sc,g,M(0xffffff,.85,0,{map:ds}));const ar=add(sc,g,M(0xe2543f,.85,0,{side:T.BackSide}));ar.castShadow=true;for(const m of sc.children)if(m.geometry===g){m.frustumCulled=false}
 const A=V(),B=V(),C=V();
 return t=>{const w=t/5*2*PI,k=.5-.5*Math.cos(w),e=k*k*(3-2*k),{f}=kose(lerp(.2,1.3,e));for(let j=0,q=0;j<NJ;j++)for(let i=0;i<NI;i++){const P=TR.map(([x,y])=>f(i+x,j+y));for(const o of[0,3]){A.set(...P[o]);B.set(...P[o+1]).sub(A);C.set(...P[o+2]).sub(A);B.cross(C).normalize();for(let m=0;m<3;m++,q+=3){p[q]=P[o+m][0];p[q+1]=P[o+m][1]+.01;p[q+2]=P[o+m][2];nr[q]=B.x;nr[q+1]=B.y;nr[q+2]=B.z}}}g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;
  const an=.35+.5*Math.sin(w)*.6,d=lerp(1.03,.64,e);bak(cam,Math.sin(an)*13*d,17.5*d,Math.cos(an)*13*d,0,.1,0)}}
