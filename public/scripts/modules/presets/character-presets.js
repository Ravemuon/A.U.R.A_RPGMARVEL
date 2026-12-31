/* Imagens predefinidas locais para retratos. Registros pessoais nunca são sobrescritos. */
(function(){
  const $=s=>document.querySelector(s);
  const PRESETS={
    unknown:['Personagem desconhecido','unknown'],neutral:['Silhueta neutra','neutral'],masculine:['Silhueta masculina','masculine'],feminine:['Silhueta feminina','feminine'],nonhuman:['Personagem não humano','nonhuman'],alien:['Alienígena','alien'],android:['Androide','android'],mutant:['Mutante','mutant'],supernatural:['Entidade sobrenatural','supernatural'],creature:['Criatura','creature'],kaiju:['Kaiju','kaiju']
  };
  const path=key=>`/assets/presets/avatar-${PRESETS[key]?PRESETS[key][1]:'unknown'}.svg`;
  const makeId=()=>typeof uid==='function'?uid():`preset-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
  function ensure(c){
    if(!Array.isArray(c.gallery))c.gallery=[];
    const presetKey=PRESETS[c.portraitPreset]?c.portraitPreset:'unknown';
    c.portraitPreset=presetKey;
    let entry=c.gallery.find(x=>x&&x.presetKey&&x.kind==='Retrato');
    if(!entry){
      entry={id:makeId(),src:path(presetKey),kind:'Retrato',caption:`Retrato predefinido · ${PRESETS[presetKey][0]}`,costumeId:'',presetKey,source:'A.U.R.A. · biblioteca local'};
      c.gallery.push(entry);
    }else{
      entry.src=path(presetKey);entry.presetKey=presetKey;
      if(!entry.caption||String(entry.caption).startsWith('Retrato predefinido'))entry.caption=`Retrato predefinido · ${PRESETS[presetKey][0]}`;
    }
    return entry;
  }
  function preview(){
    const sel=$('#auraAvatarPresetSelect'),box=$('#auraAvatarPresetPreview');if(!sel||!box)return;
    const key=PRESETS[sel.value]?sel.value:'unknown';box.innerHTML=`<img src="${path(key)}" alt="Prévia: ${PRESETS[key][0]}">`;
  }
  function apply(){
    const c=active();if(!c)return;
    const key=PRESETS[$('#auraAvatarPresetSelect')?.value]?$('#auraAvatarPresetSelect').value:'unknown';
    c.portraitPreset=key;
    if(!Array.isArray(c.gallery))c.gallery=[];
    const current=c.gallery.find(x=>x&&x.presetKey&&x.kind==='Retrato');
    if(current){current.src=path(key);current.presetKey=key;current.caption=`Retrato predefinido · ${PRESETS[key][0]}`;}
    else c.gallery.push({id:makeId(),src:path(key),kind:'Retrato',caption:`Retrato predefinido · ${PRESETS[key][0]}`,costumeId:'',presetKey:key,source:'A.U.R.A. · biblioteca local'});
    save();if(typeof renderIdentity==='function')renderIdentity();preview();
  }
  function setForActive(){
    const c=active();if(!c)return;
    const before=JSON.stringify(c.gallery||[]);ensure(c);
    if(before!==JSON.stringify(c.gallery||[]))save();
    const sel=$('#auraAvatarPresetSelect');if(sel)sel.value=c.portraitPreset||'unknown';preview();
  }
  // Migração aditiva e idempotente para fichas antigas e novas.
  let changed=false;
  (db?.characters||[]).forEach(c=>{const before=JSON.stringify([c.portraitPreset,c.gallery]);ensure(c);if(before!==JSON.stringify([c.portraitPreset,c.gallery]))changed=true;});
  if(changed)save();
  $('#auraAvatarPresetSelect')?.addEventListener('change',preview);
  $('#applyAvatarPreset')?.addEventListener('click',apply);
  $('#resetAvatarPreset')?.addEventListener('click',()=>{const sel=$('#auraAvatarPresetSelect');if(sel)sel.value='unknown';apply();});
  $('#characterSelect')?.addEventListener('change',()=>setTimeout(setForActive,0));
  $('#newCharacter')?.addEventListener('click',()=>setTimeout(()=>{const c=active();if(c){ensure(c);save();if(typeof renderIdentity==='function')renderIdentity();}setForActive();},0));
  $('#duplicateCharacter')?.addEventListener('click',()=>setTimeout(setForActive,0));
  document.addEventListener('characterchange',setForActive);
  setForActive();
})();
