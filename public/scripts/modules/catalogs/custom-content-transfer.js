/* Intercâmbio de conteúdo personalizado do personagem ativo. Importação aditiva e compatível. */
(function(){
  const $=s=>document.querySelector(s);
  const arrayKeys=['customPowers','customTraitRecords','customTagLibrary','customOrigins','customOccupations'];
  const stringKeys=['customTraits','customTags'];
  const makeId=()=>typeof uid==='function'?uid():`custom-${Date.now()}-${Math.random().toString(36).slice(2,9)}`;
  const stamp=()=>new Date().toISOString();
  function current(){return typeof active==='function'?active():null;}
  function download(payload){
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=`aura-conteudo-personalizado-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function snapshot(c){
    const custom={};
    for(const k of [...arrayKeys,...stringKeys])custom[k]=Array.isArray(c[k])?JSON.parse(JSON.stringify(c[k])):[];
    custom.tagPassives=c.tagPassives&&typeof c.tagPassives==='object'?{...c.tagPassives}:{};
    custom.skillPassives=Array.isArray(c.skillPassives)?JSON.parse(JSON.stringify(c.skillPassives)):[];
    return {format:'AURA_CUSTOM_CONTENT',version:1,exportedAt:stamp(),sourceCharacter:{id:c.id||'',name:c.codename||c.realName||''},custom};
  }
  function importContent(payload){
    const incoming=payload?.custom&&typeof payload.custom==='object'?payload.custom:payload;
    if(!incoming||typeof incoming!=='object'||Array.isArray(incoming))throw new Error('O JSON não contém um pacote reconhecível de conteúdo personalizado.');
    const c=current();if(!c)throw new Error('Nenhum personagem está ativo.');
    let added=0,updated=0,skipped=0;
    for(const key of arrayKeys){
      const rows=Array.isArray(incoming[key])?incoming[key]:[];
      if(!Array.isArray(c[key]))c[key]=[];
      for(const raw of rows){
        if(!raw||typeof raw!=='object'||Array.isArray(raw)||!String(raw.name||'').trim()){skipped++;continue;}
        const item={...raw,id:raw.id||makeId(),name:String(raw.name).trim()};
        const byId=item.id?c[key].find(x=>String(x.id)===String(item.id)):null;
        const byName=c[key].find(x=>String(x.name||'').trim().toLocaleLowerCase('pt-BR')===item.name.toLocaleLowerCase('pt-BR'));
        const match=byId||byName;
        if(match){
          if(confirm(`“${item.name}” já existe em ${key}.\n\nOK: atualizar preservando o ID existente.\nCancelar: importar como novo registro.`)){
            const index=c[key].indexOf(match);c[key][index]={...match,...item,id:match.id};updated++;
          }else{item.id=makeId();c[key].push(item);added++;}
        }else{c[key].push(item);added++;}
      }
    }
    for(const key of stringKeys){
      if(!Array.isArray(c[key]))c[key]=[];
      const rows=Array.isArray(incoming[key])?incoming[key]:[];
      for(const value of rows){const name=String(value||'').trim();if(!name){skipped++;continue;}if(c[key].some(x=>String(x).toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR'))){continue;}c[key].push(name);added++;}
    }
    if(incoming.tagPassives&&typeof incoming.tagPassives==='object'&&!Array.isArray(incoming.tagPassives)){
      c.tagPassives=c.tagPassives&&typeof c.tagPassives==='object'?c.tagPassives:{};
      Object.entries(incoming.tagPassives).forEach(([name,value])=>{if(!Object.prototype.hasOwnProperty.call(c.tagPassives,name))c.tagPassives[name]=value;else if(c.tagPassives[name]!==value){if(confirm(`A anotação de Tag “${name}” já existe. Atualizar?`))c.tagPassives[name]=value;else skipped++;}});
    }
    if(Array.isArray(incoming.skillPassives)){
      if(!Array.isArray(c.skillPassives))c.skillPassives=[];
      for(const raw of incoming.skillPassives){if(!raw||typeof raw!=='object'||!String(raw.name||'').trim()){skipped++;continue;}
        const match=c.skillPassives.find(x=>(raw.id&&x.id===raw.id)||String(x.name||'').toLowerCase()===String(raw.name).toLowerCase());
        const item={...raw,id:raw.id||makeId()};
        if(match){if(confirm(`O Traço anotado “${item.name}” já existe. Atualizar?`)){Object.assign(match,item,{id:match.id});updated++;}else skipped++;}
        else{c.skillPassives.push(item);added++;}
      }
    }
    if(typeof save==='function')save();
    if(typeof catalogFill==='function')catalogFill();
    if(typeof renderAll==='function')renderAll();
    if(typeof renderLab==='function')renderLab();
    alert(`Importação concluída.\nRegistros adicionados: ${added}\nRegistros atualizados: ${updated}\nRegistros ignorados: ${skipped}\n\nO catálogo oficial e os demais personagens não foram alterados.`);
  }
  $('#auraExportCustomContent')?.addEventListener('click',()=>{const c=current();if(!c)return alert('Selecione um personagem.');download(snapshot(c));});
  $('#auraImportCustomContent')?.addEventListener('click',()=>$('#auraImportCustomContentFile')?.click());
  $('#auraImportCustomContentFile')?.addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{if(file.size>15*1024*1024)throw new Error('O arquivo ultrapassa 15 MB.');importContent(JSON.parse(await file.text()));}
    catch(err){alert(`Não foi possível importar o conteúdo: ${err.message||'JSON inválido'}. Nenhum arquivo foi alterado.`);}
    finally{e.target.value='';}
  });
})();
