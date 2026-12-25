import {createRose,createMachine} from './models.js';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const root=document.querySelector('#platinum'), tool=document.querySelector('#machine');
const motion=async()=>{
 if(reduce)return;
 const [{gsap},{ScrollTrigger}]=await Promise.all([import('https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm'),import('https://cdn.jsdelivr.net/npm/gsap@3.13.0/ScrollTrigger.js')]);
 gsap.registerPlugin(ScrollTrigger);
 for(const el of document.querySelectorAll('.block .section-head,.instrument,.team-grid,.reel,.products,.address,.map')){
   gsap.fromTo(el,{y:32,opacity:.76},{y:0,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 97%',once:true}})
 }
 if(!fine)return;
 const {default:Lenis}=await import('https://cdn.jsdelivr.net/npm/lenis@1.3.11/+esm');
 const scroll=new Lenis({duration:.92,autoRaf:true,anchors:true,prevent:el=>el.tagName==='DIALOG'||el.closest?.('dialog,.reel,.team-grid')});
 window.grScroll=scroll;
 if(document.querySelector('dialog[open]'))scroll.stop();
 scroll.on('scroll',ScrollTrigger.update);
};
motion().catch(()=>{});
const core=import('three');
const react=Promise.all([import('react'),import('@react-three/fiber')]).catch(()=>null);
const timer=ms=>new Promise(r=>setTimeout(()=>r(null),ms));
function environment(T,renderer){
 const studio=new T.Scene();
 studio.background=new T.Color(0x181a20);
 const generator=new T.PMREMGenerator(renderer);
 const panels=[
 [-5,3,2,2,12,6],[4,2,1,1,9,10],[3,4,-3,6,2,3],[-1,-5,2,6,1,2.1],[-3,1,-5,2,10,7],[0,6,0,9,5,4],[.4,1,6,.45,10,3.8]];
 for(let [x,y,z,w,h,b] of panels){const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color().setRGB(.96*b,.98*b,b),side:T.DoubleSide}));plane.position.set(x,y,z);plane.lookAt(0,0,0);studio.add(plane)}
 const map=generator.fromScene(studio,.025,.1,30);generator.dispose();studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return map.texture
}
async function render(container,isTool){
 const T=await core,renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 const scene=new T.Scene();
 const camera=new T.PerspectiveCamera(33,1,.1,100);camera.position.set(0,0,10);
 renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;renderer.outputColorSpace=T.SRGBColorSpace;
 const model=isTool?createMachine(T,(await import('three/addons/geometries/RoundedBoxGeometry.js')).RoundedBoxGeometry):createRose(T);
 const key=new T.DirectionalLight(0xfffaf7,2.35);key.position.set(4,4,5);
 const rim=new T.DirectionalLight(0xd6e0f9,3.5);rim.position.set(-4,1,-1);
 scene.environment=environment(T,renderer);
 scene.add(key,rim,new T.HemisphereLight(0xffffff,0x38383d,.36),model);
 const cvs=renderer.domElement;
 let draw=()=>renderer.render(scene,camera);
 const dpr=Math.min(devicePixelRatio, fine?1.75:1.55);
 function size(){
   let w=container.clientWidth,h=container.clientHeight;
   if(!w||!h)return;
   renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;
   camera.position.z=isTool?Math.max(9.7,7.85/camera.aspect):8.9;camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 let step=0,dx=0,lastX=0,targetX=0,targetY=0,turn=0,drag=false,elapsed=0,anim=0,last=0;
 function pointer(e){
   targetX=e.clientX/innerWidth-.5;targetY=e.clientY/innerHeight-.5;
   if(drag){dx+=(e.clientX-lastX)*.013;lastX=e.clientX}
 }
 function redraw(ms){
   const delta=last?Math.min(.07,(ms-last)/1000):.016;last=ms;elapsed+=delta;
   const box=container.getBoundingClientRect();
   const progress=Math.max(-1,Math.min(1,(box.top+box.height*.5-innerHeight*.5)/innerHeight));
   const phase=reduce?0:elapsed;
   step+=(progress-step)*(1-Math.exp(-delta*6));
   turn+=(dx-turn)*(1-Math.exp(-delta*6));
   if(isTool){
    model.rotation.set(-.14+Math.cos(phase*.6)*.05,-.27+turn+step*.94+Math.sin(phase*.44)*.19,-.37+.1*step);
    model.position.y=Math.sin(phase*.82)*.063;
   }else{
    model.rotation.set(.16+targetY*.48+Math.sin(phase*.46)*.14,-.24+targetX*.47,-.28+phase*.09+step*.35);
   }
   key.position.x=2+targetX*8;key.position.y=3-targetY*6;camera.position.x=targetX*.31;camera.lookAt(0,0,0);
   draw(ms)
 }
 function loop(ms){
   if(!last||ms-last>=(fine?14:31))redraw(ms);
   anim=requestAnimationFrame(loop)
 }
 function watch(){
   container.append(cvs);size();redraw(0);(isTool?container.parentNode:container).classList.add('live');
   new ResizeObserver(size).observe(container);
   const observer=new IntersectionObserver(entries=>{
     if(entries[0].isIntersecting&&!reduce&&!anim){last=0;anim=requestAnimationFrame(loop);window.addEventListener('pointermove',pointer,{passive:true})}
     if(!entries[0].isIntersecting&&anim){cancelAnimationFrame(anim);anim=0;window.removeEventListener('pointermove',pointer)}
   });observer.observe(container);
   cvs.addEventListener('webglcontextlost',()=>{(isTool?container.parentNode:container).classList.remove('live');observer.disconnect();cancelAnimationFrame(anim);if(isTool)document.querySelector('#turn').hidden=true});
   if(!isTool)return;
   const btn=document.querySelector('#turn');btn.hidden=false;
   btn.onclick=()=>{dx+=Math.PI*.5;if(reduce){turn=dx;redraw(0)}};
   cvs.onpointerdown=e=>{drag=true;lastX=e.clientX;cvs.setPointerCapture(e.pointerId)};
   cvs.onpointerup=cvs.onpointercancel=cvs.onlostpointercapture=()=>{drag=false};
 }
 if(isTool){watch();return}
 const stack=await Promise.race([react,timer(1300)]);
 if(!stack){watch();return}
 const [React,Fiber]=stack;
 let started=false;
 const setup=()=>{if(started)return;started=true;watch()};
 try {
   const fiber=Fiber.createRoot(cvs);
   const config={gl:renderer, camera, scene, frameloop:'never', dpr, size:{width:container.clientWidth,height:container.clientHeight,left:0,top:0},onCreated(state){
     draw=ms=>state.advance(ms/1000,false);
     setup();
   }};
   await fiber.configure(config);
   fiber.render(React.createElement(React.Fragment,null,...[model,key,rim].map((object,i)=>React.createElement('primitive',{object,key:i}))));
   setTimeout(setup,600);
 }catch{setup()}
}
render(root,false).catch(()=>{});
const visible=new IntersectionObserver(list=>{if(list.some(x=>x.isIntersecting)){visible.disconnect();render(tool,true).catch(()=>{})}},{rootMargin:'500px'});visible.observe(tool);
