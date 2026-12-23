// Acabamento realista por tecido e iluminação de estúdio, usados pelo atlas e pela odontologia.
// Os modelos não têm textura nem UV: o relevo e a variação de cor são calculados no shader,
// em coordenadas do corpo (metros). A geometria não muda.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export const HIGHLIGHT=0x17a3a0;

// color/tone: cor base e variação; freq: repetições por metro; fibre: 1 = riscos ao longo da peça
const t=(color,tone,o={})=>({color,tone,roughness:.55,clearcoat:0,clearcoatRoughness:.4,freq:300,fibre:0,mix:.45,bump:.35,rim:.05,opacity:1,...o});
export const TISSUES={
 muscle:t('#8c2b25','#c2625a',{roughness:.5,clearcoat:.25,freq:520,fibre:1,mix:.7,bump:.8,rim:.09}),
 tendon:t('#d9cdb4','#f4eee0',{roughness:.36,clearcoat:.45,freq:800,fibre:1,mix:.8,bump:.5}),
 fascia:t('#cfc4b6','#f1ebe1',{roughness:.4,clearcoat:.4,freq:300,fibre:1,mix:.7,bump:.3,opacity:.3}),
 ligament:t('#cfc4a6','#efe9d6',{roughness:.4,clearcoat:.35,freq:650,fibre:1,mix:.75,bump:.6}),
 capsule:t('#b7a0a2','#d8cbc4',{roughness:.45,clearcoat:.35,freq:260,bump:.3}),
 bursa:t('#98b8ba','#cfe0dc',{roughness:.2,clearcoat:.8,freq:120,bump:.1,opacity:.72}),
 cartilage:t('#aebdb8','#d5dfd8',{roughness:.3,clearcoat:.6,freq:180,mix:.35,bump:.12}),
 bone:t('#d2bd93','#a98d63',{roughness:.6,clearcoat:.08,freq:420,mix:.5,bump:.22,rim:.03}),
 suture:t('#86745b','#b7a382',{roughness:.7,freq:600}),
 enamel:t('#ece6d3','#d8cdb0',{roughness:.2,clearcoat:.9,clearcoatRoughness:.15,freq:250,mix:.3,bump:.08}),
 dentin:t('#d2b584','#b8975f',{roughness:.48,freq:300,bump:.2}),
 artery:t('#9c1c1a','#c4403a',{roughness:.3,clearcoat:.7,clearcoatRoughness:.22,freq:260,mix:.35,bump:.15,rim:.1}),
 vein:t('#27397f','#45589f',{roughness:.32,clearcoat:.65,clearcoatRoughness:.24,freq:260,mix:.35,bump:.15,rim:.1}),
 pulmonaryArtery:t('#453788','#6355a8',{roughness:.32,clearcoat:.65,freq:260,mix:.35,bump:.15}),
 pulmonaryVein:t('#9a2b36','#bd4b55',{roughness:.32,clearcoat:.65,freq:260,mix:.35,bump:.15}),
 nerve:t('#d5ad58','#f0d794',{roughness:.45,clearcoat:.35,freq:900,fibre:1,mix:.65,bump:.45}),
 brain:t('#bd827b','#94565a',{roughness:.4,clearcoat:.55,freq:190,mix:.45,bump:.4,rim:.08}),
 whiteMatter:t('#ddd0bf','#c3b19c',{roughness:.45,clearcoat:.4,freq:200}),
 cerebellum:t('#9c655c','#754641',{roughness:.45,clearcoat:.45,freq:420,bump:.6}),
 lung:t('#b06a70','#7a4552',{roughness:.52,clearcoat:.3,freq:230,mix:.7,bump:.7,rim:.08}),
 gland:t('#b98a5c','#d9b283',{roughness:.42,clearcoat:.45,freq:200,mix:.65,bump:.8}),
 mucosa:t('#a94a55','#c97178',{roughness:.3,clearcoat:.75,freq:220,bump:.35,rim:.1}),
 intestine:t('#b86b61','#d5968a',{roughness:.34,clearcoat:.65,freq:200,bump:.3,rim:.1}),
 liver:t('#571f17','#7a3424',{roughness:.3,clearcoat:.7,freq:320,mix:.4,bump:.2,rim:.08}),
 gallbladder:t('#39531f','#5c7430',{roughness:.26,clearcoat:.8,freq:200,bump:.15}),
 peritoneum:t('#bd8458','#dcb08a',{roughness:.3,clearcoat:.7,freq:180,bump:.2,opacity:.6}),
 fat:t('#d3ac52','#f0d58c',{roughness:.4,clearcoat:.45,freq:150,mix:.7,bump:1}),
 ductus:t('#cbbdac','#e7dccd',{roughness:.4,clearcoat:.4,freq:300}),
 bronchus:t('#b9a0a4','#dbcac6',{roughness:.4,clearcoat:.45,freq:240,bump:.4}),
 skin:t('#bd8a70','#a56d5a',{roughness:.52,clearcoat:.12,clearcoatRoughness:.55,freq:760,mix:.55,bump:.3,rim:.12}),
 hair:t('#2e211a','#5a4231',{roughness:.62,freq:900,fibre:1,mix:.8,bump:.7}),
 kidney:t('#7e352b','#9d5044',{roughness:.34,clearcoat:.6,freq:340,mix:.45,bump:.25,rim:.08}),
 spleen:t('#62263a','#80394a',{roughness:.34,clearcoat:.6,freq:300,bump:.3,rim:.08}),
 uterus:t('#a9555c','#c47b7c',{roughness:.38,clearcoat:.55,freq:280,bump:.35,rim:.1}),
 ovary:t('#cfaea0','#b0857c',{roughness:.45,clearcoat:.4,freq:260,mix:.6,bump:.8}),
 areola:t('#96594a','#7c463a',{roughness:.55,freq:900,mix:.55,bump:.5}),
 generic:t(null,null,{roughness:.45,clearcoat:.3,freq:240,mix:.3,bump:.2})
};

const BY_MATERIAL=[
 [/^(internal rotator|trapezius|diaphragm)/i,'muscle'],[/^tendon/i,'tendon'],[/^fascia/i,'fascia'],[/^ligament/i,'ligament'],
 [/^articular capsule/i,'capsule'],[/^bursa/i,'bursa'],[/^cartilage/i,'cartilage'],[/^bone/i,'bone'],[/^suture/i,'suture'],
 [/^teeth-roots/i,'dentin'],[/^teeth/i,'enamel'],[/^pulmonary artery/i,'pulmonaryArtery'],[/^pulmonary vein/i,'pulmonaryVein'],
 [/^artery/i,'artery'],[/^vein/i,'vein'],[/^nerve/i,'nerve'],[/^(frontal lobe|brain)/i,'brain'],[/^white matter/i,'whiteMatter'],
 [/^cerebellum/i,'cerebellum'],[/^lung/i,'lung'],[/^gland\b/i,'gland'],[/^mucosa/i,'mucosa'],[/^intestine/i,'intestine'],
 [/^organ/i,'liver'],[/^gallbladder/i,'gallbladder'],[/^peritoneum/i,'peritoneum'],[/^fat/i,'fat'],[/^ductus/i,'ductus'],[/^bronch/i,'bronchus']
];

/** Escolhe o tecido pelo nome do material do modelo; sem nome, pelo sistema e pela estrutura. */
export function tissueOf(material,system,name=''){
 const label=material?.name||'';
 for(const [pattern,key] of BY_MATERIAL)if(pattern.test(label))return key;
 if(system==='skeletal')return /tooth|canine|premolar|incisor|molar/i.test(name)?'enamel':'bone';
 if(system==='muscular')return 'muscle';
 if(system==='nervous')return 'nerve';
 if(system==='cardiovascular')return /vein|venous|vena|sinus|veia/i.test(name)?'vein':'artery';
 if(system==='integumentary'||system==='regional'){
  if(/hair|cabelo|pêlo|sobrancelha|cílio/i.test(name))return 'hair';
  const c=material?.color;
  // Olhos e sobrancelhas do corpo feminino têm cor própria e ficam como estão.
  if(label===''&&c&&!isBlank(c)&&(c.r<.3||c.b>.6))return 'generic';
  if(/areola|nipple/i.test(name))return 'areola';
  if(/fat/i.test(name))return 'fat';
  if(/duct|sinus/i.test(name))return 'ductus';
  if(/ligament/i.test(name))return 'ligament';
  if(/lobe|gland/i.test(name))return 'gland';
  return 'skin';
 }
 // Peças sem cor no arquivo (órgãos da base feminina) recebem a cor do seu tecido.
 if(!label&&material?.color&&isBlank(material.color)){
  if(/ligament/i.test(name))return 'ligament';
  if(system==='reproductive')return /ovar/i.test(name)?'ovary':'uterus';
  if(system==='urinary')return /bladder|ureter|urethra/i.test(name)?'mucosa':'kidney';
  if(system==='lymphatic')return 'spleen';
  if(system==='digestive'){
   if(/gall|bile|cystic/i.test(name))return 'gallbladder';
   if(/pancrea/i.test(name))return 'gland';
   if(/liver|hepat/i.test(name))return 'liver';
   return /intestin|colon|col[io]c|caec|cecum|rect|ile|jejun|duoden|append|anal/i.test(name)?'intestine':'mucosa';
  }
 }
 return 'generic';
}
const isBlank=c=>c.r>.92&&c.g>.92&&c.b>.92;

const VERTEX_HEAD='attribute vec3 aAxis;\nvarying vec3 vTissuePos;\nvarying vec3 vTissueAxis;\n';
const VERTEX_BODY=`#include <begin_vertex>
vTissuePos=(modelMatrix*vec4(transformed,1.)).xyz;
vec3 ax=mat3(modelMatrix)*aAxis;
vTissueAxis=dot(ax,ax)>1e-12?normalize(ax):vec3(0.,1.,0.);`;
const FRAGMENT_HEAD=`varying vec3 vTissuePos;
varying vec3 vTissueAxis;
uniform vec3 uTone;
uniform float uFreq,uFibre,uMix,uBump,uRim;
float tHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float tNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(tHash(i),tHash(i+vec3(1,0,0)),f.x),mix(tHash(i+vec3(0,1,0)),tHash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(tHash(i+vec3(0,0,1)),tHash(i+vec3(1,0,1)),f.x),mix(tHash(i+vec3(0,1,1)),tHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float tissueHeight=0.;
`;
// Calculado antes da cor: fibras são ruído comprimido no eixo principal da peça.
const FRAGMENT_COLOR=`#include <color_fragment>
{
 vec3 p=vTissuePos;
 p-=uFibre*.93*vTissueAxis*dot(p,vTissueAxis);
 vec3 q=p*uFreq;
 float px=length(fwidth(q));
 float near=1.-smoothstep(.5,1.6,px);
 float fine=mix(.5,tNoise(q),near);
 float finer=mix(.5,tNoise(q*2.3+7.1),1.-smoothstep(.25,.8,px));
 float broad=tNoise(vTissuePos*uFreq*.085+3.7);
 float h=fine*.65+finer*.35;
 tissueHeight=h*near;
 diffuseColor.rgb=mix(diffuseColor.rgb,uTone,clamp((h-.45)*2.2+(broad-.5)*1.3,0.,1.)*uMix);
 diffuseColor.rgb*=.9+.2*broad;
}`;
const FRAGMENT_NORMAL=`#include <normal_fragment_maps>
{
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
 float fp=max(length(sx),length(sy));
 vec2 dh=vec2(dFdx(tissueHeight),dFdy(tissueHeight))*uBump/uFreq*.9;
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);
 float det=dot(sx,r1)*(gl_FrontFacing?1.:-1.);
 vec3 grad=sign(det)*(dh.x*r1+dh.y*r2);
 if(fp>0.)normal=normalize(abs(det)*normal-grad);
}`;
const FRAGMENT_RIM=`float tFacing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
outgoingLight+=diffuseColor.rgb*uRim*4.*tFacing*tFacing*tFacing;
#include <opaque_fragment>`;

/** Liga o shader de tecido a um material. Precisa ser refeito em cada cópia (clone não leva o shader). */
export function bindTissue(material){
 const profile=TISSUES[material.userData.tissue];if(!profile)return material;
 const tone=new THREE.Color(profile.tone||'#ffffff');
 if(!profile.tone)tone.copy(material.color).lerp(new THREE.Color('#ffffff'),.18);
 material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{uTone:{value:tone},uFreq:{value:profile.freq},uFibre:{value:profile.fibre},uMix:{value:profile.mix},uBump:{value:profile.bump},uRim:{value:profile.rim}});
  shader.vertexShader=VERTEX_HEAD+shader.vertexShader.replace('#include <begin_vertex>',VERTEX_BODY);
  shader.fragmentShader=FRAGMENT_HEAD+shader.fragmentShader.replace('#include <color_fragment>',FRAGMENT_COLOR).replace('#include <normal_fragment_maps>',FRAGMENT_NORMAL).replace('#include <opaque_fragment>',FRAGMENT_RIM);
 };
 material.customProgramCacheKey=()=>'atlas-tissue';
 return material;
}

export function cloneTissue(material){return bindTissue(material.clone());}

export function tissueMaterial(source,key){
 const profile=TISSUES[key]||TISSUES.generic;
 const material=new THREE.MeshPhysicalMaterial({
  name:source.name,
  color:profile.color?new THREE.Color(profile.color):source.color.clone(),
  roughness:profile.roughness,metalness:0,
  clearcoat:profile.clearcoat,clearcoatRoughness:profile.clearcoatRoughness,
  side:source.side,opacity:profile.opacity,transparent:profile.opacity<1,depthWrite:profile.opacity>=1
 });
 material.userData.tissue=key in TISSUES?key:'generic';
 return bindTissue(material);
}

/** Direção principal de cada peça (para as fibras), guardada por vértice em 3 bytes. */
export function addFibreAxis(geometry){
 if(geometry.attributes.aAxis||!geometry.attributes.position)return;
 const pos=geometry.attributes.position,n=pos.count,step=Math.max(1,Math.floor(n/600));
 let mx=0,my=0,mz=0,count=0;
 for(let i=0;i<n;i+=step){mx+=pos.getX(i);my+=pos.getY(i);mz+=pos.getZ(i);count++;}
 mx/=count;my/=count;mz/=count;
 let xx=0,xy=0,xz=0,yy=0,yz=0,zz=0;
 for(let i=0;i<n;i+=step){const x=pos.getX(i)-mx,y=pos.getY(i)-my,z=pos.getZ(i)-mz;xx+=x*x;xy+=x*y;xz+=x*z;yy+=y*y;yz+=y*z;zz+=z*z;}
 const v=new THREE.Vector3(.3,1,.2),m=new THREE.Matrix3().set(xx,xy,xz,xy,yy,yz,xz,yz,zz);
 for(let i=0;i<14;i++){v.applyMatrix3(m);if(v.lengthSq()===0){v.set(0,1,0);break;}v.normalize();}
 const data=new Int8Array(n*3),ax=Math.round(v.x*127),ay=Math.round(v.y*127),az=Math.round(v.z*127);
 for(let i=0;i<n;i++){data[i*3]=ax;data[i*3+1]=ay;data[i*3+2]=az;}
 geometry.setAttribute('aAxis',new THREE.BufferAttribute(data,3,true));
}

/** Reflexos de estúdio + luz principal quente, preenchimento frio e contorno por trás. */
export function lightStudio(renderer,scene){
 renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1;
 const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
 scene.environment=pmrem.fromScene(room,.04).texture;scene.environmentIntensity=.42;
 room.dispose();pmrem.dispose();
 scene.add(new THREE.HemisphereLight(0xdfe8f0,0x3a2a22,.45));
 const key=new THREE.DirectionalLight(0xfff0df,2.5);key.position.set(1.8,3.6,2.6);
 const fill=new THREE.DirectionalLight(0xc3d8ee,.55);fill.position.set(-3,1.4,1.8);
 const rim=new THREE.DirectionalLight(0xdcecff,1.9);rim.position.set(-1.6,2.2,-2.8);
 scene.add(key,fill,rim);
 return key;
}

/** Sombra suave no chão, sob os pés. */
export function groundShadow(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.45,'rgba(0,0,0,.28)');g.addColorStop(1,'rgba(0,0,0,0)');
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,.62),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));
 mesh.rotation.x=-Math.PI/2;mesh.name='chao';
 return mesh;
}
