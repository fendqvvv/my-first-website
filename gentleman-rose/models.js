function roseGeometry(N=34,M=15) {
const vertices=[],indices=[];
for(let k=0;k<28;k++){
 const t=(k+.5)/28;
 const a=k*2.39996323;
 const rad=7+232*Math.pow(t,.92);
 const width=1.8-1.10*Math.sqrt(t);
 const base=vertices.length/3;
 for(let y=0;y<=M;y++){
  const v=y/M;
  for(let x=0;x<=N;x++){
   const u=x/N*2-1;
   const wave=Math.sin(4*u+k*.79);
   const roll=Math.pow(v,4);
   const A=a+u*width*(.63+.37*Math.sin(v*1.93))+.85*(1-v)+v*.1;
   const R=rad*(.1+.92*Math.pow(v,1.35))*(1-.32*u*u+.15*u+.075*wave*roll)+(3+17*t)*Math.sin(v*2.15);
   const Z= -108+v*(222-85*t)+Math.sin(Math.PI*v)*(45*t+12)-v*v*(53*u*u+17*u)+roll*(13*wave+7*Math.sin(u*7+k));
   vertices.push(R*Math.cos(A),R*Math.sin(A),Z);
   if(y&&x){
    const p=base+y*(N+1)+x;
    indices.push(p-N-2,p-1,p,p-N-2,p,p-N-1);
   }
  }
 }
}
return {vertices,indices};
}
export function createRose(T){
 const shape=roseGeometry(38,20),geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(shape.vertices,3));
 geometry.setIndex(shape.indices);geometry.computeVertexNormals();geometry.center();
 const mesh=new T.Mesh(geometry,new T.MeshPhysicalMaterial({color:0xd9dce1,metalness:.91,roughness:.245,side:T.DoubleSide,clearcoat:.4,clearcoatRoughness:.29}));
 mesh.scale.setScalar(.008);return mesh
}
export function createMachine(T,RoundedBoxGeometry){
 const group=new T.Group();
 const metal=(hex,r=.24,m=.96)=>new T.MeshPhysicalMaterial({color:hex,metalness:m,roughness:r,clearcoat:.34,clearcoatRoughness:.2});
 const shell=metal(0x28292d,.25,.72),rubber=metal(0x101114,.48,.06),silver=metal(0xd1d4dd,.22),black=metal(0x070709,.32,.5),steel=metal(0x94989c,.33),pearl=metal(0xf0f0ef,.22);
 const add=(geo,m,x=0,y=0,z=0)=>{const a=new T.Mesh(geo,m);a.position.set(x,y,z);group.add(a);return a};
 const box=(w,h,d,r,m,x,y,z)=>add(new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z);
 const cyl=(r,h,m,x,y,z,axis='z')=>{let mesh=add(new T.CylinderGeometry(r,r,h,40),m,x,y,z);if(axis==='z')mesh.rotation.x=Math.PI/2;if(axis==='x')mesh.rotation.z=Math.PI/2;return mesh};
 const band=(y,rx,rz,r,m)=>{const ring=add(new T.TorusGeometry(1,r/rx,8,72),m,0,y,0);ring.rotation.x=Math.PI/2;ring.scale.set(rx,rz,rx);return ring};
 function loft(profile,material){
  const pos=[],ix=[],N=72;
  profile.forEach(([y,x,z],j)=>{for(let k=0;k<N;k++){
    let a=k/N*Math.PI*2;pos.push(Math.sin(a)*x,y,Math.cos(a)*z);
    if(j){let l=j*N+k,n=j*N+(k+1)%N;ix.push(l-N,n-N,l,l,n-N,n)}
  }});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();material.side=T.DoubleSide;return add(geo,material)
 }
 loft([[-2.2,.03,.03],[-2.19,.27,.25],[-2.15,.385,.34],[-2.09,.431,.37],[-2,.441,.38],[-1.85,.448,.383],[-.65,.428,.373],[-.4,.433,.38],[-.18,.46,.39],[.25,.515,.428],[.62,.592,.456],[1.04,.63,.461],[1.27,.625,.43],[1.45,.572,.372],[1.59,.528,.337],[1.65,.49,.28],[1.66,.08,.08]],shell);
 loft([[-2.18,.33,.31],[-2.13,.425,.369],[-2.08,.446,.38],[-1.96,.449,.391]],silver);
 loft([[-1.94,.449,.39],[-1.89,.46,.395],[-.71,.442,.384],[-.66,.439,.381]],rubber);
 for(let i=0;i<32;i++)band(-1.9+i*.038,.46-i*.0005,.396-i*.00037,.008,black);
 for(let [y,rx,rz,th,mat] of [[-1.955,.446,.39,.021,black],[-.65,.439,.388,.024,silver],[-.575,.435,.387,.01,steel],[1.36,.615,.412,.018,silver],[1.585,.54,.34,.024,black]])band(y,rx,rz,th,mat);
 loft([[1.38,.615,.41],[1.51,.573,.372],[1.59,.54,.34]],silver);
 box(.84,.24,.52,.06,steel,0,1.69,0);
 box(1.33,.235,.42,.055,black,0,1.813,.015);
 box(1.49,.31,.112,.032,silver,0,1.97,-.15);
 box(1.4,.258,.115,.033,steel,0,1.955,.021);
 box(1.32,.204,.069,.021,pearl,0,1.932,.114);
 const teeth=new T.InstancedMesh(new T.BoxGeometry(.036,.235,.088),silver,25);
 const matrix=new T.Matrix4();for(let i=0;i<25;i++)teeth.setMatrixAt(i,matrix.makeTranslation((i-12)*.0592,2.185,-.15));group.add(teeth);
 const fine=new T.InstancedMesh(new T.BoxGeometry(.032,.184,.078),steel,24);for(let i=0;i<24;i++)fine.setMatrixAt(i,matrix.makeTranslation((i-11.5)*.056,2.136,.012));group.add(fine);
 for(let x of [-.426,.426]){cyl(.068,.03,black,x,1.94,.157);cyl(.053,.038,silver,x,1.94,.16);box(.071,.011,.008,.003,rubber,x,1.94,.183).rotation.z=.76}
 cyl(.145,.185,steel,-.64,1.109,.01,'x');cyl(.104,.04,silver,-.743,1.109,.01,'x');
 const lever=box(.104,.61,.112,.042,silver,-.736,.886,.09);lever.rotation.x=-.3;
 box(.16,.18,.23,.051,shell,-.74,.61,.166).rotation.x=-.3;
 cyl(.152,.028,silver,0,.048,.419);cyl(.13,.035,rubber,0,.048,.427);
 const power=add(new T.TorusGeometry(.064,.008,6,40,Math.PI*1.56),pearl,0,.048,.446);
 power.rotation.z=2.26;box(.014,.073,.014,.006,pearl,0,.101,.446);
 const led=new T.MeshBasicMaterial({color:0xe4f6ff});box(.045,.018,.025,.008,led,0,-.309,.39);
 add(new T.TorusGeometry(.137,.024,12,42),steel,0,-2.25,0);
 const tex=document.createElement('canvas');tex.width=512;tex.height=400;
 const ctx=tex.getContext('2d');ctx.fillStyle='#eeeeef';ctx.textAlign='center';ctx.font='500 188px Georgia';ctx.fillText('GR',256,198);ctx.font='bold 27px Arial';ctx.fillText('G E N T L E M A N   R O S E',256,280);ctx.font='23px monospace';ctx.fillText('P L A T I N U M    /    0 1',256,350);
 const label=new T.CanvasTexture(tex);label.colorSpace=T.SRGBColorSpace;
 const face=add(new T.PlaneGeometry(.821,.645,36,14),new T.MeshBasicMaterial({map:label,transparent:true,depthWrite:false}),0,.86,0);
 const pt=face.geometry.attributes.position;
 for(let i=0;i<pt.count;i++){let x=pt.getX(i),y=pt.getY(i),r=.61+.05*y;pt.setXYZ(i,r*Math.sin(x/r),y,(.469-Math.max(0,y-.21)*.17+Math.min(0,y)*.032)*Math.cos(x/r))}
 return group;
}