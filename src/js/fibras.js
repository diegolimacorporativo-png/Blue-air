// Animação de fibras de ar (WebGL2) e a história conduzida pela rolagem.
// As trilhas de tempo da história estão no objeto K, logo no começo.
{
// ================== MOTOR DE FIBRAS ==================
const RED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PI=Math.PI;
function track(xs,ys){const n=xs.length,d=[],m=new Array(n).fill(0);
 for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/(xs[i+1]-xs[i]));
 for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
 for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=0;m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],h=a*a+b*b;if(h>9){const t=3/Math.sqrt(h);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
 return x=>{if(x<=xs[0])return ys[0];if(x>=xs[n-1])return ys[n-1];let i=0;while(x>xs[i+1])i++;const h=xs[i+1]-xs[i],t=(x-xs[i])/h,t2=t*t,t3=t2*t;
  return(2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h*m[i+1]}}
const T=(...a)=>track(a.filter((_,i)=>i%2==0),a.filter((_,i)=>i%2==1));
const lin=(xs,ys)=>x=>{if(x<=xs[0])return ys[0];for(let i=0;i<xs.length-1;i++)if(x<=xs[i+1])return ys[i]+(ys[i+1]-ys[i])*(x-xs[i])/(xs[i+1]-xs[i]);return ys[ys.length-1]};
const sToTau=lin([0,2.5,3.0,10.5,11.1,18.0],[3.2,5.7,7.0,14.5,15.7,22.6]);

// trilhas (τ)
const K={
 dolly:T(3.2,0,3.6,.5,4.0,2.4,4.4,3.2,5.4,3.5,7.0,3.5,9.0,0),
 yaw:T(3.2,0,4.6,.18,7.0,.18,9.0,0),
 heroDrop:T(3.2,0,4.6,.25),
 heroAmp:T(3.2,.06,4.6,.23,7.0,.23,8.4,.05),
 heroCurl:T(3.2,0,4.6,.35,7.0,.35,8.4,.1),
 heroSpread:T(7.0,1,8.4,.38),heroDens:T(7.0,1,8.4,.3),
 heroAlpha:T(7.0,1,8.4,.75,9.2,.75,11.6,0),heroShift:T(9.2,0,11.6,.35),
 wallX:T(3.2,.47,3.6,.48,4.6,.53,7.0,.55),
 heroBeads:T(3.2,.55,3.4,1,7.2,1,8.2,0),
 heroText:T(3.6,0,3.95,1),
 stem:T(4.15,0,4.6,1),stemA:T(4.15,0,4.25,1,9.0,1,10.0,0),
 bX:T(4.6,.605,7.0,.605,9.8,1.08),bY:T(7.0,.5,9.8,.18),
 bRev:T(4.6,0,4.7,.2,4.85,.38,5.0,.52,5.2,.68,5.5,.86,5.9,1),
 bSpread:T(4.6,1.0,7.0,1.1,8.2,1.8,9.8,2.2),
 bDroop:T(4.6,2.2,7.0,2.0,7.6,.9,8.2,.2,9.2,.1),
 bWidth:T(7.0,2.8,8.2,1.9),bFocus:T(4.6,2.8,7.0,2.8,8.0,0),
 bAlpha:T(4.6,0,4.65,1,10.4,1,11.6,0),
 w2X:T(8.5,.38,9.1,.49,9.25,.52,9.8,.58,10.5,.62,11.5,.7),w2Dim:T(8.5,1,9.05,.15),w2Beads:T(8.55,0,9.0,1,10.4,1,11.2,0),
 secB:T(4.8,0,5.15,1,7.0,1,7.9,0),secBy:T(7.0,0,7.9,1),
 aX:T(9.0,.52,9.25,.58,9.8,.62,10.5,.66,12,.5),aRev:T(9.0,0,9.3,.2,9.6,.45,10.0,.8,10.4,1),
 roll:T(9,0,12,-.35,12.4,-.52,12.8,-.7,13.1,-1.15,13.4,-1.8,13.7,-2.62,14,-3.1,14.5,-PI),
 R1:T(12,.4,13.4,.62),hg:T(13.4,0,14.0,1),aFocus:T(13.2,0,13.35,9,13.6,9,14.0,0),aWidth:T(12,1.9,14,3.6),
 twist:T(13.4,.6,14.5,2.75),ring:T(13.4,.85,14.5,1.1,15.7,1.1,16.4,.03),
 tube:T(16.0,0,16.7,1),tubeR:T(16,.045,18,.05),tubeS:T(16.0,.7,16.4,.82,16.8,.98,17.2,1.08,17.6,1.22,18.0,1.5,18.4,1.9),
 tubeZ:T(16,0,16.4,.6,16.8,.9,17.2,1.4,17.8,3.0,18.4,4.4),tubeX:T(16,0,18.4,.7),tubeTilt:T(16,0,18.4,.9),
 aAlpha:T(9.0,0,9.05,1,18.2,1,18.6,0),
 secC:T(14.0,0,14.4,1,15.75,1,16.45,0),secCy:T(15.75,0,16.45,1),
 rin:T(18.6,.03,18.8,.04,19.2,.09,19.6,.16,20.2,.32),rout:T(18.6,.05,18.8,.09,19.2,.19,19.6,.45,20.2,.95),
 iTilt:T(18.55,.8,20.2,.5),iY:T(18.55,.5,20.2,.1),iA:T(18.55,0,18.75,1),
 panel:T(19.3,0,20.2,.45,21.4,.85,22.6,1),panelA:T(19.3,0,19.8,1)
};
// intro (segundos)
const I={len:T(.2,0,.4,.26,.6,.43,1.0,.72,1.5,.9,2.1,1),dens:T(.3,.3,2.0,1),dim:T(1.9,1,3.0,.3),beads:T(1.9,0,3.0,1),bokeh:T(.9,0,1.8,1)};

// ---- texto: scramble ----
const GL_CH='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
function prepScr(el){const lines=el.querySelectorAll('.ln');const L=lines.length?[...lines]:[el];return L.map((n,li)=>({n,txt:n.textContent,delay:li*.27}))}
const scr=new Map();document.querySelectorAll('[data-scr]').forEach(el=>scr.set(el,{lines:prepScr(el),t0:-1,done:false}));
function startScr(el,now){const s=scr.get(el);if(s.t0<0){s.t0=now;s.done=false}}
function resetScr(el){const s=scr.get(el);s.t0=-1;s.done=false;s.lines.forEach(l=>l.n.textContent=l.txt)}
function tickScr(now){scr.forEach(s=>{if(s.t0<0||s.done)return;let all=true;
 s.lines.forEach(l=>{const el=(now-s.t0)/1000-l.delay;const k=RED?1e9:Math.floor(el/.028);if(k<l.txt.length)all=false;
  let h='';for(let i=0;i<l.txt.length;i++){const c=l.txt[i];if(i<k||c===' ')h+=esc(c);else if(el<0)h+='<span class="sc" style="opacity:0">'+esc(c)+'</span>';else h+='<span class="sc">'+GL_CH[(Math.random()*GL_CH.length)|0]+'</span>'}
  l.n.innerHTML=h});
 if(all){s.done=true;s.lines.forEach(l=>l.n.textContent=l.txt)}})}
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

// ---- DOM ----
const story=document.getElementById('story'),canvas=document.getElementById('gl');
const hero=document.getElementById('hero'),secB=document.getElementById('secB'),secC=document.getElementById('secC'),panel=document.getElementById('produtos-painel');
const heroP=document.getElementById('heroP'),heroCta=document.getElementById('heroCta'),heroDemo=document.getElementById('heroDemo'),navEls=[...document.querySelectorAll('nav > *')];
let Kpx=.22*innerHeight;
function layout(){Kpx=.22*innerHeight;story.style.height=(18*Kpx+innerHeight)+'px'}
layout();addEventListener('resize',layout);

// ---- WebGL2 ----
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,premultipliedAlpha:false});
const portrait=()=>innerWidth<=820||innerWidth<innerHeight;
let sSm=0,last=performance.now(),tStart=performance.now();
const secBH=secB.querySelector('h2'),secBE=secB.querySelector('.eb'),secCH=secC.querySelector('h2'),secCE=secC.querySelector('.eb'),heroH=hero.querySelector('h1'),heroE=hero.querySelector('.eb');
let bOn=false,cOn=false;

function domFrame(tau,ts,now){
 // intro
 const a=(x0,x1)=>Math.min(1,Math.max(0,(ts-x0)/(x1-x0)));
 navEls.forEach(n=>n.style.opacity=RED?1:a(.067,.13));
 if(ts>.13||RED){startScr(heroE,now);startScr(heroH,now)}
 const wipe=RED?1:1-Math.pow(1-a(.83,1.13),3);heroCta.style.clipPath=`inset(0 ${100-wipe*100}% 0 0 round 999px)`;
 heroP.style.opacity=RED?1:a(.97,1.3);heroDemo.style.opacity=RED?1:a(1.17,1.3);
 const ht=K.heroText(tau);hero.style.opacity=1-ht;hero.style.translate=`0 ${-ht*75}vh`;hero.style.visibility=ht>=1?'hidden':'visible';
 const b=K.secB(tau);if(tau>=4.8&&!bOn){bOn=true;startScr(secBE,now);startScr(secBH,now)}if(tau<4.7&&bOn){bOn=false;resetScr(secBE);resetScr(secBH)}
 secB.style.opacity=b;secB.style.translate=`0 ${-K.secBy(tau)*30}vh`;secB.style.visibility=b<=0?'hidden':'visible';
 const c=K.secC(tau);if(tau>=14&&!cOn){cOn=true;startScr(secCE,now);startScr(secCH,now)}if(tau<13.9&&cOn){cOn=false;resetScr(secCE);resetScr(secCH)}
 secC.style.opacity=c;secC.style.translate=`0 ${-K.secCy(tau)*30}vh`;secC.style.visibility=c<=0?'hidden':'visible';
 const p=K.panel(tau),pa=K.panelA(tau);panel.style.opacity=pa;panel.style.transform=`perspective(${1400*Math.min(innerWidth/1440,innerHeight/900)}px) translateY(${(1-p)*62}vh) rotateX(${48*(1-p)}deg)`;panel.style.visibility=pa<=0?'hidden':'visible';panel.style.pointerEvents=p>.9?'auto':'none';
}

if(!gl){
 // sem WebGL2: só texto
 (function f(now){const y=Math.max(0,-story.getBoundingClientRect().top);const tau=sToTau(y/Kpx);domFrame(tau,99,now);tickScr(now);requestAnimationFrame(f)})(performance.now());
}else{
const ext=gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
const FMT=ext?gl.RGBA16F:gl.RGBA8,TYPE=ext?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;
const lin3=h=>{const v=parseInt(h.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255].map(c=>c*c)};
const C_HI=lin3('#e8f6ff'),C_MAIN=lin3('#5cc6f2'),C_DEEP=lin3('#1d6fc0'),C_STAGE=lin3('#061a3a');

const HEAD=`#version 300 es
precision highp float;
uniform mat4 uVP;uniform vec2 uRes;uniform float uDpr,uTime;
in vec4 aA;in vec4 aB;
vec3 rotZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
vec3 rotX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
`;
const FAN=`
uniform vec3 uO;uniform float uLen,uSpread,uDroop,uAmp,uCurl,uReveal,uDens;
float th0(){float a=aA.x;float sg=a<.5?-1.:1.;float u=pow(abs(2.*a-1.),.6);float lay=floor(u*7.+.5)/7.;u=mix(u,lay,step(aB.w,.55));return sg*u*uSpread*.5;}
vec2 fanStep(float sf,float t0){float s0=.16+.22*aB.x;float q=sf/s0;
 float bend=mix(1.-exp(-q),1.-exp(-q*q),aB.x);
 float th=3.14159+t0*bend+uCurl*aA.w*sf*t0*.55;
 float fr=1.6+2.*aB.y;th+=uAmp*(.5+aB.z)*sin(sf*uLen*fr+aA.z*6.283-uTime*(.5+.8*aB.y)*1.4)*smoothstep(0.,.35,sf);
 th=min(mix(th,4.712,clamp(uDroop*sf*sf*.55,0.,1.)),4.712);
 return vec2(cos(th),sin(th));}
vec3 fanP(float t){float t0=th0();vec2 p=vec2(0);float n=t*20.;
 for(int k=0;k<20;k++){float fk=float(k);if(fk>=n)break;float st=min(1.,n-fk);p+=fanStep((fk+.5*st)/20.,t0)*st*uLen/20.;}
 float az=(aB.y-.5)*1.4;vec3 q=vec3(uO.x+p.x,uO.y+p.y,uO.z-p.x*sin(az)*.35);
 if(aA.y>.965)q.z+=3.6*t;return q;}
`;
const RIB_V=`
uniform float uWidth,uAlpha,uFocus,uDof,uRevealT;
out float vX,vT,vA;
void main(){int seg=gl_VertexID/2;float side=float(gl_VertexID%2)*2.-1.;float t=float(seg)/96.;
 float tt=min(t,uRevealT);
 vec3 p=C(tt),p0=C(max(tt-.012,0.)),p1=C(min(tt+.012,1.));
 vec4 c=uVP*vec4(p,1.),c0=uVP*vec4(p0,1.),c1=uVP*vec4(p1,1.);
 vec2 s0=c0.xy/c0.w*uRes,s1=c1.xy/c1.w*uRes;vec2 d=s1-s0;d=length(d)<1e-4?vec2(1,0):normalize(d);vec2 n=vec2(-d.y,d.x);
 float w=max(c.w,.05);float base=uWidth*uDpr*(6./w)*(.55+.9*aA.y);float bl=abs(w-uFocus)*uDof*uDpr;float px=max(base+bl,1.1*uDpr);
 c.xy+=n*side*px/uRes*c.w;gl_Position=c;
 vX=side;vT=t;
 float tip=1.-smoothstep(uRevealT-.06,uRevealT,t);if(uRevealT<=.001)tip=0.;
 vA=uAlpha*bright()*tip*(base/px)*extraA(p,t);}
`;
const RIB_F=`#version 300 es
precision highp float;in float vX,vT,vA;uniform vec3 uHi,uMain,uDeep;out vec4 o;
void main(){float x=vX;float body=exp(-x*x*2.4),core=exp(-x*x*14.);
 vec3 col=mix(uMain,uDeep,smoothstep(.3,1.,vT));col=mix(uHi,col,smoothstep(0.,.22,vT));
 vec3 c=col*body*.55+uHi*core*.55;o=vec4(c*vA,1.);}`;

const FAN_V=HEAD+FAN+`
uniform float uWallX,uWallDim,uHW;
vec3 C(float t){return fanP(t);}
float bright(){return (.45+.9*aA.z)*step(aB.y*.999,uDens);}
float extraA(vec3 p,float t){float wx=uWallX+(aB.w-.5)*.035*uHW;return mix(uWallDim,1.,smoothstep(wx-.03,wx+.03,p.x));}
`+RIB_V;

const BEAM_V=HEAD+`
uniform vec3 uAnc;uniform float uHL,uR0,uR1,uR2,uRoll,uHG,uTwist,uRing,uHGL,uTube,uTubeR,uTubeS,uTubeTilt,uScale;uniform vec3 uHGC,uTubeOff;uniform vec3 uPath[16];
vec3 horn(float t){float ph=aA.x*6.2832;float r=t<.5?mix(uR0,uR1,smoothstep(0.,.5,t)):mix(uR1,uR2,smoothstep(.5,1.,t));r*=sqrt(.12+.88*aB.x)*uScale;
 float w=sin(t*9.+aA.z*6.28-uTime*1.6)*.035*t*uScale;vec3 p=vec3(-t*uHL,r*cos(ph)+w,r*sin(ph));
 p=rotZ(p+vec3(uHL*.5,0,0),uRoll)-vec3(uHL*.5,0,0);return uAnc+p;}
vec3 hgP(float t){float ph=floor(aA.x*72.)/72.*6.2832;float R=uRing*uScale;
 vec3 a=vec3(R*cos(ph),-uHGL,R*sin(ph)),b=vec3(R*cos(ph+uTwist),uHGL,R*sin(ph+uTwist));return uHGC+mix(a,b,t);}
vec3 cr(vec3 a,vec3 b,vec3 c,vec3 d,float t){return .5*((2.*b)+(-a+c)*t+(2.*a-5.*b+4.*c-d)*t*t+(-a+3.*b-3.*c+d)*t*t*t);}
vec3 path(float t){float f=clamp(t,0.,1.)*12.999;int i=int(floor(f));float u=f-float(i);return cr(uPath[i],uPath[i+1],uPath[i+2],uPath[i+3],u);}
vec3 tubeP(float t){vec3 P=path(t);vec3 Tn=normalize(path(t+.01)-path(t-.01)+vec3(1e-5));vec3 N=normalize(cross(Tn,vec3(0,0,1))+vec3(0,1e-5,0));vec3 B=cross(Tn,N);
 float ph=aA.x*6.2832;vec3 p=P+(N*cos(ph)+B*sin(ph))*uTubeR*sqrt(aB.x);p*=uTubeS;p=rotX(p,uTubeTilt);return p+uTubeOff;}
vec3 C(float t){vec3 p=horn(t);if(uHG>0.)p=mix(p,hgP(t),uHG);if(uTube>0.)p=mix(p,tubeP(t),uTube);return p;}
float bright(){float rim=pow(abs(cos(aA.x*6.2832)),2.);return (.5+.8*aA.z)*mix(1.,mix(1.5,.12,rim),uTube);}
float extraA(vec3 p,float t){return 1.;}
`+RIB_V;

const IRIS_V=HEAD+`
uniform float uRin,uRout,uTilt;uniform vec3 uIC;
vec3 C(float t){float an=(float(gl_InstanceID)+aA.x*.7)/720.*6.2832;float r=mix(uRin,uRout*(.86+.24*aB.x),t);vec3 p=vec3(r*cos(an),r*sin(an),-r*.35);return rotX(p,uTilt)+uIC;}
float bright(){return .9;}
float extraA(vec3 p,float t){return mix(1.1,.7,t);}
`+RIB_V;

const BEAD_V=HEAD+FAN+`
uniform float uWallX,uHW,uOn,uSmall;out float vA;
void main(){float t0=th0();vec2 p=vec2(0),hit=vec2(1e3);float hs=-1.;float wx=uWallX+(aB.w-.5)*.035*uHW-.008-uO.x;
 for(int k=0;k<20;k++){float fk=float(k);if(fk>=uReveal*20.)break;vec2 np=p+fanStep((fk+.5)/20.,t0)*uLen/20.;
  if(hs<0.&&np.x<=wx&&p.x>wx){float f=(wx-p.x)/(np.x-p.x);hit=mix(p,np,f);hs=(fk+f)/20.;}p=np;}
 float onWall=step(aB.z,.62);vec2 q=hit;
 if(onWall<.5){q=vec2(0);float tgt=max(hs-.02-aA.w*.12,0.)*20.;vec2 pp=vec2(0);for(int k=0;k<20;k++){float fk=float(k);if(fk>=tgt)break;float st=min(1.,tgt-fk);pp+=fanStep((fk+.5*st)/20.,t0)*st*uLen/20.;}q=pp;}
 float az=(aB.y-.5)*1.4;vec3 w=vec3(uO.x+q.x+(aA.z-.5)*.01*uHW,uO.y+q.y,uO.z-q.x*sin(az)*.35);
 vec4 c=uVP*vec4(w,1.);gl_Position=c;float r=aA.z;float sz=min((3.+r*r*10.)*(6./max(c.w,.1)),13.)*uSmall;
 float big=step(aA.y,.07);sz=mix(sz,min(sz*7.,110.),big);gl_PointSize=sz*uDpr;
 float tw=onWall>.5?1.:(.5+.5*sin(uTime*(2.+3.*aB.x)+aA.x*30.));
 vA=uOn*(.7+1.2*aB.x)*mix(1.,.16,big)*tw*step(0.,hs)*step(.5,step(aB.y*.999,uDens));}`;
const PT_F=`#version 300 es
precision highp float;in float vA;uniform vec3 uHi,uMain;out vec4 o;
void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;float g=exp(-r*4.);float core=exp(-r*22.);o=vec4((uMain*g*.6+uHi*core*.8)*vA,1.);}`;
const BOKEH_V=`#version 300 es
precision highp float;in vec4 aA;in vec4 aB;uniform float uTime,uDpr,uOn,uPar;uniform vec2 uRes;out float vA;
void main(){float x=fract(aA.x-uTime*.006*(.4+aA.y)-uPar*.1)*2.4-1.2;float y=(aA.z*2.-1.)*.9+sin(uTime*.3+aA.w*6.28)*.04+uPar*.15;
 gl_Position=vec4(x,y,0,1);float r=aB.x;gl_PointSize=(10.+r*r*150.)*uDpr*min(uRes.x,uRes.y)/900.;vA=.42*uOn*(.3+.7*aB.y)*.35;}`;
const BOKEH_F=`#version 300 es
precision highp float;in float vA;uniform vec3 uMain;out vec4 o;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;float g=smoothstep(1.,.6,r);o=vec4(uMain*g*vA,1.);}`;
const QUAD_V=`#version 300 es
out vec2 vU;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vU=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const BLUR_F=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uT;uniform vec2 uD;out vec4 o;
void main(){float w[5]=float[](.2270270,.1945946,.1216216,.0540540,.0162162);vec3 c=texture(uT,vU).rgb*w[0];
 for(int i=1;i<5;i++){c+=texture(uT,vU+uD*float(i)).rgb*w[i];c+=texture(uT,vU-uD*float(i)).rgb*w[i];}o=vec4(c,1);}`;
const COMP_F=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uS,uQ,uE;uniform vec3 uStage;out vec4 o;
void main(){vec3 c=texture(uS,vU).rgb+texture(uQ,vU).rgb*.26+texture(uE,vU).rgb*.34;
 vec3 tc=1.-exp(-c*.95);vec3 col=uStage+(1.-uStage)*tc;col=sqrt(col);
 vec2 q=vU-.5;col*=1.-dot(q,q)*.22;o=vec4(col,1);}`;

function prog(vs,fs){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)}
 gl.bindAttribLocation(p,0,'aA');gl.bindAttribLocation(p,1,'aB');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
 const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const inf=gl.getActiveUniform(p,i);u[inf.name.replace('[0]','')]=gl.getUniformLocation(p,inf.name)}return{p,u}}
const P={fan:prog(FAN_V,RIB_F),beam:prog(BEAM_V,RIB_F),iris:prog(IRIS_V,RIB_F),bead:prog(BEAD_V,PT_F),bokeh:prog(BOKEH_V,BOKEH_F),blur:prog(QUAD_V,BLUR_F),comp:prog(QUAD_V,COMP_F)};

let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
function seeds(n){const d=new Float32Array(n*8);for(let i=0;i<n*8;i++)d[i]=rnd();const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,0);gl.vertexAttribDivisor(0,1);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,16);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);return{vao,n}}
const S={hero:seeds(300),stem:seeds(5),brush:seeds(460),beam:seeds(250),iris:seeds(720),bokeh:seeds(30)};
const emptyVao=gl.createVertexArray();

// render targets
let W=0,H=0,dpr=1;const RT={};
function mkRT(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,FMT,w,h,0,gl.RGBA,TYPE,null);
 const f=ext?gl.LINEAR:gl.LINEAR;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,fb,w,h}}
function resize(){dpr=Math.min(devicePixelRatio||1,1.6);const w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);if(w===W&&h===H)return;W=w;H=h;canvas.width=W;canvas.height=H;
 for(const k in RT){gl.deleteTexture(RT[k].t);gl.deleteFramebuffer(RT[k].fb)}
 RT.s=mkRT(W,H);const qw=Math.max(1,W>>2),qh=Math.max(1,H>>2),ew=Math.max(1,W>>3),eh=Math.max(1,H>>3);RT.q1=mkRT(qw,qh);RT.q2=mkRT(qw,qh);RT.e1=mkRT(ew,eh);RT.e2=mkRT(ew,eh)}

// matrizes
function persp(f,a,n,fa){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fa+n)/(n-fa),-1,0,0,2*fa*n/(n-fa),0]}
function mul(a,b){const o=new Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
function view(z,yaw){const c=Math.cos(-yaw),s=Math.sin(-yaw);const R=[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1];const Tm=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,-z,1];return mul(R,Tm)}
const FOV=30*PI/180;

// caminho do tubo (16 pontos)
const PATH=[[-4.2,-1.8,0],[-3.4,-1.4,.1],[-2.5,-.8,.2],[-1.6,-.1,.2],[-.8,.6,.1],[.1,1.0,0],[.9,.85,-.1],[1.15,.25,-.2],[.75,-.25,-.1],[.05,-.3,0],[-.3,.15,.1],[.1,.6,.1],[.95,.55,0],[1.9,.05,-.1],[2.9,-.5,-.1],[4.0,-.95,0]].flat();

function setCommon(pr,VP,time){gl.useProgram(pr.p);const u=pr.u;gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform2f(u.uRes,W,H);gl.uniform1f(u.uDpr,dpr);gl.uniform1f(u.uTime,time);
 if(u.uHi){gl.uniform3fv(u.uHi,C_HI);}if(u.uMain)gl.uniform3fv(u.uMain,C_MAIN);if(u.uDeep)gl.uniform3fv(u.uDeep,C_DEEP);}
function fanU(u,o){gl.uniform3f(u.uO,o.x,o.y,0);gl.uniform1f(u.uLen,o.len);gl.uniform1f(u.uSpread,o.spread);gl.uniform1f(u.uDroop,o.droop);gl.uniform1f(u.uAmp,o.amp);gl.uniform1f(u.uCurl,o.curl);gl.uniform1f(u.uReveal,o.rev);gl.uniform1f(u.uDens,o.dens);if(u.uHW!==undefined&&u.uHW)gl.uniform1f(u.uHW,o.HW)}
function drawRib(pr,set,o){gl.uniform1f(pr.u.uWidth,o.width);gl.uniform1f(pr.u.uAlpha,o.alpha);gl.uniform1f(pr.u.uFocus,o.focus);gl.uniform1f(pr.u.uDof,o.dof);gl.uniform1f(pr.u.uRevealT,o.rev);gl.bindVertexArray(set.vao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,194,o.n||set.n)}

let tauNow=3.2;
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(now-last,60);last=now;
 const r=story.getBoundingClientRect();const y=Math.max(0,-r.top);const target=Math.min(18,y/Kpx);
 sSm=RED?target:target+(sSm-target)*Math.exp(-dt/150);
 const tau=sToTau(sSm);tauNow=tau;
 const ts=RED?99:(now-tStart)/1000,time=now/1000;
 domFrame(tau,ts,now);tickScr(now);
 if(r.bottom<0)return;
 resize();
 const pr=portrait();const asp=W/H;const camZ=6-K.dolly(tau);
 const HH=Math.tan(FOV/2)*6,HW=HH*asp;const wx=sx=>(sx-.5)*2*HW,wy=sy=>(.5-sy)*2*HH;
 const VP=mul(persp(FOV,asp,.1,100),view(camZ,K.yaw(tau)));
 const sc=pr?.7:1;

 gl.bindFramebuffer(gl.FRAMEBUFFER,RT.s.fb);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);

 // bokeh
 {const on=I.bokeh(ts)*T(3.3,1,4.6,0)(tau);if(on>0){const p=P.bokeh;gl.useProgram(p.p);gl.uniform1f(p.u.uTime,time);gl.uniform1f(p.u.uDpr,dpr);gl.uniform1f(p.u.uOn,on);gl.uniform1f(p.u.uPar,tau-3.2);gl.uniform2f(p.u.uRes,W/dpr,H/dpr);gl.uniform3fv(p.u.uMain,C_MAIN);gl.bindVertexArray(S.bokeh.vao);gl.drawArraysInstanced(gl.POINTS,0,1,30)}}

 // leque principal
 const hA=K.heroAlpha(tau);
 if(hA>0){const lenM=pr?1.5:1;const o={x:wx(1.0+K.heroShift(tau)),y:wy((pr?.36:.55)+K.heroDrop(tau)),len:2.1*HW*lenM*(pr?1.15:1),spread:2.05*(pr?.85:1)*K.heroSpread(tau),droop:.25,amp:K.heroAmp(tau),curl:K.heroCurl(tau),rev:I.len(ts),dens:I.dens(ts)*K.heroDens(tau),HW};
  const wallX=wx(K.wallX(tau));const dim=I.dim(ts);
  const p=P.fan;setCommon(p,VP,time);fanU(p.u,o);gl.uniform1f(p.u.uWallX,wallX);gl.uniform1f(p.u.uWallDim,dim);gl.uniform1f(p.u.uHW,HW);
  drawRib(p,S.hero,{width:1.15,alpha:.55*hA,focus:6-K.dolly(tau)*.9,dof:1.6,rev:o.rev});
  const bo=I.beads(ts)*K.heroBeads(tau)*hA;if(bo>0){const b=P.bead;setCommon(b,VP,time);fanU(b.u,o);gl.uniform1f(b.u.uWallX,wallX);gl.uniform1f(b.u.uHW,HW);gl.uniform1f(b.u.uOn,bo);gl.uniform1f(b.u.uSmall,pr?.7:1);gl.bindVertexArray(S.hero.vao);gl.drawArraysInstanced(gl.POINTS,0,1,300)}}

 // linha (caule) + pincel
 const node={x:wx(K.bX(tau)),y:wy(K.bY(tau))};
 const sa=K.stemA(tau);if(sa>0&&tau>4.15){const p=P.fan;setCommon(p,VP,time);const len=Math.max(.01,wx(1.02)-node.x);
  fanU(p.u,{x:wx(1.02),y:node.y,len,spread:0,droop:0,amp:.01,curl:0,rev:K.stem(tau),dens:1,HW});gl.uniform1f(p.u.uWallX,-99);gl.uniform1f(p.u.uWallDim,1);gl.uniform1f(p.u.uHW,HW);
  drawRib(p,S.stem,{width:1.4,alpha:.7*sa,focus:camZ,dof:0,rev:K.stem(tau)})}
 const ba=K.bAlpha(tau);if(ba>0&&tau>4.6){const o={x:node.x,y:node.y,len:1.3*HW*(pr?1.5:1),spread:K.bSpread(tau)*(pr?.85:1),droop:K.bDroop(tau),amp:.12,curl:.2,rev:K.bRev(tau),dens:1,HW};
  const wallX=tau>8.5?wx(K.w2X(tau)):-99;const p=P.fan;setCommon(p,VP,time);fanU(p.u,o);gl.uniform1f(p.u.uWallX,wallX);gl.uniform1f(p.u.uWallDim,K.w2Dim(tau));gl.uniform1f(p.u.uHW,HW);
  drawRib(p,S.brush,{width:K.bWidth(tau),alpha:.24*ba,focus:camZ+K.bFocus(tau),dof:1.2,rev:o.rev});
  const bo=K.w2Beads(tau)*ba;if(bo>0){const b=P.bead;setCommon(b,VP,time);fanU(b.u,o);gl.uniform1f(b.u.uWallX,wallX);gl.uniform1f(b.u.uHW,HW);gl.uniform1f(b.u.uOn,bo);gl.uniform1f(b.u.uSmall,pr?.7:1);gl.bindVertexArray(S.brush.vao);gl.drawArraysInstanced(gl.POINTS,0,1,300)}}
 // feixe → ampulheta → tubo
 const aa=K.aAlpha(tau);if(aa>0){const p=P.beam;setCommon(p,VP,time);const u=p.u;
  gl.uniform3f(u.uAnc,wx(K.aX(tau)),wy(pr?.4:.5),0);gl.uniform1f(u.uHL,1.7*HW*(pr?1.2:1));gl.uniform1f(u.uR0,.04);gl.uniform1f(u.uR1,K.R1(tau));gl.uniform1f(u.uR2,.09);gl.uniform1f(u.uRoll,K.roll(tau));
  gl.uniform1f(u.uHG,K.hg(tau));gl.uniform1f(u.uTwist,K.twist(tau));gl.uniform1f(u.uRing,K.ring(tau));gl.uniform1f(u.uHGL,.78*sc);gl.uniform3f(u.uHGC,0,wy(pr?.34:.44),0);
  gl.uniform1f(u.uTube,K.tube(tau));gl.uniform1f(u.uTubeR,K.tubeR(tau));gl.uniform1f(u.uTubeS,K.tubeS(tau)*sc);gl.uniform1f(u.uTubeTilt,K.tubeTilt(tau));
  const tx=K.tubeX(tau);gl.uniform3f(u.uTubeOff,-tx,-tx*.4,K.tubeZ(tau));gl.uniform3fv(u.uPath,PATH);gl.uniform1f(u.uScale,sc);
  const hgw=K.hg(tau);drawRib(p,S.beam,{width:K.aWidth(tau)*(1-.2*hgw),alpha:.6*aa*(1+.6*K.tube(tau)),focus:camZ+K.aFocus(tau),dof:.9,rev:K.aRev(tau)})}

 // íris
 const ia=K.iA(tau);if(ia>0){const p=P.iris;setCommon(p,VP,time);gl.uniform1f(p.u.uRin,K.rin(tau)*HH*1.2*sc);gl.uniform1f(p.u.uRout,K.rout(tau)*HH*1.2*sc);gl.uniform1f(p.u.uTilt,K.iTilt(tau));gl.uniform3f(p.u.uIC,0,wy(pr?.14:K.iY(tau)),0);
  drawRib(p,S.iris,{width:1.0,alpha:.55*ia,focus:camZ,dof:0,rev:1})}

 // pós: bloom
 gl.disable(gl.BLEND);gl.bindVertexArray(emptyVao);const bl=P.blur;gl.useProgram(bl.p);
 const pass=(src,dst,dx,dy)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst.fb);gl.viewport(0,0,dst.w,dst.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(bl.u.uT,0);gl.uniform2f(bl.u.uD,dx,dy);gl.drawArrays(gl.TRIANGLES,0,3)};
 pass(RT.s,RT.q1,1/W*2,0);pass(RT.q1,RT.q2,0,1/RT.q1.h);pass(RT.q2,RT.q1,1/RT.q1.w,0);pass(RT.q1,RT.q2,0,1/RT.q1.h);
 pass(RT.q2,RT.e1,1/RT.q2.w,0);pass(RT.e1,RT.e2,0,1/RT.e1.h);pass(RT.e2,RT.e1,1/RT.e1.w,0);pass(RT.e1,RT.e2,0,1/RT.e1.h);
 const cp=P.comp;gl.useProgram(cp.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
 [[RT.s,'uS'],[RT.q2,'uQ'],[RT.e2,'uE']].forEach(([r,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,r.t);gl.uniform1i(cp.u[n],i)});
 gl.uniform3fv(cp.u.uStage,C_STAGE);gl.drawArrays(gl.TRIANGLES,0,3);
}
requestAnimationFrame(frame);
window.__tau=()=>tauNow;
}
}
