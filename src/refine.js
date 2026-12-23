// Sombreamento de contato nas reentrâncias (GTAO), aplicado só quando a imagem está parada.
import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

export function createRefiner(renderer,scene,camera){
 const size=renderer.getSize(new THREE.Vector2());
 const target=new THREE.WebGLRenderTarget(Math.max(1,size.x),Math.max(1,size.y),{type:THREE.HalfFloatType,samples:4});
 const composer=new EffectComposer(renderer,target);
 const ao=new GTAOPass(scene,camera,size.x,size.y);
 ao.updateGtaoMaterial({radius:.035,thickness:.03,distanceExponent:1.4,scale:1.2,samples:12});
 ao.updatePdMaterial({radius:6,samples:12});
 ao.blendIntensity=.95;
 // Peças transparentes (fáscia, pele em vista de órgãos, chão) não podem escurecer o que está atrás.
 const occlude=ao.render.bind(ao);
 ao.render=(...args)=>{const off=[];scene.traverseVisible(o=>{if(o.isMesh&&o.material?.transparent)off.push(o);});
  off.forEach(o=>{o.visible=false;});occlude(...args);off.forEach(o=>{o.visible=true;});};
 composer.setPixelRatio(renderer.getPixelRatio());
 composer.addPass(new RenderPass(scene,camera));composer.addPass(ao);composer.addPass(new OutputPass());
 return {
  setSize(w,h){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(w,h);},
  render(){composer.render();}
 };
}
