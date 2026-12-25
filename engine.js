// Küçük three.js motoru / small three.js engine. Style = ayar (settings) + default(E) that returns frame(t).
import * as T from'three';
import{RoomEnvironment}from'three/addons/environments/RoomEnvironment.js';
import{EffectComposer}from'three/addons/postprocessing/EffectComposer.js';
import{RenderPass}from'three/addons/postprocessing/RenderPass.js';
import{UnrealBloomPass}from'three/addons/postprocessing/UnrealBloomPass.js';
import{GTAOPass}from'three/addons/postprocessing/GTAOPass.js';
import{OutputPass}from'three/addons/postprocessing/OutputPass.js';
export{RoundedBoxGeometry as RB}from'three/addons/geometries/RoundedBoxGeometry.js';
export{T};
// yumuşak gölge / soft shadows: 24-tap Vogel disk, radius = light.shadow.radius
{const k=T.ShaderChunk.shadowmap_pars_fragment,a=k.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=k.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');if(a<0||b<0)throw Error('shadow chunk not found');T.ShaderChunk.shadowmap_pars_fragment=k.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize;float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;shadow=0.;for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.)*max(shadowRadius,1.);float th=float(i)*2.39996323+ig;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(th),sin(th))*r*tx,shadowCoord.z);}shadow/=24.;
 `+k.slice(b)}
const q=new URLSearchParams(location.search);
export const W=+q.get('w')||720,H=+q.get('h')||1280,PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lerp=(a,b,u)=>a+(b-a)*u;
export const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
export const fbm=(x,y,n=5)=>{let a=.5,s=0;for(let k=0;k<n;k++){s+=a*noise(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s};
export const M=(color,roughness=.8,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
export const PM=(color,roughness=.4,o={})=>new T.MeshPhysicalMaterial({color,roughness,...o});
export const add=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.rotation.set(rx,ry,rz);a.castShadow=a.receiveShadow=true;p.add(a);return a};
export const lat=(p,P,m,y=0,n=96)=>add(p,new T.LatheGeometry(P.map(a=>new T.Vector2(...a)),n),m,0,y);
// willReadFrequently: software canvas; the GPU one breaks radial gradients on Mesa
export const cv=(w,h,f,renk=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d',{willReadFrequently:true}),w,h);const t=new T.CanvasTexture(c);if(renk)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const gok=(...L)=>cv(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);L.forEach(([u,r])=>g.addColorStop(u,r));c.fillStyle=g;c.fillRect(0,0,w,h)});
// ahşap dokusu / procedural wood
export const ahsap=(a,b,s=1)=>{const A=new T.Color(a),B=new T.Color(b);return cv(256,1024,(c,w,h)=>{const d=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/w*6+s*9,v=y/h*3,n=fbm(u*1.6,v*.7,4),k=cl(.5+.5*Math.sin((u+n*3)*7))*.55+.45*noise(u*30,v*5),i=(y*w+x)*4,C=A.clone().lerp(B,k).convertLinearToSRGB();d.data[i]=C.r*255;d.data[i+1]=C.g*255;d.data[i+2]=C.b*255;d.data[i+3]=255}c.putImageData(d,0,0)})};
// cam / thin glass: see-through in the middle, bright at the rim. t: base opacity, k: rim strength
export const cam=(c=0xffffff,t=.03,k=.55,o={})=>{const m=PM(c,.04,{transparent:true,depthWrite:false,...o});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5);outgoingLight=outgoingLight-totalDiffuse+diffuse*fr*.45;diffuseColor.a=clamp(${t.toFixed(3)}+${k.toFixed(3)}*fr+.6*smoothstep(.8,1.8,max(outgoingLight.r,outgoingLight.b)),0.,.95);\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'cam'+t+'_'+k;return m};
export const gunes=(sc,c,g,x,y,z,r=8,yum=5)=>{const l=new T.DirectionalLight(c,g);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:200});l.shadow.bias=-.0005;l.shadow.normalBias=.03;l.shadow.radius=yum;sc.add(l,l.target);return l};
export const bak=(cam,x,y,z,hx=0,hy=0,hz=0)=>{cam.position.set(x,y,z);cam.lookAt(hx,hy,hz);cam.updateMatrixWorld()};
// karanlık stüdyo ışığı / dark studio with softboxes: 'studyo' has a warm back panel, 'koyu' a dim cool one for black liquids
const studyo=arka=>{const s=new T.Scene();s.background=new T.Color(0x0c0b0b);const p=(c,g,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(g),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};p(0xfff2e0,9,-6,7,2,6,3);p(0xffffff,6,6,5,-4,2,7);p(0xbfd4ff,2.2,5,2,7,5,5);p(0xffb27a,2.5,-7,0,-5,3,6);p(0x6b5a4c,1,0,-6,0,14,14);p(arka?0xffd9b8:0x8fd4ea,arka?.85:.2,0,6,-9,14,5);return s};
export function ac({fov=32,bloom=.12,esik=1,env=.7,poz=1,ao=.7,ton='Neutral',isik}={}){
  const ren=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});ren.setSize(W,H);ren.toneMapping=T[ton+'ToneMapping'];ren.toneMappingExposure=poz;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(fov,W/H,.1,500);
  if(env){sc.environment=new T.PMREMGenerator(ren).fromScene(isik?studyo(isik=='studyo'):new RoomEnvironment(),isik?.02:.04).texture;sc.environmentIntensity=env}
  const comp=new EffectComposer(ren,new T.WebGLRenderTarget(W,H,{samples:4,type:T.HalfFloatType}));comp.addPass(new RenderPass(sc,cam));
  // temas gölgesi / ambient occlusion, half size; transparent objects are left out
  if(ao){const a=new GTAOPass(sc,cam,W,H);a.blendIntensity=ao;a.updateGtaoMaterial({radius:.5,thickness:1,distanceExponent:1,scale:1,samples:12,screenSpaceRadius:false});const gz=a._visibilityCache,geri=a.restoreVisibility.bind(a);let bg;a.restoreVisibility=()=>{geri();sc.background=bg};a.overrideVisibility=()=>{bg=sc.background;sc.background=null;sc.traverse(o=>{gz.set(o,o.visible);if(o.isPoints||o.isLine||o.isSprite||o.material?.transparent||o.material?.transmission)o.visible=false})};comp.addPass(a);a.setSize(W>>1,H>>1)}
  if(bloom)comp.addPass(new UnrealBloomPass(new T.Vector2(W/2,H/2),bloom,.6,esik));
  comp.addPass(new OutputPass());return{ren,sc,cam,comp}}
// tuval / full-screen 720x1280 drawing canvas for 2D styles: draw on c, then call yeni(). Use with ayar {ao:0,ton:'No',env:0}
export const tuval=(sc,cam)=>{const m=cv(720,1280,()=>{}),h=20*Math.tan(cam.fov*PI/360),p=add(sc,new T.PlaneGeometry(h*.5625,h),new T.MeshBasicMaterial({map:m}));p.castShadow=false;bak(cam,0,0,10);return{c:m.image.getContext('2d'),p,yeni:()=>{m.needsUpdate=true}}};
