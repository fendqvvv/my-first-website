import React,{useEffect,useMemo,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Canvas,useThree,useFrame} from '@react-three/fiber';
import * as THREE from 'three';
const h=React.createElement;
function knot(segments=336,sides=72){
 const pos=[],norm=[],tan=[],uv=[],idx=[],{cos,sin,PI}=Math,turn=PI*2;
 const norm3=v=>{let l=Math.hypot(...v)||1;return v.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 for(let i=0;i<=segments;i++){
 let u=i/segments,t=turn*u,center=[sin(t)+2*sin(t*2),cos(t)-2*cos(2*t),-1.10*sin(t*3)],T=norm3([cos(t)+4*cos(2*t),-sin(t)+4*sin(t*2),-3.30*cos(t*3)]),N=norm3(cross(T,[0,0,1])),B=norm3(cross(T,N));let a=t*3+.4;
 for(let j=0;j<=sides;j++){
 let v=j/sides,b=turn*v,co=cos(b+a),si=sin(b+a),X=N.map((e,k)=>e*cos(a)+B[k]*sin(a)),Y=N.map((e,k)=>B[k]*cos(a)-e*sin(a)),c=cos(b),s=sin(b),R=.817+.075*cos(3*t-.4);
 let off=X.map((e,k)=>R*(c*e+s*Y[k]*.935)),normal=norm3(X.map((e,k)=>c*e+s*Y[k]/.935));
 pos.push(...center.map((e,k)=>e+off[k]));norm.push(...normal);tan.push(...T);uv.push(u,v);
 if(i<segments&&j<sides){let q=i*(sides+1)+j,r=q+sides+1;idx.push(q,q+1,r,r,q+1,r+1)}
 }}
 return {pos,norm,tan,uv,idx}
}
const vertexShader='varying vec3 n; varying vec3 surface; void main(){vec4 wp=modelMatrix*vec4(position,1.0);surface=wp.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*viewMatrix*wp;gl_Position.xy+=vec2(-.0409,.056)*gl_Position.w;}';
const fragmentShader=[
'varying vec3 n;varying vec3 surface;',
'float studio(vec3 ref){float x=ref.x,y=ref.y,z=ref.z;float a=y+.21*x-.12*z;',
'float c=.085+.25*(y*.5+.5)+.28*(.5+.5*x);',
'c+=.36*smoothstep(-.32,.68,a); c*=1.-.76*smoothstep(.28,.92,z);',
'c+=.51*smoothstep(.1,.45,a)*(1.-smoothstep(.59,.68,a));',
'c*=1.-.82*smoothstep(-.084,-.05,a)*(1.-smoothstep(.05,.24,a));',
'c+=.94*smoothstep(.69,.8,-x-.19*y)*(1.-smoothstep(.94,.99,-x-.19*y));',
'c+=.68*smoothstep(.5,.75,-y+.11*x);c*=1.-.9*smoothstep(.86,.95,-y+.11*x);',
'c+=.70*smoothstep(.84,.9,x+.18*y-.06*z);',
'c+=.60*smoothstep(.27,.29,a)*(1.-smoothstep(.29,.326,a));',
'return c>.72?.72+.30*(1.-exp(-3.4*(c-.72))):c;}',
'void main(){vec3 normalDir=normalize(n);vec3 eye=normalize(cameraPosition-surface);vec3 r=reflect(-eye,normalDir);',
'float shade=.49+.51*smoothstep(-1.95,.85,surface.z);float lit=(.01+.99*studio(r))*shade;',
'lit+=.08*pow(1.-clamp(dot(normalDir,eye),0.,1.),4.);float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));',
'gl_FragColor=vec4(vec3(.988,1.,1.022)*lit+(grain-.5)*.015,1.);}'
].join('\n');
function Ribbon({motion:m,art}){
 const ref=useRef(null),invalidate=useThree(s=>s.invalidate),gl=useThree(s=>s.gl);
 const geometry=useMemo(()=>{let a=knot(312,64),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a.pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(a.norm,3));g.setIndex(a.idx);g.computeBoundingSphere();return g},[]);
 useEffect(()=>{const lost=()=>{m.ready=false;art.classList.remove('active')};m.update=invalidate;gl.domElement.addEventListener('webglcontextlost',lost);invalidate();return()=>{lost();m.update=null;gl.domElement.removeEventListener('webglcontextlost',lost);geometry.dispose()}},[gl,invalidate,geometry]);
 useFrame(({camera})=>{if(!ref.current)return;const t=m.t,p=m.progress;
 ref.current.rotation.set(.26+.19*Math.sin(t*.43)-m.y*.25+p*.48,-.22+.26*Math.sin(t*.31)+m.x*.38,-.25+.23*Math.sin(t*.25)+p*.75,'ZYX');
 camera.position.z=20+Math.sin(t*.48)*.24+p*1.35;
 if(!m.ready){m.ready=true;requestAnimationFrame(()=>{if(!gl.getContext().isContextLost())art.classList.add('active')})}});
 return h('mesh',{ref,geometry},h('shaderMaterial',{vertexShader,fragmentShader,side:THREE.DoubleSide,toneMapped:false}))
}
class Fallback extends React.Component{constructor(p){super(p);this.state={fail:false}}static getDerivedStateFromError(){return {fail:true}}componentDidCatch(){this.props.art.classList.remove('active')}render(){return this.state.fail?null:this.props.children}}
export function mount(motion,art){
 if(!motion.active)return;
 const root=createRoot(document.getElementById('live'));
 root.render(h(Fallback,{art},h(Canvas,{frameloop:'demand',dpr:[1,1.5],gl:{antialias:true,alpha:true,powerPreference:'low-power'},camera:{position:[0,0,20],fov:21.95,near:.1,far:60},style:{width:'100%',height:'100%'},fallback:null},h(Ribbon,{motion,art}))))
}