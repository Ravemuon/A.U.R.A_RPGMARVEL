/* Catálogo complementar Rank K. Entradas adicionadas por ID, sem substituir o conteúdo preexistente. */
(function(){
  const has=(arr,name)=>Array.isArray(arr)&&arr.some(x=>String(x.name||'').toLowerCase()===name.toLowerCase());
  if(!Array.isArray(DATA.origins))DATA.origins=[];
  if(!Array.isArray(DATA.traits))DATA.traits=[];
  if(!Array.isArray(DATA.tags))DATA.tags=[];
  if(!DATA.origins.some(x=>x.id==='kaiju'||String(x.name).toLowerCase()==='kaiju')){
    DATA.origins.push({
      id:'kaiju',name:'Kaiju',pt:'Kaiju',variant:'Origem do Godzilla Sourcebook',
      tags:['Animalistic'],traits:['Kaiju Tough'],powers:[],recommendedOccupation:null,
      restrictions:'Origem especial associada a personagens Rank K. A criação utiliza a estrutura de Rank 6; consulte o Godzilla Sourcebook para os detalhes integrais.',
      source:'Godzilla Sourcebook',ruleStatus:'resumo público; texto integral necessário para efeitos completos'
    });
  }
  if(!has(DATA.traits,'Kaiju Tough')){
    DATA.traits.push({name:'Kaiju Tough',pt:'Resistência Kaiju',description:'Trait identificada no Godzilla Sourcebook como parte da construção de personagens kaiju Rank K.',effect:'Efeito mecânico integral não reproduzido nesta ficha. Consulte o texto oficial e registre a adjudicação do Narrador.',source:'Godzilla Sourcebook',ruleStatus:'pendente de texto integral'});
  }
  if(!has(DATA.tags,'Animalistic')){
    DATA.tags.push({name:'Animalistic',pt:'Animalístico',description:'Tag identificada no Godzilla Sourcebook como opção associada ao conteúdo kaiju.',source:'Godzilla Sourcebook',ruleStatus:'pendente de texto integral'});
  }
  if(typeof catalogFill==='function')catalogFill();
  if(typeof renderAll==='function')renderAll();
})();
