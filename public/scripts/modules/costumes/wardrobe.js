/* Guarda-roupa: predefinições visuais, traje-base e intercâmbio de JSON. */
(function(){
  const $=s=>document.querySelector(s);
  const makeId=()=>typeof uid==='function'?uid():`suit-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  const presetPath=key=>`/assets/presets/costume-${key}.svg`;
  const PRESET_TO_CATEGORY={casual:'casual',social:'social',uniform:'uniform',armor:'armor',tactical:'tactical',heroic:'heroic',combat:'combat',space:'space',improvised:'improvised',custom:'custom'};
  function normalize(s){
    const item={...s,id:s.id||makeId(),name:String(s.name||'Traje importado'),category:s.category||'custom',status:s.status||((s.equipped)?'equipped':'available'),effectsClassification:s.effectsClassification||'manual-narrator-validation',attributeBonuses:{...(s.attributeBonuses||{})}};
    if(!item.image){const preset=item.category==='everyday'?'casual':(PRESET_TO_CATEGORY[item.category]?item.category:'custom');item.image=presetPath(preset);item.presetKey=item.presetKey||preset;}
    if(item.equipped)item.status='equipped';
    else if(item.status==='equipped')item.status='available';
    return item;
  }
  function ensureEveryday(c){
    if(!Array.isArray(c.costumes))c.costumes=[];
    c.costumes=c.costumes.map(normalize);
    const existing=c.costumes.find(s=>s.isBaseEveryday||s.category==='everyday'||String(s.name||'').toLowerCase().includes('everyday clothing')||String(s.name||'').toLowerCase()==='roupa comum');
    const currentlyEquipped=c.costumes.some(s=>s.equipped);
    if(!existing){
      c.costumes.unshift({id:makeId(),name:'Roupa comum / Everyday Clothing',category:'everyday',status:currentlyEquipped?'available':'equipped',isBaseEveryday:true,image:presetPath('casual'),presetKey:'casual',material:'Vestuário cotidiano',maker:'Vestuário pessoal',resistances:'',limitations:'Sem proteção especial presumida.',tech:'',description:'Vestimenta comum inicial. Representação visual genérica; não concede bônus, proteção ou resistência automaticamente.',bonusEnabled:false,approved:false,equipped:!currentlyEquipped,attributeBonuses:{Melee:0,Agility:0,Resilience:0,Vigilance:0,Ego:0,Logic:0},healthMax:0,focusMax:0,damageReduction:0,speed:0,initiative:0,focusReduction:0,effectsClassification:'narrative-only'});
    }else{
      existing.isBaseEveryday=true;
      if(!existing.category)existing.category='everyday';
      if(!existing.image)existing.image=presetPath('casual');
      if(!existing.name)existing.name='Roupa comum / Everyday Clothing';
      if(!currentlyEquipped&&!c.costumes.some(s=>s.equipped)){existing.equipped=true;existing.status='equipped';}
    }
    c.costumes.forEach(s=>{if(s.equipped)s.status='equipped';else if(s.status==='equipped')s.status='available';});
  }
  function persist(){
    const c=active();if(!c)return;
    c.costumes=(c.costumes||[]).map(normalize);
    save();
    if(typeof renderIdentity==='function')renderIdentity();
    if(typeof renderDerived==='function')renderDerived();
    if(typeof renderPlay==='function')renderPlay();
    if(typeof renderCampaign==='function')renderCampaign();
  }
  function exportData(list){
    const payload={format:'AURA_COSTUMES',version:1,exportedAt:new Date().toISOString(),costumes:list.map(x=>({...x,attributeBonuses:{...(x.attributeBonuses||{})}}))};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=`aura-trajes-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function exportOne(id){const c=active(),s=(c.costumes||[]).find(x=>x.id===id);if(!s)return;exportData([s]);}
  function importPayload(payload){
    let list=[];
    if(Array.isArray(payload))list=payload;
    else if(Array.isArray(payload?.costumes))list=payload.costumes;
    else if(payload?.costume&&typeof payload.costume==='object')list=[payload.costume];
    else if(payload&&typeof payload==='object'&&payload.name)list=[payload];
    if(!list.length)throw new Error('O JSON não contém um traje ou uma coleção de trajes reconhecível.');
    list=list.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)&&String(x.name||'').trim());
    if(!list.length)throw new Error('Nenhum traje válido foi encontrado.');
    const c=active();if(!c)throw new Error('Nenhum personagem ativo.');
    const existingById=new Map((c.costumes||[]).map(x=>[String(x.id),x]));
    let updated=0,added=0;
    for(const raw of list){
      const item=normalize(raw),collision=existingById.get(String(item.id));
      const nameMatch=(c.costumes||[]).find(x=>String(x.name||'').trim().toLowerCase()===item.name.trim().toLowerCase());
      const matched=collision||nameMatch;
      if(matched){
        const replace=confirm(`O traje “${item.name}” já existe.\n\nOK: atualizar o registro existente.\nCancelar: importar como novo traje.`);
        if(replace){const index=c.costumes.findIndex(x=>x.id===matched.id);item.id=matched.id;item.equipped=!!matched.equipped;c.costumes[index]={...matched,...item};updated++;continue;}
        item.id=makeId();item.equipped=false;item.status=item.status==='equipped'?'available':item.status;
      }
      c.costumes.push(item);added++;
    }
    persist();alert(`Importação concluída.\nNovos trajes: ${added}\nAtualizados: ${updated}\nO conteúdo original do arquivo não foi alterado.`);
  }
  // Migração idempotente. Cada personagem recebe apenas o traje-base que estiver faltando.
  let changed=false;
  (db?.characters||[]).forEach(c=>{const before=JSON.stringify(c.costumes||[]);ensureEveryday(c);if(before!==JSON.stringify(c.costumes||[]))changed=true;});
  if(changed)save();

  $('#costumePreset')?.addEventListener('change',e=>{
    const key=e.target.value;if(!key)return;
    const image=$('#costumeImage');if(image)image.value=presetPath(key);
    const category=$('#costumeCategory');if(category)category.value=PRESET_TO_CATEGORY[key]||'custom';
    const name=$('#costumeName');if(name&&!name.value.trim())name.value=({casual:'Roupa casual',social:'Roupa social',uniform:'Uniforme',armor:'Armadura tecnológica',tactical:'Traje tático',heroic:'Traje heroico',combat:'Traje de combate',space:'Traje espacial',improvised:'Traje improvisado',custom:'Traje personalizado'})[key]||'Traje personalizado';
  });
  $('#exportCostumes')?.addEventListener('click',()=>{const c=active();if(!c?.costumes?.length)return alert('Este personagem ainda não possui trajes para exportar.');exportData(c.costumes);});
  $('#importCostumes')?.addEventListener('click',()=>$('#costumeImportFile')?.click());
  $('#costumeImportFile')?.addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{if(file.size>10*1024*1024)throw new Error('O arquivo ultrapassa 10 MB.');importPayload(JSON.parse(await file.text()));}
    catch(err){alert(`Não foi possível importar os trajes: ${err.message||'JSON inválido'}`);}
    finally{e.target.value='';}
  });
  $('#costumeList')?.addEventListener('click',e=>{
    const exp=e.target.closest('[data-export-suit]');if(exp){exportOne(exp.dataset.exportSuit);return;}
    const equip=e.target.closest('[data-equip-suit]');if(equip)setTimeout(()=>{const c=active();if(!c)return;c.costumes.forEach(s=>{s.status=s.equipped?'equipped':(s.status==='equipped'?'available':s.status);});save();if(typeof renderIdentity==='function')renderIdentity();},0);
  });
  // Um registro indisponível não pode ser vestido sem ser explicitamente reclassificado.
  document.addEventListener('click',e=>{
    const equip=e.target.closest('[data-equip-suit]');if(!equip)return;
    const s=(active()?.costumes||[]).find(x=>x.id===equip.dataset.equipSuit);
    if(s?.status==='unavailable'){e.preventDefault();e.stopImmediatePropagation();alert('Este traje está marcado como indisponível. Edite seu estado antes de equipá-lo.');}
  },true);
  $('#characterSelect')?.addEventListener('change',()=>setTimeout(()=>{const c=active();if(!c)return;const before=JSON.stringify(c.costumes||[]);ensureEveryday(c);if(before!==JSON.stringify(c.costumes||[]))save();},0));
  $('#newCharacter')?.addEventListener('click',()=>setTimeout(()=>{const c=active();if(c){ensureEveryday(c);save();if(typeof renderIdentity==='function')renderIdentity();if(typeof renderCampaign==='function')renderCampaign();}},0));
  $('#duplicateCharacter')?.addEventListener('click',()=>setTimeout(()=>{const c=active();if(c){ensureEveryday(c);save();}},0));
  document.addEventListener('characterchange',()=>{const c=active();if(!c)return;const before=JSON.stringify(c.costumes||[]);ensureEveryday(c);if(before!==JSON.stringify(c.costumes||[]))save();});
  if(typeof renderIdentity==='function')renderIdentity();
})();
