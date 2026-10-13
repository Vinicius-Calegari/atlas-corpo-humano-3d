import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {JSDOM, VirtualConsole} from 'jsdom';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const code=await fs.readFile(path.join(root,'dist/viewer.js'),'utf8');

// Execute the shipped bundle, including Draco's module-level URLs. Stop only
// when it reaches WebGL: this test needs no GPU and does not fake 3D rendering.
for(const prefix of ['/', '/atlas-corpo-humano-3d/']){
 for(const page of ['index.html','female.html']){
  const html=await fs.readFile(path.join(root,'dist',page),'utf8');
  const url='https://atlas.example'+prefix+page;
  const dom=new JSDOM(html,{url,runScripts:'outside-only',virtualConsole:new VirtualConsole()});
  try{
   const script=dom.window.document.querySelector('script[src*="viewer.js"]');
   assert.equal(script.type,'module','The viewer must load as an ES module.');
   let contextRequests=0;
   dom.window.HTMLCanvasElement.prototype.getContext=()=>{
    contextRequests++;
    throw new Error('WebGL deliberately unavailable in this startup test.');
   };
   const entry=new vm.SourceTextModule(code,{
    context:dom.getInternalVMContext(),
    identifier:script.src,
    initializeImportMeta(meta){meta.url=script.src;}
   });
   await entry.link(()=>{throw new Error('The viewer bundle must be self-contained.');});
   await entry.evaluate();
   await new Promise(resolve=>setImmediate(resolve));
   assert.equal(dom.window.__atlasBootStarted,true);
   assert(contextRequests>0,'Startup must reach the WebGL renderer.');
   assert(dom.window.document.querySelectorAll('[data-system]').length>0);
   assert(dom.window.document.querySelector('#viewport .screenError'),'Missing WebGL must show its specific fallback.');
   assert(!dom.window.document.getElementById('status').textContent.includes('Invalid URL'));
   const landmarkToggle=dom.window.document.getElementById('landmarkToggle'),landmarkLayer=dom.window.document.querySelector('#viewport .landmarkLayer');
   assert(landmarkToggle&&landmarkLayer,'Both shipped bases must contain the anatomical marker controls.');
   assert.equal(landmarkToggle.getAttribute('aria-pressed'),'true');landmarkToggle.click();
   assert.equal(landmarkToggle.getAttribute('aria-pressed'),'false');assert(landmarkLayer.hidden);assert.equal(dom.window.getComputedStyle(landmarkLayer).display,'none');
   landmarkToggle.click();assert.equal(landmarkToggle.getAttribute('aria-pressed'),'true');assert(!landmarkLayer.hidden);
   const input=dom.window.document.getElementById('search');
   input.focus();input.value=page==='index.html'?'femr':'utreo';
   input.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
   await new Promise(resolve=>setTimeout(resolve,120));
   assert.equal(input.getAttribute('aria-expanded'),'true','The shipped viewer must suggest structures while typing.');
   const options=dom.window.document.querySelectorAll('#searchSuggestions [role="option"]');
   assert(options.length>0&&options.length<=6);
   assert.match(options[0].textContent,page==='index.html'?/fêmur/i:/útero/i);
   input.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
   assert.equal(input.getAttribute('aria-activedescendant'),options[0].id);
   input.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
   assert.equal(input.getAttribute('aria-expanded'),'false');
   console.log('Inicialização verificada: '+prefix+page);
  }finally{dom.window.close();}
 }
}
