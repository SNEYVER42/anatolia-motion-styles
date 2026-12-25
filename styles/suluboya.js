// Suluboya: gelincikler ıslak kâğıda yayılarak açar / poppies bloom as wet watercolour spreads into the paper
import{T,add,bak}from'../engine.js';
export const ayar={fov:30,env:0,ao:0,bloom:0,ton:'No'};
export default({sc,cam})=>{
 const h=20*Math.tan(Math.PI/12),U={uT:{value:0}};bak(cam,0,0,10);add(sc,new T.PlaneGeometry(h*.5625,h),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 p;void main(){p=(uv-.5)*vec2(1.125,2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec2 p;uniform float uT;
 float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
 float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 q){float a=0.,k=.5;for(int i=0;i<5;i++){a+=k*ns(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.7;k*=.5;}return a;}
 // boya katı: d<0 içerisi; g yayılma 0..1; kenarda birikme, içte granül
 float AM=1.;vec3 boya(vec3 c,float d,vec3 r,float g,float s,float yum){if(g<=0.)return c;float n=(fb(p*7.+s)-.5)*AM,n2=fb(p*26.+s*2.)-.5;d+=n*.06+n2*.018*AM+(1.-g)*.32*AM*(.55+fb(p*4.+s*3.));float w=mix(.004,.09,yum),a=smoothstep(w,-w,d)*smoothstep(0.,.12,g),e=exp(-abs(d+.006)*mix(120.,22.,yum))*(1.-yum*.8);float yg=.5+.65*fb(p*5.+s*1.7)+.22*(ns(p*170.)-.5)+.75*e;yg*=mix(1.35,1.,g);return c*mix(vec3(1.),pow(r,vec3(clamp(yg,.0,2.2))),a);}
 float dl(vec2 a,vec2 b,vec2 c,float w){float m=9.;vec2 q=a;for(int i=1;i<=14;i++){float u=float(i)/14.;vec2 n=mix(mix(a,b,u),mix(b,c,u),u),e=n-q,f=p-q;float k=clamp(dot(f,e)/dot(e,e),0.,1.);m=min(m,length(f-e*k)-w*(1.3-.6*u));q=n;}return m;}
 float byu(vec2 a,vec2 c,float g){return p.y-mix(a.y-.05,c.y+.05,g);}
 vec3 gel(vec3 c,vec2 o,float R,float a0,float g,float s){vec2 q=p-o;q.y*=1.22;c=mix(c,vec3(.975,.945,.89),.86*smoothstep(.05,-.05,length(q)-R*.86*smoothstep(.1,1.,g)+.05*(fb(p*9.+s)-.5)));for(int i=0;i<4;i++){float a=a0+float(i)*1.5708+.35*sin(float(i)*2.3+s);vec2 m=vec2(cos(a),sin(a))*R*.46;vec2 e=q-m;float k=length(e*mat2(cos(a),-sin(a),sin(a),cos(a))*vec2(1.12,.86))-R*.6*(1.+.1*sin(atan(e.y,e.x)*5.+s)*smoothstep(0.,R*.5,length(e)));c=boya(c,k,i%2==0?vec3(.97,.36,.24):vec3(.98,.46,.24),clamp(g*1.35-float(i)*.11,0.,1.),s+float(i)*5.,0.);}
  float gm=clamp(g*2.8-1.8,0.,1.);c=boya(c,length(q)-R*.27,vec3(.16,.1,.2),gm,s+31.,.12);if(gm>0.)for(int i=0;i<14;i++){float a=float(i)*.449+s;vec2 m=vec2(cos(a),sin(a))*R*(.36+.07*sin(float(i)*3.));c*=mix(vec3(1.),vec3(.12,.08,.16),smoothstep(.0085,.005,length(q-m))*gm);}return c;}
 void main(){float t=uT;float kg=ns(p*150.)*.5+ns(p*62.)*.5,k2=fb(p*30.);vec3 c=vec3(.975,.955,.91)*(1.-.075*(kg-.5)-.05*(k2-.5));
  // gök ve tepeler: ıslak zemin
  c=boya(c,abs(p.y-.62)-.42-.1*sin(p.x*4.),vec3(.62,.8,.93),smoothstep(-.9,1.3,t),1.,1.);c=mix(c,vec3(.98,.95,.88),.8*smoothstep(.07,-.05,length(p-vec2(.2,.52))-.12)*smoothstep(-.4,1.,t));c=boya(c,length((p-vec2(.2,.52))*vec2(1.,1.))-.12,vec3(1.,.8,.42),smoothstep(-.4,1.,t),4.,.55);
  c=boya(c,p.y-.2-.09*sin(p.x*5.+1.)-.03*sin(p.x*13.),vec3(.66,.78,.86),smoothstep(-.6,1.4,t),7.,.25);c=boya(c,max(p.y-.02-.07*sin(p.x*6.5+3.),-p.y-.62),vec3(.64,.8,.52),smoothstep(-.2,1.6,t),11.,.3);c=boya(c,max(p.y+.42-.05*sin(p.x*7.+1.),-p.y-1.2),vec3(.55,.74,.4),smoothstep(.1,1.9,t),15.,.45);
  AM=.14;float ru=.018*sin(t*1.6);
  // saplar ve yapraklar
  vec2 A[5],B[5],C[5];A[0]=vec2(.02,-.95);C[0]=vec2(.03+ru,.28);A[1]=vec2(-.16,-.95);C[1]=vec2(-.31+ru*.8,.0);A[2]=vec2(.2,-.95);C[2]=vec2(.33+ru*.8,-.08);A[3]=vec2(-.05,-.95);C[3]=vec2(-.13+ru*.5,-.38);A[4]=vec2(.14,-.95);C[4]=vec2(.13+ru*1.2,.6);
  for(int i=0;i<5;i++){float f=float(i),g=clamp((t-.55-f*.16)/1.1,0.,1.);B[i]=vec2(mix(A[i].x,C[i].x,.2)+.05*sin(f*2.),mix(A[i].y,C[i].y,.6));float d=max(dl(A[i],B[i],C[i],.0085),byu(A[i],C[i],g)-.02);c=boya(c,d,vec3(.5,.7,.36),step(.001,g),20.+f*3.,.02);}
  for(int i=0;i<9;i++){float f=float(i),g=smoothstep(1.+f*.09,2.1+f*.09,t);vec2 o=vec2(-.42+f*.105,-.98),e=o+vec2(.09*sin(f*2.4+1.)+ru*.4,.34+.2*fract(f*.37));vec2 m=mix(o,e,.5)+vec2(.05*sin(f*3.),0.);float w=.028*sin(3.14*clamp((p.y-o.y)/(e.y-o.y),0.,1.));c=boya(c,max(dl(o,m,e,.001)-w,p.y-e.y),mod(f,2.)<.5?vec3(.5,.72,.42):vec3(.6,.78,.36),g,50.+f*4.,.03);}
  AM=1.;c=gel(c,C[0],.235,.3,smoothstep(1.35,3.3,t),2.);c=gel(c,C[1],.19,.9,smoothstep(1.7,3.7,t),9.);c=gel(c,C[2],.18,.1,smoothstep(2.,3.95,t),17.);c=gel(c,C[3],.145,.6,smoothstep(2.35,4.2,t),26.);
  // tomurcuk
  AM=.2;{vec2 q=p-C[4];float g=smoothstep(1.9,3.2,t);c=boya(c,length(q*vec2(1.5,1.))-.062,vec3(.56,.72,.4),g,61.,.03);c=boya(c,length((q-vec2(.0,.045))*vec2(1.9,1.))-.036,vec3(.93,.25,.15),smoothstep(2.4,3.5,t),66.,.03);}
  // fırça sıçramaları
  for(int i=0;i<16;i++){float f=float(i),b=.6+f*.24;vec2 o=vec2(h1(vec2(f,1.))-.5,h1(vec2(f,2.))*1.7-.8)*vec2(1.05,1.);float r=.006+.016*pow(h1(vec2(f,3.)),2.);float g=smoothstep(b,b+.25,t);if(g>0.)c*=mix(vec3(1.),mod(f,3.)<1.?vec3(.95,.45,.35):mod(f,3.)<2.?vec3(.55,.76,.5):vec3(.62,.8,.92),smoothstep(r*g,r*g-.004,length(p-o))*(.55+.4*smoothstep(r*.6,r,length(p-o))));}
  float k=min(.5625-abs(p.x),1.-abs(p.y))+.03*(fb(p*9.)-.5);c=mix(vec3(.975,.955,.91)*(1.-.075*(kg-.5)),c,smoothstep(.028,.036,k));gl_FragColor=vec4(pow(max(c,0.),vec3(2.2)),1.);}`})).castShadow=false;
 return t=>{U.uT.value=t}}
