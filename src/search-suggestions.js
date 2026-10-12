const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function createSearchSuggestions({input,listbox,onQueryChange,onSelect,categoryText}){
 let items=[],active=-1,timer=null,dismissed=false;
 const close=()=>{listbox.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');};
 const open=()=>{
  if(!items.length||!input.value.trim()||dismissed||input.ownerDocument.activeElement!==input)return;
  listbox.hidden=false;input.setAttribute('aria-expanded','true');
 };
 const flush=()=>{if(timer!==null){clearTimeout(timer);timer=null;onQueryChange();}};
 const choose=index=>{
  const part=items[index];if(!part)return;
  input.value=part.name;dismissed=true;active=-1;
  onQueryChange();close();onSelect(part.id);
 };
 const update=matches=>{
  items=matches.slice(0,6).map(m=>m.part);active=-1;
  input.removeAttribute('aria-activedescendant');
  listbox.innerHTML=items.map((p,i)=>'<button type="button" role="option" aria-selected="false" tabindex="-1" id="search-option-'+i+'" data-suggestion="'+i+'">'+escapeHTML(p.name)+'<small>'+escapeHTML(categoryText(p))+'</small></button>').join('');
  close();open();
 };
 const handleInput=event=>{
  if(event?.isComposing)return;
  dismissed=false;close();clearTimeout(timer);
  timer=setTimeout(()=>{timer=null;onQueryChange();},90);
 };
 input.addEventListener('input',handleInput);
 input.addEventListener('compositionend',handleInput);
 input.addEventListener('focus',()=>{dismissed=false;open();});
 input.addEventListener('blur',close);
 input.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(event.key==='Escape'){flush();dismissed=true;close();return;}
  if(!['ArrowDown','ArrowUp','Enter'].includes(event.key))return;
  flush();
  if(!items.length||!input.value.trim())return;
  if(event.key==='Enter'){
   if(listbox.hidden)return;
   event.preventDefault();choose(active<0?0:active);return;
  }
  event.preventDefault();dismissed=false;open();
  active=event.key==='ArrowDown'?(active+1)%items.length:(active<0?items.length-1:(active-1+items.length)%items.length);
  [...listbox.children].forEach((option,i)=>option.setAttribute('aria-selected',String(i===active)));
  const option=listbox.children[active];input.setAttribute('aria-activedescendant',option.id);
  option.scrollIntoView?.({block:'nearest'});
 });
 listbox.addEventListener('pointerdown',event=>{if(event.target.closest('[data-suggestion]'))event.preventDefault();});
 listbox.addEventListener('click',event=>{
  const option=event.target.closest('[data-suggestion]');if(option)choose(Number(option.dataset.suggestion));
 });
 return {update,close};
}
