/* Catálogo de objetos comuns e edição aditiva do inventário. Itens são narrativos por padrão. */
(function(){
  const $=s=>document.querySelector(s);
  const ITEMS=[
    ['phone','Celular','Comunicação','Objetos pessoais','Telefone pessoal para comunicação e acesso a aplicativos.'],
    ['wallet','Carteira','Pessoal','Objetos pessoais','Carteira para documentos, cartões e dinheiro.'],
    ['keys','Chaves','Pessoal','Objetos pessoais','Chaves de residência, veículo ou armário.'],
    ['documents','Documentos pessoais','Pessoal','Objetos pessoais','Documentos de identificação e registros pessoais.'],
    ['backpack','Mochila','Suprimento','Objetos pessoais','Mochila para transporte de pertences.'],
    ['clothes','Roupas adicionais','Vestuário','Objetos pessoais','Peças de vestuário extras.'],
    ['laptop','Notebook','Tecnologia','Tecnologia','Computador portátil. Não concede acesso ou bônus automaticamente.'],
    ['tablet','Tablet','Tecnologia','Tecnologia','Dispositivo portátil de leitura e computação.'],
    ['flashlight','Lanterna','Ferramenta','Ferramentas','Lanterna portátil.'],
    ['toolkit','Kit de ferramentas','Ferramenta','Ferramentas','Conjunto de ferramentas manuais.'],
    ['medkit','Kit de primeiros socorros','Suprimento','Equipamentos médicos','Suprimentos básicos de primeiros socorros. Não substitui poderes ou regras de recuperação.'],
    ['communicator','Comunicador','Comunicação','Comunicação','Comunicador de curto ou longo alcance, conforme configuração da campanha.'],
    ['water','Garrafa de água','Consumível','Consumíveis','Recipiente reutilizável com água.'],
    ['snacks','Rações / lanches','Consumível','Consumíveis','Alimentos embalados para viagem.'],
    ['protective','Equipamento de proteção','Proteção','Proteção','Equipamento de proteção genérico. Estatísticas devem ser cadastradas e aprovadas pelo Narrador.'],
    ['camera','Câmera','Tecnologia','Tecnologia','Câmera fotográfica ou de vídeo.'],
    ['binoculars','Binóculos','Ferramenta','Ferramentas','Binóculos de observação.'],
    ['radio','Rádio portátil','Comunicação','Comunicação','Rádio portátil.'],
    ['medical-supplies','Suprimentos médicos','Suprimento','Equipamentos médicos','Materiais médicos adicionais, definidos pelo jogador.'],
    ['rope','Corda','Ferramenta','Ferramentas','Corda para escalada e usos narrativos.'],
    ['notebook','Caderno e caneta','Pessoal','Objetos pessoais','Material de anotação.'],
    ['field-kit','Kit de exploração','Suprimento','Recursos','Equipamentos diversos para exploração.']
  ];
  const typeFor={
    'Objetos pessoais':'Pessoal','Ferramentas':'Equipamento','Tecnologia':'Equipamento','Comunicação':'Equipamento','Equipamentos médicos':'Suprimento','Proteção':'Equipamento','Armas':'Equipamento','Recursos':'Suprimento','Consumíveis':'Suprimento','Itens especiais':'Relíquia / artefato','Outros':'Outro'
  };
  const escapeText=s=>typeof esc==='function'?esc(s):String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(){
    const host=$('#auraInventoryCatalogResults');if(!host)return;
    const q=($('#auraItemSearch')?.value||'').trim().toLowerCase(),category=$('#auraItemCategory')?.value||'';
    const filtered=ITEMS.filter(x=>(!category||x[3]===category)&&(!q||x.slice(1).join(' ').toLowerCase().includes(q)));
    host.innerHTML=filtered.length?filtered.map(x=>`<article class="aura-catalog-item"><div><strong>${escapeText(x[1])}</strong><small>${escapeText(x[3])} · ${escapeText(x[4])}</small></div><button class="btn small" type="button" data-add-catalog-item="${escapeText(x[0])}">Adicionar</button></article>`).join(''):'<div class="empty">Nenhum item encontrado. Você ainda pode cadastrar um item manualmente.</div>';
  }
  function add(id){
    const row=ITEMS.find(x=>x[0]===id);if(!row)return;
    const c=active();if(!c)return;
    c.inventory=Array.isArray(c.inventory)?c.inventory:[];
    c.inventory.push({id:typeof uid==='function'?uid():`item-${Date.now()}`,name:row[1],type:typeFor[row[3]]||'Outro',category:row[3],quantity:1,weight:'',equipped:false,status:'Íntegro',location:'Personagem',details:row[4],catalogKey:id,ruleStatus:'narrative-only'});
    save();if(typeof renderCampaign==='function')renderCampaign();if(typeof renderDerived==='function')renderDerived();
  }
  function ensureEditor(){
    if($('#auraItemEditDialog'))return;
    document.body.insertAdjacentHTML('beforeend',`<dialog class="aura-dialog" id="auraItemEditDialog" aria-labelledby="auraItemEditTitle"><form method="dialog" id="auraItemEditForm"><div class="row between"><div><div class="eyebrow">Inventário · Registro individual</div><h2 id="auraItemEditTitle">Editar item</h2></div><button class="btn" type="button" id="auraItemEditClose">Fechar</button></div><input type="hidden" id="auraEditItemIndex"><div class="formgrid"><div class="field f6"><label for="auraEditItemName">Nome</label><input id="auraEditItemName" required></div><div class="field f6"><label for="auraEditItemCategory">Categoria</label><select id="auraEditItemCategory"><option>Objetos pessoais</option><option>Ferramentas</option><option>Tecnologia</option><option>Comunicação</option><option>Equipamentos médicos</option><option>Proteção</option><option>Armas</option><option>Recursos</option><option>Consumíveis</option><option>Itens especiais</option><option>Outros</option></select></div><div class="field f4"><label for="auraEditItemQuantity">Quantidade</label><input id="auraEditItemQuantity" type="number" min="1" step="1"></div><div class="field f4"><label for="auraEditItemWeight">Peso por unidade (kg)</label><input id="auraEditItemWeight" type="number" min="0" step="0.01"></div><div class="field f4"><label for="auraEditItemStatus">Estado</label><select id="auraEditItemStatus"><option>Íntegro</option><option>Danificado</option><option>Consumido</option><option>Perdido</option><option>Indisponível</option></select></div><div class="field f6"><label for="auraEditItemLocation">Localização</label><input id="auraEditItemLocation" placeholder="Mochila, base, veículo..."></div><div class="field f6"><label class="checkline"><input id="auraEditItemEquipped" type="checkbox"> Em uso / equipado</label></div><div class="field f12"><label for="auraEditItemDetails">Descrição e observações</label><textarea id="auraEditItemDetails" rows="4"></textarea></div></div><div class="quick-actions"><button class="btn primary" type="button" id="auraItemEditSave">Salvar alterações</button><button class="btn" type="button" id="auraItemEditCancel">Cancelar</button></div></form></dialog>`);
    const close=()=>$('#auraItemEditDialog')?.close();
    $('#auraItemEditClose')?.addEventListener('click',close);$('#auraItemEditCancel')?.addEventListener('click',close);
    $('#auraItemEditSave')?.addEventListener('click',()=>{
      const c=active(),i=Number($('#auraEditItemIndex').value);if(!c||!Number.isInteger(i)||!c.inventory?.[i])return alert('O item selecionado não está mais disponível.');
      const old=c.inventory[i];const name=$('#auraEditItemName').value.trim();if(!name)return alert('Informe o nome do item.');
      const category=$('#auraEditItemCategory').value;
      c.inventory[i]={...old,name,category,quantity:Math.max(1,Math.floor(Number($('#auraEditItemQuantity').value)||1)),weight:$('#auraEditItemWeight').value===''?'':Math.max(0,Number($('#auraEditItemWeight').value)||0),status:$('#auraEditItemStatus').value,location:$('#auraEditItemLocation').value.trim(),equipped:$('#auraEditItemEquipped').checked,details:$('#auraEditItemDetails').value};
      c.inventory[i].type=old.type||typeFor[category]||'Outro';save();close();if(typeof renderCampaign==='function')renderCampaign();if(typeof renderDerived==='function')renderDerived();
    });
  }
  function openEditor(index){
    const c=active(),item=c?.inventory?.[index];if(!item)return;ensureEditor();
    $('#auraEditItemIndex').value=String(index);$('#auraEditItemName').value=item.name||'';$('#auraEditItemCategory').value=item.category||'Outros';$('#auraEditItemQuantity').value=String(item.quantity||1);$('#auraEditItemWeight').value=item.weight??'';$('#auraEditItemStatus').value=item.status||'Íntegro';$('#auraEditItemLocation').value=item.location||'';$('#auraEditItemEquipped').checked=!!item.equipped;$('#auraEditItemDetails').value=item.details||'';
    const d=$('#auraItemEditDialog');if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
  }
  $('#auraItemSearch')?.addEventListener('input',render);$('#auraItemCategory')?.addEventListener('change',render);
  $('#auraInventoryCatalogResults')?.addEventListener('click',e=>{const b=e.target.closest('[data-add-catalog-item]');if(b)add(b.dataset.addCatalogItem);});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-edit-item]');if(b){e.preventDefault();openEditor(Number(b.dataset.editItem));}});
  render();

  function downloadJson(payload,name){
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  $('#auraExportInventory')?.addEventListener('click',()=>{
    const c=active();if(!c)return;
    downloadJson({format:'AURA_INVENTORY',version:1,exportedAt:new Date().toISOString(),characterId:c.id,items:(c.inventory||[]).map(x=>({...x}))},'aura-inventario.json');
  });
  $('#auraImportInventory')?.addEventListener('click',()=>$('#auraImportInventoryFile')?.click());
  $('#auraImportInventoryFile')?.addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{
      if(file.size>10*1024*1024)throw new Error('O arquivo ultrapassa 10 MB.');
      const payload=JSON.parse(await file.text());
      const incoming=Array.isArray(payload)?payload:(Array.isArray(payload?.items)?payload.items:(Array.isArray(payload?.inventory)?payload.inventory:[]));
      if(!incoming.length)throw new Error('Nenhum item válido foi encontrado no arquivo.');
      const valid=incoming.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)&&String(x.name||'').trim());
      if(!valid.length)throw new Error('Nenhum item com nome foi encontrado.');
      const c=active();if(!c)throw new Error('Nenhum personagem ativo.');
      let added=0,updated=0;
      for(const raw of valid){
        const item={...raw,id:raw.id||`import-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,name:String(raw.name).trim(),quantity:Math.max(1,Math.floor(Number(raw.quantity)||1))};
        const match=(c.inventory||[]).find(x=>(x.id&&String(x.id)===String(item.id))||String(x.name||'').trim().toLowerCase()===item.name.toLowerCase());
        if(match&&confirm(`O item “${item.name}” já existe.\n\nOK: atualizar o item existente.\nCancelar: importar como novo item.`)){
          const index=c.inventory.findIndex(x=>x===match);c.inventory[index]={...match,...item,id:match.id};updated++;
        }else{
          if(match)item.id=`import-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
          c.inventory.push(item);added++;
        }
      }
      save();if(typeof renderCampaign==='function')renderCampaign();if(typeof renderDerived==='function')renderDerived();
      alert(`Importação concluída.\nNovos itens: ${added}\nAtualizados: ${updated}\nO arquivo original não foi alterado.`);
    }catch(err){alert(`Não foi possível importar o inventário: ${err.message||'JSON inválido'}`);}
    finally{e.target.value='';}
  });
})();
