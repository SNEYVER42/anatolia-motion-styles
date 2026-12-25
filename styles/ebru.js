// Ebru: tekneye boya damlar, biz ile taranır, lale çıkar / paper marbling solved exactly in the shader (inverse drop + tine maps)
import{T,M,PM,RB,add,ahsap,gunes,ss,cl,lerp,rng,bak,PI}from'../engine.js';
export const ayar={fov:30,env:.32,ao:.6};
const RK=[[.02,.10,.32],[.93,.88,.76],[.02,.42,.47],[.80,.13,.08],[.95,.62,.10]];
export default({sc,cam})=>{
 sc.background=new T.Color(0x3a2a20);const g=gunes(sc,0xfff0da,2.9,-4,9,3,7,7),r=rng(77),N=46,D=[];
 for(let i=0;i<N;i++){const a=i*2.39996,q=Math.sqrt((i+.5)/N);D.push([Math.cos(a)*q*1.75+(r()-.5)*.3,Math.sin(a)*q*2.9+(r()-.5)*.3,.34+.24*r(),i%5,-.3+i*.043])}
 // son çiçek damlaları / flower drops after combing
 const L=[[0,-.35,.62,3,3.0],[0,-.35,.36,4,3.18],[0,-.35,.17,0,3.34]];
 const U={uD:{value:D.map(d=>new T.Vector4(d[0],d[1],0,0))},uL:{value:L.map(d=>new T.Vector4(d[0],d[1],0,0))},uC:{value:RK.map(c=>new T.Color().setRGB(...c,T.SRGBColorSpace))},uT:{value:new T.Vector4()},uF:{value:0},uZ:{value:0}};
 const m=PM(0xffffff,.16,{clearcoat:.6,clearcoatRoughness:.04,envMap:sc.environment,envMapIntensity:.06});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position.xy;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec2 vP;uniform vec4 uD[${N}];uniform vec4 uL[3];uniform vec3 uC[5];uniform vec4 uT;uniform float uF,uZ;
 float sr(float x,float w){return exp(-x*x/(w*w));}
 vec3 ebru(vec2 p){
  // biz: önce yukarı, sonra aşağı çekme ile lale
  if(uF>0.){float y=smoothstep(.75,-.25,p.y+.35)*smoothstep(-1.9,-.5,p.y+.35);p.y-=uF*.4*sr(p.x,.10)*smoothstep(-.5,.1,p.y+.35)*smoothstep(1.5,.6,p.y+.35);p.y+=uF*1.05*sr(p.x,.07)*smoothstep(-2.3,-1.2,p.y+.35)*smoothstep(.1,-.5,p.y+.35);
   for(int k=-1;k<2;k+=2){float x=p.x-float(k)*.34;p.y-=uF*.62*sr(x,.13)*smoothstep(-.6,.2,p.y+.35)*smoothstep(1.7,.6,p.y+.35);}}
  for(int i=2;i>=0;i--){vec2 q=p-uL[i].xy;float d=dot(q,q),r=uL[i].z*uL[i].z;if(r>0.){if(d<r)return uC[int(uL[i].w)];p=uL[i].xy+q*sqrt(1.-r/d);}}
  p.x+=uT.z*.17*sin(p.y*5.2);
  {float k=p.x/.42,f=(fract(k)-.5)*.42,s=mod(floor(k),2.)<.5?1.:-1.;p.y-=uT.y*s*.75*sr(f,.12);}
  {float k=p.y/.62,f=(fract(k)-.5)*.62,s=mod(floor(k),2.)<.5?1.:-1.;p.x-=uT.x*s*.62*sr(f,.17);}
  for(int i=${N-1};i>=0;i--){vec2 q=p-uD[i].xy;float d=dot(q,q),r=uD[i].z*uD[i].z;if(r>0.){if(d<r)return uC[int(uD[i].w)];p=uD[i].xy+q*sqrt(1.-r/d);}}
  return vec3(.72,.62,.44);}`).replace('#include <color_fragment>',`vec2 h=fwidth(vP)*.25;diffuseColor.rgb=(ebru(vP+h)+ebru(vP-h)+ebru(vP+h*vec2(1.,-1.))+ebru(vP-h*vec2(1.,-1.)))*.25;`)
 .replace('#include <clearcoat_normal_fragment_begin>',`vec3 clearcoatNormal=normalize(nonPerturbedNormal+vec3(.012*cos(vP.x*5.+uZ*2.+vP.y*2.),.012*cos(vP.y*4.+uZ*1.7),0.));`)};
 add(sc,new T.PlaneGeometry(4,6.6),m,0,0,0,-PI/2).castShadow=false;
 const w=M(0xffffff,.55,0,{map:ahsap(0x5d3218,0x9a5f34)}),w2=M(0xffffff,.7,0,{map:ahsap(0x2c1a10,0x4b2f1d,2)});
 for(const k of[-1,1]){add(sc,new RB(.26,.5,7.1,4,.05),w,k*2.12,0,0);const q=add(sc,new RB(.26,.5,4.5,4,.05),w,0,0,k*3.42);q.rotation.y=PI/2}
 add(sc,new T.PlaneGeometry(20,20),w2,0,-.26,0,-PI/2);
 const biz=new T.Group();sc.add(biz);add(biz,new T.CylinderGeometry(.022,.004,1.1,16),M(0xd8dde2,.2,1),0,.5,0);add(biz,new T.CylinderGeometry(.075,.05,1.5,24),w,0,1.7,0);
 return t=>{const a=t;D.forEach((d,i)=>{const u=cl((a-d[4])/.45);U.uD.value[i].set(d[0],-d[1],d[2]*(1-Math.pow(1-u,3)),d[3])});L.forEach((d,i)=>{const u=cl((a-d[4])/.4);U.uL.value[i].set(d[0],d[1],d[2]*(1-Math.pow(1-u,3)),d[3])});
 const x=ss(1.75,2.3,a),y=ss(2.25,2.8,a);U.uT.value.set(x,y,ss(2.6,3.05,a),0);const f=ss(3.75,4.35,a);U.uF.value=f;U.uZ.value=t;
 const el=[[1.55,-3.2,-3.2,1.6],[1.8,-1.9,-2.8,.12],[2.25,1.9,2.8,.12],[2.5,1.9,-2.8,.12],[2.85,-1.6,2.8,.12],[3.2,-2.6,2.2,1.8],[3.6,0,1.35,.9],[3.75,0,.95,.0],[4.35,0,-.35,.0],[4.7,1.6,-1.6,1.8],[5,3,-3,2.6]];let i=0;while(i<el.length-2&&el[i+1][0]<=a)i++;const p=el[i],q=el[i+1],u=ss(p[0],q[0],a);biz.visible=a>1.55;biz.position.set(lerp(p[1],q[1],u),lerp(p[3],q[3],u),lerp(p[2],q[2],u));biz.rotation.set(.25,0,-.3);
 const s=ss(0,5,t);bak(cam,lerp(.35,-.15,s),lerp(13.6,11.6,s),lerp(4.4,2.6,s),0,0,.05)}}
