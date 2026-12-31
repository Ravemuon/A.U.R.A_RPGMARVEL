/* Operação persistente dos subsistemas Rank X e Rank K. Valores sem texto oficial integral continuam configuráveis. */
(function(){
  const $=s=>document.querySelector(s);
  const id=()=>typeof uid==='function'?uid():`scale-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  const stamp=()=>new Date().toLocaleString('pt-BR');
  const maps=['Washington, D.C.','Nova York','Tóquio','Monster Island','Mapa personalizado'];
  function ensure(c){
    if(!c.AURAScale||typeof c.AURAScale!=='object')c.AURAScale={scaleType:'standard',controller:'player'};
    const old=c.AURAScale;
    old.rankX={round:1,focusSpent:0,damageThisRound:0,requiresResilienceTest:false,damageHistory:[],testHistory:[],eventPlotPoints:{goal:0,goalSource:'manual',goalRollResult:'',items:[]},sacrifices:[],...(old.rankX||{})};
    old.rankX.damageHistory=Array.isArray(old.rankX.damageHistory)?old.rankX.damageHistory:[];
    old.rankX.testHistory=Array.isArray(old.rankX.testHistory)?old.rankX.testHistory:[];
    old.rankX.eventPlotPoints={goal:0,goalSource:'manual',goalRollResult:'',items:[],...(old.rankX.eventPlotPoints||{})};
    old.rankX.eventPlotPoints.items=Array.isArray(old.rankX.eventPlotPoints.items)?old.rankX.eventPlotPoints.items:[];
    old.rankX.sacrifices=Array.isArray(old.rankX.sacrifices)?old.rankX.sacrifices:[];
    old.rankK={mapScale:'normal',movementSpeed:null,giganticDistance:1,sizeClass:'Gigantic',selectedMap:'Washington, D.C.',customMap:'',environment:'',obstacles:'',environmentalDamage:'',encounterNotes:'',resizingNotes:'',healthDamageMultiplier:'',healthDamageReduction:'',...(old.rankK||{})};
    if(old.rankK.movementSpeed!==null&&old.rankK.movementSpeed!==''&&Number.isFinite(Number(old.rankK.movementSpeed)))old.rankK.movementSpeed=Number(old.rankK.movementSpeed);
    return old;
  }
  function current(){const c=active();if(!c)return null;ensure(c);return c;}
  function persist(refresh=true){const c=current();if(!c)return;save();if(refresh){paintX();paintK();}}
  function fmt(n){if(!Number.isFinite(n))return '—';return n.toLocaleString('pt-BR',{maximumFractionDigits:4});}
  function put(idText,value){const el=$('#'+idText);if(el)el.textContent=String(value);}
  function getMode(c=current()){return c?.AURAScale?.scaleType||'standard';}
  function isWeak(c=current()){return !!c?.AURAScale?.xFallible;}
  function syncRankKOrigin(c=current()){
    if(!c)return;
    const s=c.AURAScale,kr=s.rankK;
    if(s.scaleType==='k'){
      if(!kr.originSnapshotSaved){kr.previousOriginId=c.originId||'';kr.originSnapshotSaved=true;}
      if(c.originId!=='kaiju')c.originId='kaiju';
    }else if(kr.originSnapshotSaved){
      c.originId=kr.previousOriginId||'';
      kr.originSnapshotSaved=false;delete kr.previousOriginId;
    }
  }
  function rankIntegration(){
    const c=current();if(!c)return;
    syncRankKOrigin(c);
    const select=$('#originSelect');if(select&&getMode(c)==='k')select.value='kaiju';
    if(typeof renderAll==='function')renderAll();
    save();
  }
  function paintX(){
    const c=current();if(!c)return;const x=c.AURAScale.rankX;
    const weak=isWeak(c);
    const weakBox=$('[data-scale-field="xFallible"]');if(weakBox)weakBox.checked=weak;
    const focusInput=$('#xFocusAmount'),damageInput=$('#xDamageAmount');
    if(focusInput&&document.activeElement!==focusInput)focusInput.value='1';
    if(damageInput&&document.activeElement!==damageInput)damageInput.value='1';
    put('xFocusUsed',`${x.focusSpent} / ${weak?100:'∞'}`);
    put('xDamageUsed',`${x.damageThisRound} / 308`);
    put('xDamageThresholdNotice',weak?(x.requiresResilienceTest?'LIMITE ATINGIDO: registre o teste de Resilience e a decisão do Narrador.':'O teste de Resilience é solicitado quando o dano recebido atingir 308 em uma única rodada.'):'Contadores de 100 Focus e 308 de dano são aplicados somente no modo enfraquecido. Ative a opção acima para utilizá-los.');
    const notice=$('#xDamageThresholdNotice');if(notice)notice.classList.toggle('warn',weak&&x.requiresResilienceTest);
    const goal=$('#xEventGoal');if(goal&&document.activeElement!==goal)goal.value=String(x.eventPlotPoints.goal||0);const goalSource=$('#xEventGoalSource');if(goalSource&&document.activeElement!==goalSource)goalSource.value=x.eventPlotPoints.goalSource||'manual';const goalRoll=$('#xEventGoalRoll');if(goalRoll&&document.activeElement!==goalRoll)goalRoll.value=x.eventPlotPoints.goalRollResult||'';
    const earned=x.eventPlotPoints.items.reduce((n,it)=>n+(it.awarded?Math.max(0,Number(it.points)||0):0),0);
    put('xEventEarned',earned);put('xEventRemaining',Math.max(0,Number(x.eventPlotPoints.goal||0)-earned));
    const hist=$('#xRoundHistory');if(hist){const rows=[...x.damageHistory].slice(-8).reverse().map(it=>`<article class="aura-history-item"><strong>${esc(it.kind==='focus'?'Focus gasto':it.kind==='damage'?'Dano recebido':'Registro')}: ${esc(it.amount)}</strong><small>${esc(it.date)} · Rodada ${esc(it.round)} · ${esc(it.note||'')}</small></article>`);const tests=x.testHistory.slice(-4).reverse().map(it=>`<article class="aura-history-item"><strong>Teste de Resilience · ${esc(it.outcome||'Pendente')}</strong><small>${esc(it.date)} · NA ${esc(it.na||'não informado')} · Resultado: ${esc(it.result||'não informado')}</small></article>`);hist.innerHTML=[...rows,...tests].join('')||'<div class="empty">Nenhum registro de dano ou Focus nesta ficha.</div>';}
    const list=$('#xEventList');if(list){list.innerHTML=x.eventPlotPoints.items.length?x.eventPlotPoints.items.map(it=>`<article class="aura-history-item"><div class="row between"><strong>${esc(it.element)}</strong><span class="pill ${it.used?'warn':it.awarded?'ok':''}">${it.used?'Utilizado':it.awarded?'Pontos concedidos':'Pendente'}</span></div><small>${esc(it.kind)} · Teste: ${esc(it.test||'não informado')} · Resultado: ${esc(it.result||'não informado')} · Pontos previstos: ${esc(it.points)}</small><div class="quick-actions" style="margin-top:7px">${!it.used&&!it.awarded?`<button class="btn small primary" data-award-x-event="${esc(it.id)}">Conceder pontos e consumir</button>`:''}${!it.used?`<button class="btn small" data-use-x-event="${esc(it.id)}">Marcar utilizado sem pontos</button>`:''}<button class="btn small danger" data-remove-x-event="${esc(it.id)}">Remover registro</button></div></article>`).join(''):'<div class="empty">Nenhum elemento narrativo registrado.</div>';}
    const sacrifice=$('#xSacrificeList');if(sacrifice){sacrifice.innerHTML=x.sacrifices.length?x.sacrifices.slice().reverse().map(it=>`<article class="aura-history-item"><strong>${esc(it.character||'Personagem')} · ${esc(it.outcome)}</strong><small>${esc(it.date)} · Poder: ${esc(it.power||'não informado')}</small><div>${esc(it.situation||'')}</div></article>`).join(''):'<div class="empty">Nenhum sacrifício registrado.</div>';}
  }
  function readKFromUI(c){
    const k=c.AURAScale.rankK;
    const val=(sel, fallback='')=>$(sel)?.value??fallback;
    k.mapScale=val('#kMapScale',k.mapScale||'normal');k.movementSpeed=val('#kMovementSpeed',k.movementSpeed??'')===''?null:Number(val('#kMovementSpeed',k.movementSpeed??''));
    k.giganticDistance=Number(val('#kGiganticDistance',k.giganticDistance)||0);k.sizeClass=val('#kSizeClass',k.sizeClass||'Gigantic');k.selectedMap=val('#kBattleMap',k.selectedMap||maps[0]);k.customMap=val('#kMapCustom',k.customMap);k.environment=val('#kMapEnvironment',k.environment);k.obstacles=val('#kMapObstacles',k.obstacles);k.environmentalDamage=val('#kEnvironmentalDamage',k.environmentalDamage);k.encounterNotes=val('#kEncounterNotes',k.encounterNotes);k.resizingNotes=val('#kResizingNotes',k.resizingNotes);k.healthDamageMultiplier=val('#kHealthDamageMultiplier',k.healthDamageMultiplier);k.healthDamageReduction=val('#kHealthDamageReduction',k.healthDamageReduction);
  }
  function paintK(){
    const c=current();if(!c)return;const k=c.AURAScale.rankK;
    const set=(idText,value)=>{const el=$('#'+idText);if(el&&document.activeElement!==el)el.value=value??'';};
    set('kMapScale',k.mapScale||'normal');set('kMovementSpeed',k.movementSpeed??(typeof derived==='function'?derived(c).run:5));set('kGiganticDistance',k.giganticDistance??1);set('kSizeClass',k.sizeClass||'Gigantic');set('kBattleMap',maps.includes(k.selectedMap)?k.selectedMap:'Mapa personalizado');set('kMapCustom',k.customMap);set('kMapEnvironment',k.environment);set('kMapObstacles',k.obstacles);set('kEnvironmentalDamage',k.environmentalDamage);set('kEncounterNotes',k.encounterNotes);set('kResizingNotes',k.resizingNotes);set('kHealthDamageMultiplier',k.healthDamageMultiplier);set('kHealthDamageReduction',k.healthDamageReduction);
    put('kOriginalRank',`${c.rank||1} · preservado`);
    const speed=Number($('#kMovementSpeed')?.value??k.movementSpeed??5)||0,dist=Number($('#kGiganticDistance')?.value??k.giganticDistance??1)||0;
    const scaleMode=$('#kMapScale')?.value||k.mapScale||'normal';const converted=scaleMode==='gigantic'?speed/20:speed;
    const turns=converted>0?dist/converted:NaN;
    put('kConvertedSpeed',`${fmt(converted)} espaço(s) / rodada`);put('kTravelRounds',Number.isFinite(turns)?`${fmt(turns)} rodada(s)`:'—');
  }
  function recordXFocus(){
    const c=current();if(!c)return;if(!isWeak(c))return alert('O limite de Focus por rodada só é aplicado no modo enfraquecido. Ative “Usar modo falível”.');
    const amount=Math.max(0,Math.floor(Number($('#xFocusAmount')?.value)||0));if(!amount)return alert('Informe um gasto maior que zero.');const x=c.AURAScale.rankX;
    if(x.focusSpent+amount>100)return alert(`Limite de 100 Focus por rodada. Disponível: ${100-x.focusSpent}.`);
    x.focusSpent+=amount;x.damageHistory.push({id:id(),kind:'focus',amount,round:x.round,date:stamp(),note:'Gasto registrado manualmente pelo Narrador.'});persist();
  }
  function recordXDamage(){
    const c=current();if(!c)return;if(!isWeak(c))return alert('O contador de 308 de dano desta ferramenta pertence ao modo enfraquecido.');
    const amount=Math.max(0,Math.floor(Number($('#xDamageAmount')?.value)||0));if(!amount)return alert('Informe um dano maior que zero.');const x=c.AURAScale.rankX;
    x.damageThisRound+=amount;x.damageHistory.push({id:id(),kind:'damage',amount,round:x.round,date:stamp(),note:`Acumulado na rodada: ${x.damageThisRound}.`});
    if(x.damageThisRound>=308&&!x.requiresResilienceTest){x.requiresResilienceTest=true;x.damageHistory.push({id:id(),kind:'notice',amount:0,round:x.round,date:stamp(),note:'308 ou mais de dano em uma rodada: teste de Resilience solicitado. NA não presumido.'});}
    persist();
  }
  function newXRound(){const c=current();if(!c)return;const x=c.AURAScale.rankX;x.round=Math.max(1,Number(x.round)||1)+1;x.focusSpent=0;x.damageThisRound=0;x.requiresResilienceTest=false;x.damageHistory.push({id:id(),kind:'round',amount:0,round:x.round,date:stamp(),note:'Nova rodada: contadores de Focus e dano reiniciados.'});persist();}
  function saveXTest(){
    const c=current();if(!c)return;const x=c.AURAScale.rankX;if(!x.requiresResilienceTest)return alert('O teste de Resilience só fica pendente quando o dano atinge 308 na rodada.');
    const result=$('#xResilienceResult')?.value.trim()||'';if(!result)return alert('Registre o resultado do teste.');
    const test={id:id(),round:x.round,na:$('#xResilienceNA')?.value||'',result,outcome:$('#xResilienceOutcome')?.value||'pending',date:stamp(),damageThisRound:x.damageThisRound};x.testHistory.push(test);x.requiresResilienceTest=false;persist();
  }
  function addEvent(){
    const c=current();if(!c)return;const x=c.AURAScale.rankX,element=$('#xEventElement')?.value.trim();if(!element)return alert('Informe o elemento narrativo.');
    x.eventPlotPoints.goal=Math.max(0,Number($('#xEventGoal')?.value)||0);x.eventPlotPoints.goalSource=$('#xEventGoalSource')?.value||'manual';x.eventPlotPoints.goalRollResult=$('#xEventGoalRoll')?.value.trim()||'';
    x.eventPlotPoints.items.push({id:id(),element,kind:$('#xEventKind')?.value||'Outro',test:$('#xEventTest')?.value||'',result:$('#xEventResult')?.value.trim()||'',points:Math.max(0,Math.floor(Number($('#xEventPoints')?.value)||0)),awarded:false,used:false,createdAt:stamp()});
    ['xEventElement','xEventResult'].forEach(s=>{if($('#'+s))$('#'+s).value='';});persist();
  }
  function saveSacrifice(){
    const c=current();if(!c)return;if(!$('#xSacrificeApproved')?.checked)return alert('A consequência precisa ser confirmada pelo Narrador.');
    const situation=$('#xSacrificeSituation')?.value.trim()||'';if(!situation)return alert('Descreva a situação do sacrifício.');
    c.AURAScale.rankX.sacrifices.push({id:id(),character:$('#xSacrificeCharacter')?.value.trim()||c.codename||c.realName||'Personagem',power:$('#xSacrificePower')?.value.trim()||'',outcome:$('#xSacrificeOutcome')?.value||'Outra consequência',situation,approvedByNarrator:true,date:stamp()});
    ['xSacrificePower','xSacrificeSituation'].forEach(s=>{if($('#'+s))$('#'+s).value='';});if($('#xSacrificeApproved'))$('#xSacrificeApproved').checked=false;persist();
  }
  function saveK(){const c=current();if(!c)return;readKFromUI(c);save();paintK();}
  // A prévia responde imediatamente; alterações confirmadas são persistidas por change.
  ['kMovementSpeed','kGiganticDistance','kMapScale'].forEach(idText=>$('#'+idText)?.addEventListener('input',paintK));
  ['kMovementSpeed','kGiganticDistance','kMapScale','kSizeClass','kBattleMap','kMapCustom','kMapEnvironment','kMapObstacles','kEnvironmentalDamage','kEncounterNotes','kResizingNotes','kHealthDamageMultiplier','kHealthDamageReduction'].forEach(idText=>$('#'+idText)?.addEventListener('change',()=>{const c=current();if(!c)return;readKFromUI(c);save();paintK();}));
  $('#saveKTools')?.addEventListener('click',saveK);
  $('#recordXFocus')?.addEventListener('click',recordXFocus);$('#recordXDamage')?.addEventListener('click',recordXDamage);$('#newXRound')?.addEventListener('click',newXRound);$('#saveXResilienceTest')?.addEventListener('click',saveXTest);$('#addXEventElement')?.addEventListener('click',addEvent);$('#saveXSacrifice')?.addEventListener('click',saveSacrifice);
  $('#xEventGoal')?.addEventListener('change',()=>{const c=current();if(!c)return;c.AURAScale.rankX.eventPlotPoints.goal=Math.max(0,Number($('#xEventGoal').value)||0);c.AURAScale.rankX.eventPlotPoints.goalSource=$('#xEventGoalSource')?.value||'manual';c.AURAScale.rankX.eventPlotPoints.goalRollResult=$('#xEventGoalRoll')?.value.trim()||'';persist();});
  ['xEventGoalSource','xEventGoalRoll'].forEach(idText=>$('#'+idText)?.addEventListener('change',()=>{const c=current();if(!c)return;c.AURAScale.rankX.eventPlotPoints.goalSource=$('#xEventGoalSource')?.value||'manual';c.AURAScale.rankX.eventPlotPoints.goalRollResult=$('#xEventGoalRoll')?.value.trim()||'';persist();}));
  $('#xEventList')?.addEventListener('click',e=>{
    const c=current();if(!c)return;const list=c.AURAScale.rankX.eventPlotPoints.items;
    const award=e.target.closest('[data-award-x-event]');if(award){const it=list.find(x=>x.id===award.dataset.awardXEvent);if(!it||it.used||it.awarded)return;if(!it.result.trim())return alert('Registre o resultado ou a confirmação do Narrador antes de conceder pontos.');if(it.points<=0)return alert('Informe quantos pontos serão concedidos.');if(!confirm(`Conceder ${it.points} ponto(s) de evento e marcar “${it.element}” como utilizado?`))return;it.awarded=true;it.used=true;it.awardedAt=stamp();persist();return;}
    const use=e.target.closest('[data-use-x-event]');if(use){const it=list.find(x=>x.id===use.dataset.useXEvent);if(!it||it.used)return;if(!confirm(`Marcar “${it.element}” como utilizado sem conceder pontos?`))return;it.used=true;it.usedAt=stamp();persist();return;}
    const remove=e.target.closest('[data-remove-x-event]');if(remove){const it=list.find(x=>x.id===remove.dataset.removeXEvent);if(!it)return;if(!confirm(`Remover o registro “${it.element}”?`))return;c.AURAScale.rankX.eventPlotPoints.items=list.filter(x=>x.id!==it.id);persist();}
  });
  $('#xResilienceOutcome')?.addEventListener('change',()=>{});
  document.addEventListener('change',e=>{
    if(e.target?.matches('[data-scale-field="xFallible"]'))paintX();
    if(e.target?.matches('[data-scale-field="scaleType"]'))setTimeout(rankIntegration,0);
    if(e.target?.matches('[data-field="originId"]')&&getMode()==='k')setTimeout(()=>{const c=current();if(c&&c.originId!=='kaiju'){c.originId='kaiju';save();if(typeof renderAll==='function')renderAll();alert('A origem Kaiju permanece vinculada enquanto Rank K estiver ativo.');}},0);
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('#applyScaleK'))setTimeout(rankIntegration,0);
    if(e.target.closest('#applyScaleStandard'))setTimeout(rankIntegration,0);
    if(e.target.closest('#applyScaleX'))setTimeout(rankIntegration,0);
  });
  $('#characterSelect')?.addEventListener('change',()=>setTimeout(()=>{rankIntegration();paintX();paintK();},0));
  document.addEventListener('characterchange',()=>setTimeout(()=>{rankIntegration();paintX();paintK();},0));
  // Migração: não altera o Rank original nem descarta propriedades antigas do protocolo.
  (db?.characters||[]).forEach(ensure);
  if(typeof save==='function')save();
  rankIntegration();paintX();paintK();
})();
