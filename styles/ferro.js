// Mıknatıslı sıvı: siyah sıvı mıknatısa göre dikenlenir / ferrofluid spikes follow a moving magnet
import{T,M,PM,PI,add,lat,gunes,ss,cl,lerp,bak,gok,noise}from'../engine.js';
export const ayar={fov:28,env:.75,ao:.35,bloom:.2,isik:'koyu'};
export default({sc,cam})=>{
 sc.background=gok([0,'#123c44'],[.55,'#1f6a70'],[1,'#0b2328']);gunes(sc,0xffffff,1.6,-4,8,3,5,6);const a=new T.PointLight(0xff8a3c,30,20);a.position.set(4,2.2,-3);const b=new T.PointLight(0x4fd8ff,24,20);b.position.set(-4,1.8,-2);sc.add(a,b,new T.HemisphereLight(0xbfe8ee,0x123238,.8));
 const N=420,R=2.05,g=new T.PlaneGeometry(2*R,2*R,N,N).rotateX(-PI/2),p=g.attributes.position,x0=p.array.slice();for(let i=0;i<p.count;i++){let x=x0[i*3]/R,z=x0[i*3+2]/R;const X=x*Math.sqrt(1-z*z/2),Z=z*Math.sqrt(1-x*x/2);x0[i*3]=X*R;x0[i*3+2]=Z*R}
 add(sc,g,PM(0x050506,.1,{metalness:.35,clearcoat:1,clearcoatRoughness:.03}));
 lat(sc,[[0,-.5],[2.4,-.5],[2.62,-.42],[2.72,-.05],[2.66,.03],[2.52,.0],[2.3,-.16],[2.0,-.2],[0,-.2]],PM(0xf2ede2,.18,{clearcoat:1}),0,128);add(sc,new T.PlaneGeometry(300,300),M(0x1c5a60,.55),0,-.5,0,-PI/2);
 const mk=new T.Group();sc.add(mk);const ce=M(0xc8ced4,.22,1),kz=PM(0xc81e1e,.25,{clearcoat:1});add(mk,new T.CylinderGeometry(.42,.42,.55,64),ce,0,.275,0);add(mk,new T.CylinderGeometry(.42,.42,.7,64),kz,0,.9,0);
 // altıgen diken merkezleri / hex lattice of spikes
 const C=[],d=.25;for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const x=(i+(j&1)*.5)*d,z=j*d*.866;if(Math.hypot(x,z)<1.85)C.push([x,z])}
 return t=>{const w=t/5*2*PI,mx=.85*Math.sin(w),mz=.55*Math.sin(w*2),gu=.45+.55*ss(-.75,.55,-Math.cos(w*2+.6)),my=1.75-.45*gu;mk.position.set(mx,my,mz);mk.rotation.set(.06*Math.cos(w*2),0,-.12*Math.cos(w));
  const P=C.map(([x,z])=>{const r=Math.hypot(x-mx,z-mz),k=gu*Math.exp(-r*r/(.62+.25*gu));return[x-(x-mx)*.12*k,z-(z-mz)*.12*k,k]});
  const y=new Float32Array(p.count);for(let i=0;i<p.count;i++){const x=x0[i*3],z=x0[i*3+2],q=Math.hypot(x-mx,z-mz),K=gu*Math.exp(-q*q/(.62+.25*gu));let h=.26*K-.03+.012*Math.sin(x*3+w*2)*Math.cos(z*3-w);if(K>.002){let m=9,e=0;for(const c of P){const X=x-c[0],Z=z-c[1],D=X*X+Z*Z;if(D<m){m=D;e=c[2]}}const s=Math.sqrt(m)/(d*.62);if(s<1)h+=Math.pow(e,1.15)*.92*Math.pow(1-s,1.75)*(1-.25*(1-s))}
   const rr=Math.hypot(x,z)/R;y[i]=h*(1-Math.pow(rr,8))-.02*Math.pow(rr,12);p.setXYZ(i,x,Math.min(y[i],my-.03),z)}p.needsUpdate=true;g.computeVertexNormals();
  const s=w*.0+.32*Math.sin(w);bak(cam,Math.sin(s)*13.8,6.3,Math.cos(s)*13.8,0,.55,0)}}
