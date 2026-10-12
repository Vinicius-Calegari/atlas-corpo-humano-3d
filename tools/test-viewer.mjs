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
   console.log('Inicialização verificada: '+prefix+page);
  }finally{dom.window.close();}
 }
}
