// Equipamentos em 3D: o secador desmontável e a visualização 3D de cada produto.
import * as THREE from 'three';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
const stage=document.getElementById('stage3d'),labelsEl=document.getElementById('labels');
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
stage.prepend(renderer.domElement);
const scene=new THREE.Scene();const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;
const cam=new THREE.PerspectiveCamera(30,1,.1,100);cam.position.set(0,1.2,14);
const key=new THREE.DirectionalLight(0xffffff,1.4);key.position.set(3,5,4);scene.add(key);
const rim=new THREE.DirectionalLight(0x4fc3f0,2.2);rim.position.set(-4,2,-3);scene.add(rim);
const inox=new THREE.MeshPhysicalMaterial({color:0xe4e7ea,metalness:.9,roughness:.32,clearcoat:.3,clearcoatRoughness:.4});
const brushed=new THREE.MeshStandardMaterial({color:0xb7bcc3,metalness:1,roughness:.42});
const graphite=new THREE.MeshStandardMaterial({color:0x2a2e34,metalness:.35,roughness:.55});
const dark=new THREE.MeshStandardMaterial({color:0x16181c,metalness:.2,roughness:.6});
const blue=new THREE.MeshStandardMaterial({color:0x4fc3f0,metalness:.2,roughness:.35,emissive:0x4fc3f0,emissiveIntensity:.5});
const screen=new THREE.MeshStandardMaterial({color:0x0b1726,emissive:0x3d7fc4,emissiveIntensity:.7,roughness:.2});
const root=new THREE.Group();scene.add(root);const spin=new THREE.Group();root.add(spin);const parts={};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function part(id,base,dir){const g=new THREE.Group();g.userData={id,base:base.clone(),dir:dir.clone()};g.position.copy(base);spin.add(g);parts[id]=g;return g}
const lathe=(pts,mat)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),96),mat);
const R=1.15;
{const g=part('modulo',V(0,-2.55,0),V(0,-1.35,0));g.add(new THREE.Mesh(new THREE.BoxGeometry(2.3,.9,2.1),graphite));const top=new THREE.Mesh(new THREE.BoxGeometry(2.36,.06,2.16),brushed);top.position.y=.46;g.add(top);
 for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.9,.035,.02),dark);s.position.set(-.45,.2-i*.09,1.06);g.add(s)}
 const knob=new THREE.Mesh(new THREE.SphereGeometry(.07,24,16),blue);knob.position.set(.75,.1,1.15);g.add(knob);
 g.add(lathe([[0,.46],[.38,.46],[.38,.6],[.3,.6],[.3,.78],[0,.78]],inox));
 const d=new THREE.Mesh(new THREE.BoxGeometry(.5,.3,.06),dark);d.position.set(.55,.15,1.07);g.add(d);
 for(const x of[-.95,.95])for(const z of[-.85,.85]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,.18,16),dark);f.position.set(x,-.54,z);g.add(f)}}
{const g=part('funil',V(0,-.55,0),V(0,-.55,0));g.add(lathe([[.28,-1.15],[.34,-1.15],[R,-.35],[R,.95],[R-.04,.95],[R-.04,-.33],[.3,-1.1]],inox));g.add(lathe([[R+.005,.5],[R+.02,.5],[R+.02,.56],[R+.005,.56]],brushed));const o=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.3,24),brushed);o.position.y=-1.3;g.add(o)}
{const g=part('bicos',V(0,.12,0),V(0,.25,1.9));const t=new THREE.Mesh(new THREE.TorusGeometry(.82,.07,20,96),brushed);t.rotation.x=Math.PI/2;g.add(t);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const n=new THREE.Mesh(new THREE.CylinderGeometry(.03,.045,.14,12),blue);n.position.set(Math.cos(a)*.82,-.09,Math.sin(a)*.82);g.add(n)}
 const sp=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.64,12),brushed);sp.rotation.z=Math.PI/2;g.add(sp);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.5,24),brushed);hub.position.y=-.25;g.add(hub)}
{const g=part('conector',V(0,.47,0),V(0,.7,0));g.add(lathe([[R-.02,-.07],[R+.07,-.07],[R+.07,.07],[R-.02,.07]],graphite));
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4;const c=new THREE.Mesh(new THREE.BoxGeometry(.14,.18,.12),brushed);c.position.set(Math.cos(a)*(R+.1),0,Math.sin(a)*(R+.1));c.rotation.y=-a;g.add(c)}}
{const g=part('extensao',V(0,1.05,0),V(0,1.45,0));g.add(lathe([[R-.04,-.5],[R,-.5],[R,.5],[R-.04,.5]],inox));g.add(lathe([[R+.005,-.03],[R+.02,-.03],[R+.02,.03],[R+.005,.03]],brushed));g.add(lathe([[R-.02,.5],[R+.07,.5],[R+.07,.62],[R-.02,.62]],graphite))}
{const g=part('tampa',V(0,1.7,0),V(0,2.25,0));g.add(lathe([[0,.32],[.25,.32],[.3,.27],[R*.92,.08],[R+.06,0],[R+.06,-.04],[0,-.04]],brushed));const i=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.28,32),inox);i.position.y=.45;g.add(i);const c=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.05,32),graphite);c.position.y=.6;g.add(c)}
{const g=part('sensor',V(.6,1.95,.25),V(.55,2.55,.3));g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.5,20),graphite));const h=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.12,20),blue);h.position.y=.3;g.add(h);const pr=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.9,12),brushed);pr.position.y=-.65;g.add(pr)}
{const g=part('terminal',V(-1.75,-.2,.2),V(-1.6,.35,.7));const arm=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.12),brushed);arm.position.set(.45,-.3,0);g.add(arm);g.add(new THREE.Mesh(new THREE.BoxGeometry(.9,1.25,.22),graphite));
 const sc=new THREE.Mesh(new THREE.PlaneGeometry(.72,.5),screen);sc.position.set(0,.22,.115);g.add(sc);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.04,20),i===1?blue:dark);b.rotation.x=Math.PI/2;b.position.set(-.22+i*.22,-.3,.12);g.add(b)}}
root.position.y=.2;
const LBL={terminal:'Terminal de controle',tampa:'Tampa do funil',sensor:'Sensor de material',extensao:'Anel de extensão',conector:'Anel de conexão rápida',bicos:'Bicos em anel',funil:'Funil em inox',modulo:'Módulo de ar'};
const SIDE={terminal:[-1,.55],tampa:[-1,1.25],sensor:[1,.25],extensao:[1,1.25],conector:[-1,1.3],bicos:[1,.95],funil:[-1,1.25],modulo:[1,1.25]};
const lbls={};for(const id in LBL){const el=document.createElement('div');el.className='lbl';el.innerHTML='<i></i><span></span>';el.querySelector('span').textContent=LBL[id];labelsEl.append(el);lbls[id]=el}
spin.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.userData.em=o.material.emissive.clone();o.userData.ei=o.material.emissiveIntensity}});
const HIC=new THREE.Color(0x4fc3f0);let lastHi='__',ex=0,locked=false,hover=false,rotY=-.5,vel=0,tiltX=0,tiltY=0,mx=0,my=0,hi=null,fitZ=14,drag=null,visible=false;
const btn=document.getElementById('toggle');btn.addEventListener('click',e=>{e.stopPropagation();locked=!locked;btn.textContent=locked?'Montar':'Desmontar'});
if(!matchMedia('(hover:hover)').matches)document.getElementById('hintTxt').textContent='Arraste para girar';
stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});stage.addEventListener('pointerleave',()=>{hover=false;drag=null});
stage.addEventListener('pointerdown',e=>{if(e.target===btn)return;drag={x:e.clientX};stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;if(drag){const dx=e.clientX-drag.x;drag.x=e.clientX;rotY+=dx*.01;vel=dx*.6}});
stage.addEventListener('pointerup',()=>drag=null);
document.querySelectorAll('#parts li').forEach(el=>{el.addEventListener('mouseenter',()=>{hi=el.dataset.id;el.classList.add('on')});el.addEventListener('mouseleave',()=>{hi=null;el.classList.remove('on')})});
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;fitZ=w/h<.75?17:14;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(stage);resize();
let seen=false,t0=0;new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!seen){seen=true;t0=performance.now()}}).observe(stage);
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;const tmp=new THREE.Vector3();let last=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;if(!visible&&!hi)return;
 const it=red?1:Math.min(1,Math.max(0,(now-t0-200)/1800));const intro=ease(it);
 const exT=(locked||hover||hi)?1:0;if(it<1)ex=1-intro;else ex+=(exT-ex)*(1-Math.exp(-dt*5));
 if(!drag){vel*=Math.exp(-dt*3);rotY+=(vel+(red?0:.25))*dt*(hi?0:1)}
 tiltX+=(my*.25-tiltX)*(1-Math.exp(-dt*4));tiltY+=(mx*.4-tiltY)*(1-Math.exp(-dt*4));spin.rotation.y=rotY+tiltY;root.rotation.x=tiltX*.6;
 const e=ease(Math.min(1,Math.max(0,ex)));cam.position.z=fitZ+e*4.2;cam.position.y=1.2+e*.6;cam.lookAt(0,e*.1-.15,0);
 for(const id in parts){const g=parts[id];g.position.copy(g.userData.base).addScaledVector(g.userData.dir,e)}
 if(hi!==lastHi){lastHi=hi;spin.traverse(o=>{if(o.isMesh){const on=hi&&o.parent===parts[hi];o.material.emissive.copy(on?HIC:o.userData.em);o.material.emissiveIntensity=on?.5:o.userData.ei}})}
 renderer.render(scene,cam);
 const w=stage.clientWidth,h=stage.clientHeight,ppu=h/(2*Math.tan(cam.fov*Math.PI/360)*cam.position.z);
 for(const id in lbls){const el=lbls[id];parts[id].getWorldPosition(tmp);tmp.project(cam);const[side,rad]=SIDE[id];const x=(tmp.x*.5+.5)*w+side*(rad*ppu+6),y=(-tmp.y*.5+.5)*h;const left=side<0;
  el.classList.toggle('left',left);el.style.transform=`translate(${left?x-el.offsetWidth+3:x-3}px,${y-12}px)`;el.style.opacity=(e>.6&&w>420?Math.min(1,(e-.6)*3):0)*(hi&&hi!==id?.25:1)}}
requestAnimationFrame(frame);

// ================== 3D NA LINHA DE PRODUTOS ==================
{
const P3=new THREE.WebGLRenderer({antialias:true,alpha:true});P3.setPixelRatio(Math.min(devicePixelRatio,2));P3.outputColorSpace=THREE.SRGBColorSpace;P3.toneMapping=THREE.ACESFilmicToneMapping;P3.toneMappingExposure=1.15;
const sc3=new THREE.Scene();sc3.environment=scene.environment;
const k3=new THREE.DirectionalLight(0xffffff,1.5);k3.position.set(3,5,4);sc3.add(k3);const r3=new THREE.DirectionalLight(0x4fc3f0,2);r3.position.set(-4,2,-3);sc3.add(r3);
const cam3=new THREE.PerspectiveCamera(30,1,.1,200);
const paint=new THREE.MeshStandardMaterial({color:0x3567b5,metalness:.3,roughness:.45});
const white=new THREE.MeshStandardMaterial({color:0xe6e8eb,metalness:.15,roughness:.5});
const lineM=new THREE.LineBasicMaterial({color:0x9cc8f5,transparent:true,opacity:.35});
const redK=new THREE.MeshStandardMaterial({color:0xc23a2c,roughness:.5});
function box(w,h,d,m,x=0,y=0,z=0){const me=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);me.position.set(x,y,z);me.add(new THREE.LineSegments(new THREE.EdgesGeometry(me.geometry),lineM));return me}
function cyl(r,h,m,x=0,y=0,z=0,rx=0,rz=0){const me=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,40),m);me.position.set(x,y,z);me.rotation.set(rx,0,rz);return me}
function model(){const root=new THREE.Group(),spin=new THREE.Group();root.add(spin);return{root,spin,parts:[]}}
function add(m,objs,dir){const g=new THREE.Group();[].concat(objs).forEach(o=>g.add(o));g.userData={base:new THREE.Vector3(),dir:dir};m.spin.add(g);m.parts.push(g);return g}
const M=[];
// RDL: cópia do secador montado a partir do catálogo
{const m=model();const c=spin.clone();c.rotation.set(0,0,0);c.children.forEach(g=>{const b=g.userData.base,d=g.userData.dir;g.userData={base:new THREE.Vector3(b.x,b.y,b.z),dir:new THREE.Vector3(d.x,d.y,d.z)};m.parts.push(g)});m.spin.add(c);m.root.position.y=.2;M.push(m)}
// DMS
{const m=model();
 add(m,box(2.7,.14,1.7,dark,0,-.9,0),new THREE.Vector3(0,-.7,0));
 add(m,[box(1.7,1.5,1.5,paint,-.4,0,0)],new THREE.Vector3(-.3,0,-.4));
 add(m,box(1.72,.06,1.52,paint,-.4,.79,0),new THREE.Vector3(0,1.1,0));
 const fp=box(1.7,1.5,.05,paint,-.4,0,.78);const scr=new THREE.Mesh(new THREE.PlaneGeometry(.3,.18),screen);scr.position.set(-.55,.35,.03);fp.add(scr);const kn=cyl(.08,.06,redK,0,.3,.04,Math.PI/2);fp.add(kn);
 add(m,fp,new THREE.Vector3(0,0,1.3));
 const coil=[];for(let i=0;i<10;i++)coil.push(box(.03,1.0,1.0,brushed,-.85+i*.1,0,0));add(m,coil,new THREE.Vector3(0,0,.55));
 add(m,[box(.9,1.15,1.3,paint,.95,-.1,0)],new THREE.Vector3(.9,0,0));
 const fan=cyl(.42,.08,graphite,.95,-.1,0,0,Math.PI/2);add(m,fan,new THREE.Vector3(.4,0,.9));
 add(m,[cyl(.36,.45,inox,1.6,-.1,0,0,Math.PI/2)],new THREE.Vector3(1.7,0,0));
 M.push(m)}
// CAC
{const m=model();
 add(m,[box(1.3,1.9,1.1,paint,0,0,0)],new THREE.Vector3(0,0,-.5));
 const door=box(1.3,1.9,.05,paint,0,0,.58);const s2=new THREE.Mesh(new THREE.PlaneGeometry(.34,.2),screen);s2.position.set(0,.6,.03);door.add(s2);add(m,door,new THREE.Vector3(0,0,1.4));
 add(m,box(1.32,.06,1.12,dark,0,.98,0),new THREE.Vector3(0,1.0,0));
 add(m,cyl(.28,.6,graphite,-.25,-.55,0),new THREE.Vector3(-.2,0,1.0));
 add(m,box(.9,.55,.8,brushed,0,.3,0),new THREE.Vector3(0,.5,.8));
 const wh=[];for(const x of[-.5,.5])for(const z of[-.4,.4])wh.push(cyl(.08,.08,dark,x,-1.02,z,Math.PI/2));add(m,wh,new THREE.Vector3(0,-.6,0));
 const vb=[box(.3,.22,.22,brushed,1.15,-.6,.3)];for(let i=0;i<3;i++)vb.push(cyl(.04,.6,inox,1.5+i*.18,-.6,.3,0,Math.PI/2));add(m,vb,new THREE.Vector3(1.0,0,.6));
 M.push(m)}
// Ar industrial
{const m=model();
 add(m,box(2.0,1.4,.5,white,0,0,-.1),new THREE.Vector3(0,0,-.6));
 const fr=[box(2.0,.12,.12,white,0,.64,.22),box(2.0,.12,.12,white,0,-.64,.22),box(.12,1.4,.12,white,-.94,0,.22),box(.12,1.4,.12,white,.94,0,.22)];
 for(let i=0;i<6;i++){const l=box(1.76,.05,.22,brushed,0,.48-i*.19,.22);l.rotation.x=-.5;fr.push(l)}add(m,fr,new THREE.Vector3(0,0,1.3));
 add(m,box(1.7,1.1,.12,brushed,0,0,.08),new THREE.Vector3(0,0,.6));
 const f=cyl(.45,.06,graphite,0,0,-.38,Math.PI/2);for(let i=0;i<5;i++){const b=box(.38,.03,.12,dark,0,0,0);b.rotation.z=i/5*Math.PI*2;b.position.set(Math.cos(i/5*Math.PI*2)*.2,Math.sin(i/5*Math.PI*2)*.2,-.3);f.add(b)}add(m,f,new THREE.Vector3(0,0,-1.2));
 add(m,[cyl(.06,.5,inox,-1.2,.3,-.1,0,Math.PI/2),cyl(.06,.5,inox,-1.2,-.3,-.1,0,Math.PI/2)],new THREE.Vector3(-.8,0,0));
 M.push(m)}
M.forEach(m=>{const b=new THREE.Box3().setFromObject(m.root);const sz=b.getSize(new THREE.Vector3());m.fit=Math.max(sz.x,sz.y,sz.z);const c=b.getCenter(new THREE.Vector3());m.root.position.sub(c).add(new THREE.Vector3(0,m.root===M[0].root?.1:0,0))});
let act=null,ex3=1,rot3=-.6,hov3=false,t3=0,vel3=0,drag3=null,vis3=false;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(act&&e.target===act.el)vis3=e.isIntersecting}));
const MODELOS={rdl:M[0],dms:M[1],cac:M[2],ac:M[3]};
function open3(ph){const mm=MODELOS[ph.dataset.model];if(!mm)return;if(act&&act.el!==ph)close3(act.el);
 ph.classList.add('is3d');ph.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.v==='3d'));
 const v=ph.querySelector('.v3d');v.prepend(P3.domElement);while(sc3.children.length>2)sc3.remove(sc3.children[2]);sc3.add(mm.root);
 act={el:ph,v,m:mm};ex3=1;t3=performance.now();io.disconnect();io.observe(ph);vis3=true;size3()}
function close3(ph){ph.classList.remove('is3d');ph.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.v==='foto'));if(act&&act.el===ph)act=null}
function size3(){if(!act)return;const w=act.v.clientWidth,h=act.v.clientHeight;P3.setSize(w,h,false);cam3.aspect=w/h;cam3.updateProjectionMatrix()}
addEventListener('resize',size3);
document.getElementById('plist').addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;const ph=b.closest('.ph');b.dataset.v==='3d'?open3(ph):close3(ph)});
document.querySelectorAll('#plist .v3d').forEach(v=>{v.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hov3=true});v.addEventListener('pointerleave',()=>{hov3=false;drag3=null});
 v.addEventListener('pointerdown',e=>{drag3={x:e.clientX};v.setPointerCapture(e.pointerId)});v.addEventListener('pointermove',e=>{if(drag3){const dx=e.clientX-drag3.x;drag3.x=e.clientX;rot3+=dx*.01;vel3=dx*.6}});v.addEventListener('pointerup',()=>drag3=null)});
const touch=!matchMedia('(hover:hover)').matches;
if(touch)document.querySelectorAll('.h3d').forEach(h=>h.textContent='Toque e arraste para girar');
let l3=performance.now();
(function f3(now){requestAnimationFrame(f3);const dt=Math.min((now-l3)/1000,.05);l3=now;if(!act||!vis3)return;const m=act.m;
 const it=Math.min(1,Math.max(0,(now-t3-250)/1600));let tgt=hov3?1:0;if(touch)tgt=.5+.5*Math.sin((now-t3)/1800-1.57);
 if(it<1&&!red)ex3=1-ease(it);else ex3+=(tgt-ex3)*(1-Math.exp(-dt*5));
 if(!drag3){vel3*=Math.exp(-dt*3);rot3+=(vel3+(red?0:.3))*dt}m.spin.rotation.y=rot3;
 const e=ease(Math.min(1,Math.max(0,ex3)));m.parts.forEach(g=>g.position.copy(g.userData.base).addScaledVector(g.userData.dir,e));
 const need=m.fit*(1+e*.45);const d=need/(2*Math.tan(15*Math.PI/180))*Math.max(1,1/cam3.aspect)*1.05;cam3.position.set(0,d*.12,d);cam3.lookAt(0,0,0);
 P3.render(sc3,cam3)})(performance.now());
}
