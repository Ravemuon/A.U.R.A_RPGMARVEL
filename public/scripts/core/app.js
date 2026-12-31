// Motor principal original da A.U.R.A. V3.0. Mantido como script clássico para preservar os globais usados pelos módulos legados.
const STORE='marvel_multiverse_rpg_v4'; // Mantido para preservar os dados já salvos nas versões anteriores.
const ATTRS=['Melee','Agility','Resilience','Vigilance','Ego','Logic'];
const PTATTR={Melee:'Corpo a Corpo',Agility:'Agilidade',Resilience:'Resiliência',Vigilance:'Vigilância',Ego:'Ego',Logic:'Lógica'};
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36);
const num=v=>Number.isFinite(Number(v))?Number(v):0;
function bilingualName(record){if(!record)return '';const pt=String(record.pt||record.namePortuguese||record.namePt||record.name||'').trim(),en=String(record.nameEn||record.english||record.originalName||record.name||'').trim();return pt&&en&&pt!==en?`${pt} (${en})`:pt||en;}
const defaultChar=()=>({id:uid(),realName:'',codename:'Novo personagem',identity:'Secreta',universe:'Terra-616',alignment:'Heroic',rank:1,rankCap:6,rankXMode:false,size:'Average',age:'',countryOfOrigin:'',nationality:'',species:'',languages:'',thanosDisappeared:false,height:'',weight:'',gender:'',team:'',base:'',originId:'',secondOriginId:'',occupationId:'',originDescription:'',occupationDescription:'',profession:'',specialization:'',appearance:'',personality:'',history:'',motivation:'',relationships:'',notes:'',
subjectiveAge:'',apparentAge:'',birthDate:'',missedFourYears:false,absenceDuration:'',ageNotes:'',
originEarth:'',birthplace:'',raisedIn:'',currentLocation:'',locationHistory:'',
favoriteHero:'',favoriteHeroVersion:'',favoriteHeroAdmiration:'',favoriteHeroReason:'',favoriteHeroInfluence:'',
generalDescription:'',behavior:'',mannerisms:'',voice:'',fears:'',interests:'',extraBiography:'',
costumes:[],gallery:[],moneyCurrency:'BRL',moneyBalance:0,moneyNote:'',moneyHistory:[],rollHistory:[],customTagRecords:[],userNote1:'',userNote2:'',userNote3:'',annotationGeneral:'',annotationCombat:'',annotationStory:'',annotationSession:'',teamRole:'',teamNotes:'',affiliations:'',hqName:'',hqLocation:'',hqCapacity:'',hqTeam:'',hqDetails:'',npcs:'',sessionNotes:'',gmApproval:'Não',ruleExceptions:'',attributes:{Melee:1,Agility:1,Resilience:1,Vigilance:1,Ego:1,Logic:0},attributePermanent:{},attributeTemporary:{},powerPicks:[],healingFactorCombatantName:'',turnCounter:0,healingFactorLastTurn:0,traitsChosen:[],tagsManual:[],customTraits:[],customTags:[],customPowers:[],customTraitRecords:[],customTagLibrary:[],customOrigins:[],customOccupations:[],powerToAttributes:0,powerToTraits:0,originRankActive:true,alternateFormActive:false,secondOriginApproved:false,secondOriginRankActive:true,healthCurrent:null,focusCurrent:null,karmaCurrent:null,damageReduction:0,conditions:[],concentrations:[],forms:[],inventory:[],historyLog:[],combatants:[],round:0,turnIndex:0,manualModifiers:[],tagPassives:{},skillPassives:[],surprisingPowerUsed:false,secondaryMutationApplied:false});
function normalizeCharacter(raw){
 const base=defaultChar(),src=raw&&typeof raw==='object'?raw:{};
 const c={...base,...src,id:src.id||base.id};
 if(src.missedFourYears==null&&src.thanosDisappeared)c.missedFourYears=true;
 if(src.thanosDisappeared==null&&src.missedFourYears)c.thanosDisappeared=true;
 if(c.size==='Medium')c.size='Average';if(c.size==='Colossal')c.size='Titanic';
 c.attributes={...base.attributes,...(src.attributes||{})};
 c.turnCounter=Math.max(0,num(src.turnCounter));c.healingFactorCombatantName=String(src.healingFactorCombatantName||'');c.healingFactorLastTurn=Math.max(0,num(src.healingFactorLastTurn));
 c.attributePermanent={...(src.attributePermanent||{})};
 c.attributeTemporary={...(src.attributeTemporary||{})};
 for(const key of ['moneyHistory','powerPicks','traitsChosen','tagsManual','customTraits','customTags','customPowers','customTraitRecords','customTagLibrary','customOrigins','customOccupations','conditions','concentrations','forms','inventory','historyLog','combatants','manualModifiers'])c[key]=Array.isArray(src[key])?src[key]:base[key];
 c.tagPassives=src.tagPassives&&typeof src.tagPassives==='object'&&!Array.isArray(src.tagPassives)?{...src.tagPassives}:{};
 c.skillPassives=Array.isArray(src.skillPassives)?src.skillPassives.map((x,i)=>typeof x==='string'?{id:'skill-'+uid(),name:x,passive:'',origin:'Personalizado',description:'',effect:'',conditions:'',limitations:'',notes:''}:{...x,id:x?.id||'skill-'+uid(),name:String(x?.name||`Traço ${i+1}`),passive:String(x?.passive||''),origin:String(x?.origin||'Personalizado'),description:String(x?.description||''),effect:String(x?.effect||''),conditions:String(x?.conditions||''),limitations:String(x?.limitations||''),notes:String(x?.notes||'')}):[];
 for(const key of ['costumes','gallery','rollHistory','customTagRecords'])c[key]=Array.isArray(src[key])?src[key]:base[key];
 c.costumes=c.costumes.map(x=>({...x,id:x.id||uid(),equipped:!!x.equipped,attributeBonuses:{...(x.attributeBonuses||{})}}));
 c.gallery=c.gallery.map(x=>({...x,id:x.id||uid()}));
 c.rollHistory=c.rollHistory.map(x=>({...x,id:x.id||uid()}));
 c.customTagRecords=c.customTagRecords.map(x=>({...x,id:x.id||uid()}));
 c.powerPicks=c.powerPicks.map(x=>({...x,id:x.id||uid()}));
 return c;
}
function freshDb(){const c=defaultChar();return {version:7,settings:{eligiblePowersOnly:true},characters:[c],activeId:c.id};}
let storageAvailable=true,restoredData=false,db;
try{const storedRaw=localStorage.getItem(STORE);db=JSON.parse(storedRaw||'null');if(!db||!Array.isArray(db.characters))db=freshDb();else{restoredData=!!storedRaw;db.characters=db.characters.map(normalizeCharacter);db.version=7;}}
catch(e){storageAvailable=false;db=freshDb();}
if(!db.characters.length){db=freshDb();}
if(!db.settings||typeof db.settings!=='object'||Array.isArray(db.settings))db.settings={eligiblePowersOnly:true};else db.settings={eligiblePowersOnly:db.settings.eligiblePowersOnly!==false,...db.settings};
function active(){let c=db.characters.find(x=>x.id===db.activeId);if(!c){c=db.characters[0];db.activeId=c.id;}return c;}
function renderStorageState(state='saved'){
 const el=$('#storageStatus');if(!el)return;
 el.dataset.state=state;
 const time=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
 if(state==='error'){el.textContent='Falha nos dois armazenamentos · exporte backup';el.title='O navegador não confirmou a gravação no armazenamento local nem no banco ampliado. Exporte um backup JSON antes de continuar.';return;}
 if(state==='loading'){el.textContent='A.U.R.A. · sincronizando arquivo…';return;}
 if(state==='indexeddb'){el.textContent=`Memória ampliada ativa · ${time}`;el.title='Personagens e imagens gravados no IndexedDB. A chave local antiga continua preservada como cópia compatível quando o navegador permite.';return;}
 if(state==='local-only'){el.textContent=`Salvo no navegador · ${time}`;el.title='IndexedDB não está disponível neste ambiente; a ficha permanece no armazenamento local tradicional. Faça backups externos.';return;}
 el.textContent=state==='ready'?'Dados anteriores restaurados':state==='new'?'Ficha nova · pronta para editar':`Salvamento local · ${time}`;
 el.title='Os dados ficam neste navegador/perfil. O armazenamento ampliado usa IndexedDB quando disponível; use Backup geral para manter cópia externa.';
}
const VAULT_DB_NAME='marvel_multiverse_rpg_vault';
const VAULT_STORE='state';
let vaultConnection=null,vaultReady=false,vaultAvailable=false,vaultWriteTimer=null,vaultPending=false;
function openRpgVault(){return new Promise((resolve,reject)=>{if(!('indexedDB' in window)){reject(new Error('IndexedDB indisponível'));return;}const req=indexedDB.open(VAULT_DB_NAME,1);req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(VAULT_STORE))d.createObjectStore(VAULT_STORE);};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||new Error('Não foi possível abrir o armazenamento ampliado'));req.onblocked=()=>reject(new Error('O armazenamento está bloqueado por outra aba'));});}
function vaultGet(key){return new Promise((resolve,reject)=>{const tx=vaultConnection.transaction(VAULT_STORE,'readonly'),req=tx.objectStore(VAULT_STORE).get(key);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error||new Error('Falha ao ler IndexedDB'));});}
function vaultPut(key,value){return new Promise((resolve,reject)=>{const tx=vaultConnection.transaction(VAULT_STORE,'readwrite');tx.objectStore(VAULT_STORE).put(value,key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error('Falha ao gravar IndexedDB'));tx.onabort=()=>reject(tx.error||new Error('Gravação IndexedDB cancelada'));});}
function normalizeDatabase(raw){if(!raw||!Array.isArray(raw.characters))return null;const base={...raw,version:7,settings:{eligiblePowersOnly:true,...(raw.settings||{})}};base.characters=raw.characters.filter(x=>x&&typeof x==='object'&&!Array.isArray(x)).map(normalizeCharacter);if(!base.characters.length)return null;if(!base.characters.some(x=>String(x.id)===String(base.activeId)))base.activeId=base.characters[0].id;return base;}
function mergeDatabaseSnapshots(primary,legacy){
 const p=normalizeDatabase(primary)||freshDb(),l=normalizeDatabase(legacy);if(!l)return p;
 const map=new Map(p.characters.map(c=>[String(c.id),c]));
 // Older app wrote localStorage after this file's last IndexedDB snapshot: keep those records,
 // prefer their version on ID collisions, and retain IDs that exist only in the larger vault.
 l.characters.forEach(c=>map.set(String(c.id),c));
 const merged={...p,...l,version:7,settings:{...(p.settings||{}),...(l.settings||{})},characters:Array.from(map.values())};
 if(!merged.characters.some(c=>String(c.id)===String(l.activeId)))merged.activeId=merged.characters[0]?.id;
 return merged;
}
function hashStorageSnapshot(value){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return `${value.length}:${(h>>>0).toString(16)}`;}
async function writeVaultNow(){
 if(!vaultAvailable||!vaultConnection)return false;
 const snapshot=JSON.stringify(db);let localSnapshot='';try{localSnapshot=localStorage.getItem(STORE)||'';}catch(e){}
 // Store only a compact checksum of the old localStorage copy, not a second full copy of all character images.
 const record={formatVersion:2,savedAt:Date.now(),db:JSON.parse(snapshot),localSnapshotHash:hashStorageSnapshot(localSnapshot)};
 await vaultPut('primary',record);vaultPending=false;renderStorageState('indexeddb');return true;
}
function scheduleVaultWrite(){
 if(!vaultReady||!vaultAvailable){vaultPending=true;return;}
 clearTimeout(vaultWriteTimer);vaultWriteTimer=setTimeout(()=>{writeVaultNow().catch(()=>{vaultAvailable=false;renderStorageState(storageAvailable?'local-only':'error');});},280);
}
async function initializeRpgVault(){
 renderStorageState('loading');
 try{
  vaultConnection=await openRpgVault();vaultAvailable=true;
  const record=await vaultGet('primary');
  let localRaw='';try{localRaw=localStorage.getItem(STORE)||'';}catch(e){}
  let localDb=null;try{localDb=localRaw?JSON.parse(localRaw):null;}catch(e){}
  if(record?.db&&Array.isArray(record.db.characters)){
   const savedLocalHash=record.localSnapshotHash??(record.localSnapshot!==undefined?hashStorageSnapshot(record.localSnapshot):null);
   if(localRaw&&savedLocalHash!==null&&hashStorageSnapshot(localRaw)!==savedLocalHash)db=mergeDatabaseSnapshots(record.db,localDb)||normalizeDatabase(record.db)||db;
   else db=normalizeDatabase(record.db)||db;
  }else{
   db=normalizeDatabase(db)||freshDb();
  }
  if(!db.settings||typeof db.settings!=='object')db.settings={eligiblePowersOnly:true};
  vaultReady=true;
  const expectedHash=record?.localSnapshotHash??(record?.localSnapshot!==undefined?hashStorageSnapshot(record.localSnapshot):null);
  if(!record||expectedHash===null||hashStorageSnapshot(localRaw)!==expectedHash)await writeVaultNow();
  else if(vaultPending)await writeVaultNow();
  renderAll();renderStorageState('indexeddb');
 }catch(e){vaultAvailable=false;vaultReady=false;renderStorageState(storageAvailable?'local-only':'error');}
}
window.addEventListener('pagehide',()=>{if(vaultReady&&vaultAvailable)writeVaultNow().catch(()=>{});});
function save(){
 let localOK=true;try{localStorage.setItem(STORE,JSON.stringify(db));storageAvailable=true;restoredData=true;}catch(e){localOK=false;storageAvailable=false;}
 if(vaultReady&&vaultAvailable)scheduleVaultWrite();else vaultPending=true;
 renderStorageState(vaultReady&&vaultAvailable?'indexeddb':localOK?'saved':'error');renderHeader();
 return localOK||(vaultReady&&vaultAvailable);
}
function setView(id){$$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.view===id));$$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+id));if(id==='expansions')renderExpansionDashboard();if(id==='library')renderLibrary();if(id==='audit')renderAudit();if(id==='notes')renderNotes();if(id==='identity'||id==='costume')renderIdentity();if(id==='inventory')renderCampaign();}
function origin(id){return DATA.origins.find(x=>x.id===id)||active().customOrigins?.find(x=>x.id===id)||null;}
function occupation(id){return DATA.occupations.find(x=>x.id===id)||active().customOccupations?.find(x=>x.id===id)||null;}
function customOrigin(c,id){return (c.customOrigins||[]).find(x=>x.id===id)||null;}
function allTraits(c){const o=origin(c.originId), o2=c.secondOriginApproved?origin(c.secondOriginId):null, occ=occupation(c.occupationId);const extraZombie=(c.secondOriginApproved&&(c.originId==='monstrous-marvel-zombie'||c.secondOriginId==='monstrous-marvel-zombie'))?['Extraordinary Origin']:[];return [...(o?.traits||[]),...(o2?.traits||[]),...(occ?.traits||[]),...extraZombie];}
function secondaryMutationActive(c){return !!c.secondaryMutationApplied&&allTags(c).includes('Secondary Mutation')&&String(c.originId||'').startsWith('mutant');}
function powerRank(c){let n=(c.AURAScale?.scaleType==='k'?6:num(c.rank))+(secondaryMutationActive(c)?1:0);const o=origin(c.originId);if(o?.specialPowerPicksRank&&c.originRankActive)n+=num(o.specialPowerPicksRank);if(c.secondOriginApproved&&c.secondOriginRankActive){const o2=origin(c.secondOriginId);if(o2?.specialPowerPicksRank)n+=num(o2.specialPowerPicksRank);}return n;}
function allTags(c){const o=origin(c.originId), o2=c.secondOriginApproved?origin(c.secondOriginId):null, occ=occupation(c.occupationId);return [...(o?.tags||[]),...(o2?.tags||[]),...(occ?.tags||[]),...(c.tagsManual||[]),...(c.customTags||[])];}
function hasTrait(c,n){return [...allTraits(c),...(c.traitsChosen||[])].some(x=>String(x).toLowerCase().split(':')[0]===n.toLowerCase());}
function effectiveRank(c){let r=(c.AURAScale?.scaleType==='k'?6:num(c.rank));const o=origin(c.originId);if(o?.specialRankIncrease&&c.originRankActive){if(o.id==='monstrous-werewolf'&&!c.alternateFormActive){}else r+=num(o.specialRankIncrease);}if(c.secondOriginApproved){const o2=origin(c.secondOriginId);if(o2?.specialRankIncrease&&c.secondOriginRankActive&&(o2.id!=='monstrous-werewolf'||c.alternateFormActive))r+=num(o2.specialRankIncrease);}if(secondaryMutationActive(c))r+=1;return Math.min(6,Math.max(1,r));}
function originBonusAttr(c){let n=secondaryMutationActive(c)?5:0;const o=origin(c.originId);if(o?.specialAttributePoints&&c.originRankActive&&(o.id!=='monstrous-werewolf'||c.alternateFormActive))n+=num(o.specialAttributePoints);if(c.secondOriginApproved){const o2=origin(c.secondOriginId);if(o2?.specialAttributePoints&&c.secondOriginRankActive&&(o2.id!=='monstrous-werewolf'||c.alternateFormActive))n+=num(o2.specialAttributePoints);}return n;}
function distinctPowerSets(c){const s=new Set();for(const p of c.powerPicks||[]){if(p.basic)continue;const set=p.setChoice||p.sets?.[0];if(set&&set!=='Basic Powers'&&set!=='None')s.add(set);}return s;}
function themeBonus(c){const n=distinctPowerSets(c).size;return Math.max(0,powerRank(c)-n);}
function powerBudget(c){return powerRank(c)*4+themeBonus(c);}
function traitsBudget(c){return (c.AURAScale?.scaleType==='k'?6:num(c.rank))+(secondaryMutationActive(c)?1:0)+num(c.powerToTraits);}
function attrBudget(c){return (c.AURAScale?.scaleType==='k'?6:num(c.rank))*5+originBonusAttr(c)+num(c.powerToAttributes);}
function attrTotals(c){const out={};for(const a of ATTRS)out[a]=num(c.attributes?.[a])+num(c.attributePermanent?.[a])+num(c.attributeTemporary?.[a]);return out;}
function derived(c){
 const r=effectiveRank(c),baseA=attrTotals(c),pe=powerEffects(c),suit=costumeEffects(c),a={...baseA};
 for(const k of ATTRS)a[k]+=num(suit.attributeBonuses?.[k]);
 const big=hasTrait(c,'Big'),small=hasTrait(c,'Small');
 const healthMax=Math.max(10,a.Resilience*30+num(c.manualModifiers?.find(m=>m.target==='HealthMax')?.value)+num(suit.healthMax));
 const battle=hasTrait(c,'Battle Ready')?30:0;
 const focusMax=Math.max(10,a.Vigilance*30+battle+num(c.manualModifiers?.find(m=>m.target==='FocusMax')?.value)+num(suit.focusMax));
 const karma=c.alignment==='Heroic'?r:0;
 const run=Math.max(0,5+Math.floor(Math.max(0,a.Agility)/5)+(big?1:0)-(small?1:0)+num(suit.speed));
 const flightCombat=pe.levels.Flight?r*run:0,flightOutside=flightCombat*(pe.levels.Flight>=2?50:3);
 return {rank:r,a,baseA,def:ATTRS.map(k=>10+a[k]),healthMax,focusMax,karma,initiative:a.Vigilance+num(suit.initiative),run,climb:Math.ceil(run/2),jump:Math.ceil(run/2),swim:Math.ceil(run/2),mult:r,powerEffects:pe,costume:suit,damageMultipliers:{Melee:r+pe.damageBonus.Melee,Agility:r+pe.damageBonus.Agility,Ego:r+pe.damageBonus.Ego,Logic:r+pe.damageBonus.Logic},effectiveHealthDR:Math.max(num(c.damageReduction),pe.healthDR,num(suit.damageReduction)),effectiveFocusDR:Math.max(pe.focusDR,num(suit.focusReduction)),flightCombat,flightOutside};
}
function validation(c){
 const out=[]; const r=num(c.rank),d=derived(c); const attrs=Object.fromEntries(ATTRS.map(a=>[a,num(c.attributes?.[a])]));
 const sum=Object.values(attrs).reduce((x,y)=>x+y,0), budget=attrBudget(c), o=origin(c.originId);
 if(r<1||r>6)out.push(['bad','Patamar base deve ficar entre 1 e 6.']);
 if(c.rankXMode)out.push(['warn','Registro Rank X ativo: trate como entidade especial controlada pelo Narrador; os cálculos numéricos continuam usando o Rank base 1–6 apenas como referência de ficha.']);
 if(c.AURAScale?.scaleType!=='k'&&num(c.rankCap)<d.rank)out.push(['bad','O teto de Patamar está abaixo do Patamar efetivo atual.']);
 if(d.rank>6)out.push(['bad','Patamar efetivo excede 6.']);const originRankBonus=(o?.specialRankIncrease&&c.originRankActive&&(o.id!=='monstrous-werewolf'||c.alternateFormActive))?num(o.specialRankIncrease):0;const o2=c.secondOriginApproved?origin(c.secondOriginId):null;const secondRankBonus=(o2?.specialRankIncrease&&c.secondOriginRankActive&&(o2.id!=='monstrous-werewolf'||c.alternateFormActive))?num(o2.specialRankIncrease):0;const secondaryRankBonus=secondaryMutationActive(c)?1:0;if(r+originRankBonus+secondRankBonus+secondaryRankBonus>6)out.push(['bad','As origens elevariam o Rank acima do teto 6; ajuste o Patamar base ou a exceção autorizada pelo Narrador.']);
 for(const a of ATTRS){
  if(attrs[a]<-3)out.push(['bad',PTATTR[a]+' está abaixo do mínimo de criação (−3).']);
  if(attrs[a]>3+d.rank)out.push(['bad',PTATTR[a]+' excede o limite-base 3 + Patamar efetivo. Bônus permanentes/temporários devem ficar separados.']);
 }
 if(sum!==budget)out.push(['warn',`Soma dos atributos-base ${sum}; orçamento disponível ${budget}. Ajuste a distribuição ou as trocas.`]);
 for(const chosen of c.powerPicks||[]){const prereqs=[...(chosen.prerequisites||[])];const levelReq=progressionRequirement(chosen.name);if(levelReq&&!prereqs.some(x=>x.toLowerCase()===levelReq.toLowerCase()))prereqs.push(levelReq);for(const pre of prereqs){const base=pre.split(',')[0].trim();if(base&&!c.powerPicks.some(x=>samePowerName(x.name,base)))out.push(['bad',`${chosen.name} exige ${pre}.`]);}}if((c.powerPicks||[]).length>powerBudget(c))out.push(['bad','Escolhas de poder excedidas.']);
 if(num(c.powerToAttributes)+num(c.powerToTraits)+(c.powerPicks||[]).length>powerBudget(c))out.push(['bad','Uma escolha de poder está sendo gasta mais de uma vez ou o limite foi excedido.']);
 if((c.traitsChosen||[]).length>traitsBudget(c))out.push(['bad','Cota de Traits adicionais excedida. Traits de origem/ocupação não entram nessa cota.']);
 if(o?.minRank&&d.rank<o.minRank)out.push(['bad',`A origem ${o.name} exige Rank ${o.minRank} ou maior.`]);
 if(c.originId==='high-tech-pym' && !(c.powerPicks||[]).some(p=>samePowerName(p.name,'Grow 1')||samePowerName(p.name,'Shrink 1')))out.push(['bad','Pym Particles exige escolher Grow 1 e/ou Shrink 1 antes dos demais poderes.']);
 if(c.originId==='special-training'){
  const allowed=['Martial Arts','Melee Weapons','Ranged Weapons','Shield Bearer','Tactics'];
  for(const p of c.powerPicks||[]){
   if(p.basic&&!p.starred)out.push(['bad',`${p.name}: Special Training só permite poderes básicos marcados com asterisco.`]);
   if(!p.basic&&!p.sets?.some(s=>allowed.includes(s))&&!p.originPower&&!p.surprisingOverride)out.push(['bad',`${p.name}: conjunto não permitido por Special Training.`]);
   if(/\s([3-9])$/.test(p.name)&&p.basic)out.push(['bad',`${p.name}: poderes básicos numerados de Special Training limitam-se ao nível 2.`]);
  }
 }
 if(['monstrous-vampire','monstrous-werewolf','spirit-of-vengeance','monstrous-marvel-zombie'].includes(c.originId)&&!c.secondOriginApproved){
  for(const p of c.powerPicks||[]){if(!o?.powers?.some(x=>samePowerName(x,p.name))&&!p.surprisingOverride)out.push(['bad',`${p.name}: a origem selecionada restringe poderes adicionais sem origem secundária aprovada.`]);}
 }
 if(c.originId==='monstrous-marvel-zombie'&&(c.alignment==='Heroic'||hasTrait(c,'Beguiling')))out.push(['bad','Marvel Zombie não pode manter Heroic ou Beguiling conforme o Apêndice B; revise o conceito com o Narrador.']);if(c.secondaryMutationApplied&&!allTags(c).includes('Secondary Mutation'))out.push(['bad','O avanço de Rank está ativo sem a Tag Secondary Mutation.']);if(c.secondaryMutationApplied&&!String(c.originId||'').startsWith('mutant'))out.push(['bad','Secondary Mutation só pode ser aplicado a personagens com origem Mutant.']);if(allTags(c).includes('Secondary Mutation')&&!String(c.originId||'').startsWith('mutant'))out.push(['bad','A Tag Secondary Mutation exige origem Mutant.']);if(['Arakkii','Krakoan','Early Bloomer'].some(t=>allTags(c).includes(t))&&!String(c.originId||'').startsWith('mutant'))out.push(['bad','Arakkii, Krakoan e Early Bloomer exigem origem Mutant.']);if(['External Awareness','Externally Immortal'].some(t=>allTags(c).includes(t)||hasTrait(c,t))&&c.originId!=='mutant-external')out.push(['bad','External Awareness e Externally Immortal são restritos à origem Mutant: External.']);if(hasTrait(c,'Hard to Kill')&&!allTags(c).includes('Deceased'))out.push(['bad','Hard to Kill exige a Tag Deceased.']);if(hasTrait(c,'Hard to Kill')&&c.powerPicks.some(p=>samePowerName(p.name,'Healing Factor')))out.push(['bad','Hard to Kill remove Healing Factor; remova um dos dois conforme a regra.']);if(hasTrait(c,'The Hunger')&&c.originId!=='monstrous-marvel-zombie')out.push(['bad','The Hunger exige a origem infectada Monstrous: Marvel Zombie.']);if(hasTrait(c,'Symbiotic Spider-Blinder')&&!String(c.originId||'').startsWith('symbiote'))out.push(['bad','Symbiotic Spider-Blinder exige vínculo com origem Symbiote.']);if(c.secondOriginId&&!c.secondOriginApproved&&!hasTrait(c,'Extraordinary Origin'))out.push(['bad','Uma origem adicional exige o Trait Extraordinary Origin ou autorização explícita do Narrador.']);if(hasTrait(c,'Big')&&hasTrait(c,'Small'))out.push(['warn','Big e Small estão selecionados simultaneamente; confirme a compatibilidade com o Narrador.']);if((c.powerPicks||[]).some(p=>p.surprisingOverride)&&!hasTrait(c,'Surprising Power'))out.push(['bad','A exceção Surprising Power foi usada sem o Trait correspondente.']);
 if((c.concentrations||[]).length>d.rank)out.push(['bad','Limite de concentração excedido (uma por Rank).']);
 if(c.healthCurrent!==null&&num(c.healthCurrent)<=-d.healthMax)out.push(['bad','Saúde atingiu o limiar de morte indicado na referência.']);
 if(c.focusCurrent!==null&&num(c.focusCurrent)<=-d.focusMax)out.push(['bad','Foco atingiu o limiar de Shattered.']);
 return out;
}
function catalogFill(){const os=[...DATA.origins,...(active().customOrigins||[])].map(x=>`<option value="${esc(x.id)}">${esc(bilingualName(x))}${x.category?' — PERSONALIZADA':''}</option>`).join('');['#originSelect','#creationOrigin','#secondOrigin'].forEach(sel=>{const el=$(sel);if(!el)return;const keep=el.value;el.innerHTML=(sel==='#secondOrigin'?'<option value="">Nenhuma</option>':'<option value="">Selecione...</option>')+os;el.value=keep;});const occ=[...DATA.occupations,...(active().customOccupations||[])].map(x=>`<option value="${esc(x.id)}">${esc(bilingualName(x))}${x.category?' — PERSONALIZADA':''}</option>`).join('');['#occupationSelect','#creationOccupation'].forEach(sel=>{const el=$(sel),keep=el.value;el.innerHTML='<option value="">Selecione...</option>'+occ;el.value=keep;});const sets=[...new Set(DATA.powers.flatMap(p=>p.sets).filter(s=>s&&s!=='Basic Powers'&&s!=='None'))].sort();$('#powerSetFilter').innerHTML='<option value="">Todos os conjuntos</option>'+sets.map(s=>`<option>${esc(s)}</option>`).join('');$('#conditionSelect').innerHTML=DATA.conditions.map(x=>`<option value="${esc(x.name)}">${esc(x.name)} — ${esc(x.pt)}</option>`).join('');$('#traitAddSelect').innerHTML='<option value="">Selecione Traço</option>'+DATA.traits.map(x=>`<option value="${esc(x.name)}">${esc(x.pt||x.name)} (${esc(x.name)})</option>`).join('');$('#tagAddSelect').innerHTML='<option value="">Selecione Tag</option>'+DATA.tags.map(x=>`<option value="${esc(x.name)}">${esc(x.pt||x.name)} (${esc(x.name)})</option>`).join('');}
function fillForm(){const c=active();$$('[data-field]').forEach(el=>{const k=el.dataset.field;if(el.type==='checkbox')el.checked=!!c[k];else if(el.tagName==='SELECT'||el.tagName==='INPUT'||el.tagName==='TEXTAREA')el.value=c[k]??(el.type==='number'?0:'');});$('#originSelect').value=c.originId||'';$('#creationOrigin').value=c.originId||'';$('#secondOrigin').value=c.secondOriginId||'';$('#occupationSelect').value=c.occupationId||'';$('#creationOccupation').value=c.occupationId||'';$('#originSecondOK').checked=!!c.secondOriginApproved;$('#originRankToggle').checked=!!c.originRankActive;$('#secondaryMutationToggle').checked=!!c.secondaryMutationApplied;$('#manualHealthModifier').value=num(c.manualModifiers?.find(m=>m.target==='HealthMax')?.value);$('#manualFocusModifier').value=num(c.manualModifiers?.find(m=>m.target==='FocusMax')?.value);}

function renderAgeStatus(){
 const el=$('#adultStatus');if(!el)return;
 const raw=String(active().age??'').trim();
 if(!raw){el.textContent='Não informada';el.style.color='var(--muted)';return;}
 const age=Number(raw);
 if(!Number.isFinite(age)||age<0){el.textContent='Idade inválida';el.style.color='var(--danger)';return;}
 const adult=age>=18;
 el.textContent=adult?'Maior de idade':'Menor de idade';
 el.style.color=adult?'var(--green)':'var(--yellow)';
}

function renderHeader(){
 const c=active();
 $('#characterSelect').innerHTML=db.characters.map(x=>`<option value="${esc(x.id)}">${esc(x.codename||x.realName||'Sem nome')}</option>`).join('');
 $('#characterSelect').value=c.id;
 $('#heroTitle').textContent=c.codename||c.realName||'Novo personagem';
 $('#rankPill').textContent=`Patamar ${effectiveRank(c)} · ${({Heroic:'Heroico',Villainous:'Vilanesco',Antihero:'Anti-herói',Antivillain:'Antivilão',Vigilante:'Vigilante',Civilian:'Civil',Independent:'Independente',Cosmic:'Entidade cósmica',Neutral:'Neutro',Other:'Outro'}[c.alignment]||'Outro')}`;
 const facts=[];
 if(c.age!==''&&c.age!==null&&c.age!==undefined){const age=Number(c.age);if(Number.isFinite(age)&&age>=0)facts.push(`${age} anos · ${age>=18?'Maior de idade':'Menor de idade'}`);}
 if(c.countryOfOrigin)facts.push(`País de origem: ${c.countryOfOrigin}`);
 if(c.nationality)facts.push(`Nacionalidade: ${c.nationality}`);
 if(c.species)facts.push(`Espécie: ${c.species}`);
 if(c.languages)facts.push(`Idiomas: ${c.languages}`);
 if(c.thanosDisappeared)facts.push('Desapareceu no Estalo · período de 4 anos');
 const q=$('#heroQuickFacts');if(q)q.innerHTML=facts.map((x,i)=>`<span class="hero-fact ${i===facts.length-1&&c.thanosDisappeared?'emphasis':''}">${esc(x)}</span>`).join('');
}
function updateAttributeBudget(c){const sum=Object.values(c.attributes||{}).reduce((x,y)=>x+num(y),0),budget=attrBudget(c);$('#attributeBudgetPill').textContent=`${sum} / ${budget} pontos`;$('#attributeBudgetText').textContent=`Soma dos atributos-base: ${sum} / orçamento ${budget} · limite por atributo: −3 a ${3+effectiveRank(c)}`;$('#attributeProgress').style.width=Math.max(0,Math.min(100,100*sum/Math.max(1,budget)))+'%';}
function renderAttributes(){const c=active(),d=derived(c);$('#attributeInputs').innerHTML=ATTRS.map((a,i)=>`<div class="stat"><div class="k">${PTATTR[a]}</div><div class="v"><input type="number" min="-3" max="${3+effectiveRank(c)}" value="${num(c.attributes?.[a])}" data-attr="${a}"></div><div class="k">Defesa ${d.def[i]}</div><div class="tiny muted">Bônus permanentes e temporários</div><div class="row" style="justify-content:center;margin-top:4px"><input type="number" style="width:48px;font-size:12px;padding:3px" value="${num(c.attributePermanent?.[a])}" data-attr-perm="${a}" title="Modificador permanente"><input type="number" style="width:48px;font-size:12px;padding:3px" value="${num(c.attributeTemporary?.[a])}" data-attr-temp="${a}" title="Modificador temporário"></div></div>`).join('');updateAttributeBudget(c);}
function traitDisplayName(name){const t=DATA.traits.find(x=>x.name===name);if(t)return bilingualName(t);const c=active(),custom=c.customTraitRecords?.find(x=>x.name===name)||c.skillPassives?.find(x=>x.name===name);return custom?bilingualName({...custom,pt:custom.name,nameEn:custom.nameEn||custom.english}):String(name||'');}
function tagDisplayName(name){const t=DATA.tags.find(x=>x.name===name);if(t)return bilingualName(t);const c=active(),custom=c.customTagRecords?.find(x=>x.name===name)||c.customTagLibrary?.find(x=>x.name===name);return custom?bilingualName({...custom,pt:custom.name,nameEn:custom.english||custom.nameEn}):String(name||'');}
function traitOptionsMarkup(term=''){const q=String(term||'').toLowerCase(),c=active();const official=DATA.traits.filter(x=>`${x.name} ${x.pt||''}`.toLowerCase().includes(q)).map(x=>`<option value="${esc(x.name)}">${esc(x.pt||x.name)} (${esc(x.name)}) · Oficial${x.name==='Surprising Power'?' · Repetível':''}</option>`);const custom=(c.customTraits||[]).filter(x=>{const r=c.skillPassives?.find(t=>t.name===x);return `${x} ${r?.nameEn||''}`.toLowerCase().includes(q)&&!DATA.traits.some(t=>t.name===x);}).map(x=>{const r=c.skillPassives?.find(t=>t.name===x);return `<option value="${esc(x)}">${esc(r?bilingualName({...r,pt:r.name,nameEn:r.nameEn}):x)} · Personalizado</option>`;});return '<option value="">Selecione Traço</option>'+official.join('')+custom.join('');}
function tagOptionsMarkup(term=''){const q=String(term||'').toLowerCase(),c=active();const official=DATA.tags.filter(x=>`${x.name} ${x.pt||''}`.toLowerCase().includes(q)).map(x=>`<option value="${esc(x.name)}">${esc(x.pt||x.name)} (${esc(x.name)}) · Oficial</option>`);const custom=(c.customTags||[]).filter(x=>{const d=c.customTagRecords?.find(t=>t.name===x)||c.customTagLibrary?.find(t=>t.name===x);return `${x} ${d?.english||d?.nameEn||''}`.toLowerCase().includes(q)&&!DATA.tags.some(t=>t.name===x);}).map(x=>{const d=c.customTagRecords?.find(t=>t.name===x)||c.customTagLibrary?.find(t=>t.name===x);return `<option value="${esc(x)}">${esc(d?bilingualName({...d,pt:d.name,nameEn:d.english||d.nameEn}):x)} · Personalizada</option>`;});return '<option value="">Selecione Tag</option>'+official.join('')+custom.join('');}
function createDetailedCustomTrait(){
 const c=active(),name=$('#customTraitName').value.trim(),english=$('#customTraitEnglish').value.trim(),origin=$('#customTraitOrigin').value||'Personalizado';
 if(!name)return alert('Informe o nome do Traço em português.');
 if(c.traitsChosen.includes(name)||allTraits(c).includes(name)||c.customTraits.includes(name))return alert('Este Traço já está registrado no personagem.');
 if(c.traitsChosen.length>=traitsBudget(c))return alert('A cota de Traços adicionais está esgotada. O Narrador pode ajustar as escolhas da mesa.');
 const item={id:uid(),name,english,origin,description:$('#customTraitDescription').value,effect:$('#customTraitEffect').value,passive:$('#customTraitPassive').value,conditions:$('#customTraitConditions').value,limitations:$('#customTraitLimitations').value,notes:$('#customTraitNotes').value};
 c.customTraits.push(name);c.traitsChosen.push(name);c.skillPassives.push({id:'skill-'+item.id,name, nameEn:english,origin,description:item.description,effect:item.effect,passive:item.passive,conditions:item.conditions,limitations:item.limitations,notes:item.notes});
 ['customTraitName','customTraitEnglish','customTraitDescription','customTraitEffect','customTraitPassive','customTraitConditions','customTraitLimitations','customTraitNotes'].forEach(id=>{const el=$('#'+id);if(el)el.value='';});
 save();catalogFill();renderAll();alert(`Traço “${name}” registrado como ${origin.toLowerCase()}. O catálogo oficial não foi alterado.`);
}
let editingCustomTagId=null;
function createDetailedCustomTag(){
 const c=active(),name=$('#customTagName').value.trim(),english=$('#customTagEnglish').value.trim();
 if(!name)return alert('Informe o nome da Tag em português.');
 const old=editingCustomTagId?c.customTagRecords.find(x=>x.id===editingCustomTagId):null;
 if(DATA.tags.some(x=>x.name===name)||c.customTagRecords.some(x=>x.name===name&&x.id!==editingCustomTagId))return alert('Esta Tag já está registrada.');
 const item={id:editingCustomTagId||uid(),name,english,category:$('#customTagCategory').value.trim(),description:$('#customTagDescription').value,origin:'Personalizado',favorite:!!old?.favorite};
 if(old){
  c.customTagRecords=c.customTagRecords.map(x=>x.id===editingCustomTagId?item:x);
  c.customTags=c.customTags.map(x=>x===old.name?name:x);
  c.tagsManual=c.tagsManual.map(x=>x===old.name?name:x);
  if(Object.prototype.hasOwnProperty.call(c.tagPassives,old.name)){c.tagPassives[name]=c.tagPassives[old.name];if(old.name!==name)delete c.tagPassives[old.name];}
 }else{c.customTags.push(name);c.customTagRecords.push(item);}
 editingCustomTagId=null;$('#addCustomTag').textContent='Registrar Tag personalizada';
 ['customTagName','customTagEnglish','customTagCategory','customTagDescription'].forEach(id=>{const el=$('#'+id);if(el)el.value='';});
 save();catalogFill();renderAll();
}
function renderCustomTagManager(){
 const el=$('#customTagManagerList');if(!el)return;const c=active(),q=String($('#customTagManagerSearch')?.value||'').toLowerCase();
 const items=(c.customTagRecords||[]).filter(x=>`${x.name} ${x.english||''} ${x.category||''} ${x.description||''}`.toLowerCase().includes(q));
 el.innerHTML=items.length?items.map(x=>`<div class="listitem"><div><strong>${esc(x.name)}${x.english?` (${esc(x.english)})`:''} ${x.favorite?'★':''}</strong><span class="sub">${esc(x.category||'Sem categoria')} · ${esc(x.origin||'Personalizado')}</span>${x.description?`<span class="sub">${esc(x.description)}</span>`:''}</div><div class="actions"><button class="btn small" data-fav-custom-tag="${esc(x.id)}" aria-label="${x.favorite?'Remover favorito':'Favoritar'}">${x.favorite?'★':'☆'}</button><button class="btn small" data-edit-custom-tag="${esc(x.id)}">Editar</button><button class="btn small" data-duplicate-custom-tag="${esc(x.id)}">Duplicar</button><button class="btn small danger" data-delete-custom-tag="${esc(x.id)}">Excluir</button></div></div>`).join(''):'<div class="empty">Nenhuma Tag personalizada corresponde à busca.</div>';
}
function editCustomTag(id){const x=active().customTagRecords.find(t=>t.id===id);if(!x)return;editingCustomTagId=id;$('#customTagName').value=x.name;$('#customTagEnglish').value=x.english||'';$('#customTagCategory').value=x.category||'';$('#customTagDescription').value=x.description||'';$('#addCustomTag').textContent='Salvar edição da Tag';$('#customTagName').focus();}
function duplicateCustomTag(id){const c=active(),x=c.customTagRecords.find(t=>t.id===id);if(!x)return;let name=`${x.name} (cópia)`,n=2;while(c.customTags.includes(name)||DATA.tags.some(t=>t.name===name)){name=`${x.name} (cópia ${n++})`;}const copy={...x,id:uid(),name,favorite:false};c.customTagRecords.push(copy);c.customTags.push(name);save();catalogFill();renderAll();}
function deleteCustomTag(id){const c=active(),x=c.customTagRecords.find(t=>t.id===id);if(!x||!confirm(`Excluir a Tag personalizada “${x.name}”? A anotação de passiva existente será preservada como arquivada.`))return;c.customTagRecords=c.customTagRecords.filter(t=>t.id!==id);c.customTags=c.customTags.filter(t=>t!==x.name);c.tagsManual=c.tagsManual.filter(t=>t!==x.name);save();catalogFill();renderAll();}
function toggleFavoriteCustomTag(id){const x=active().customTagRecords.find(t=>t.id===id);if(!x)return;x.favorite=!x.favorite;save();renderCustomTagManager();}

function renderTraitsTags(){
 const c=active(),granted=allTraits(c),tags=allTags(c),tb=traitsBudget(c);
 $('#grantedTraits').innerHTML=granted.length?granted.map(x=>`<div class="listitem"><div><strong>${esc(traitDisplayName(x))}</strong><span class="sub">Concedido por origem / ocupação / mesa</span></div><span class="pill">Pacote</span></div>`).join(''):'<div class="empty">Nenhum Traço concedido automaticamente.</div>';
 $('#chosenTraits').innerHTML=(c.traitsChosen||[]).length?c.traitsChosen.map((x,i)=>`<div class="listitem"><div><strong>${esc(traitDisplayName(x))}</strong><span class="sub">Escolha adicional · conta na cota</span></div><button class="btn small danger" data-remove-trait="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhum Traço adicional escolhido.</div>';
 $('#traitCountPill').textContent=`${c.traitsChosen.length} / ${tb}`;$('#traitGrantCount').textContent=granted.length;
 const all=[...new Set(tags)];$('#tagCountPill').textContent=all.length;
 $('#tagList').innerHTML=all.length?all.map(t=>{const custom=c.customTagRecords?.find(x=>x.name===t);return `<div class="listitem"><div><strong>${esc(tagDisplayName(t))}</strong>${custom?.category?`<span class="sub">${esc(custom.category)}</span>`:''}${custom?.description?`<span class="sub">${esc(custom.description)}</span>`:''}</div><span class="pill">${custom?'Personalizada':'Tag'}</span></div>`;}).join(''):'<div class="empty">Nenhuma Tag cadastrada.</div>';
 $('#creationTraits').innerHTML=(c.traitsChosen||[]).length?c.traitsChosen.map((x,i)=>`<div class="listitem"><div><strong>${esc(traitDisplayName(x))}</strong><span class="sub">Escolha adicional · conta na cota</span></div><button class="btn small danger" data-remove-trait="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhum Traço adicional escolhido.</div>';
 $('#creationTags').innerHTML=(c.tagsManual||[]).length?c.tagsManual.map((x,i)=>`<div class="listitem"><strong>${esc(tagDisplayName(x))}</strong><button class="btn small danger" data-remove-tag="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhuma Tag manual registrada.</div>';
 renderCustomTagManager();
}
function renderRemovable(arr,type){return (arr||[]).length?arr.map((x,i)=>`<div class="listitem"><strong>${esc(x)}</strong><button class="btn small danger" data-remove-${type}="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhum registro manual.</div>';}
function renderDerived(){
 const c=active(),d=derived(c),baseRank=num(c.rank),rankDelta=d.rank-baseRank;
 const put=(id,value)=>{const el=$('#'+id);if(el)el.textContent=value;};
 put('effectiveRank',d.rank);put('rankSource',`Patamar base ${baseRank}`);put('rankDelta',rankDelta?`${rankDelta>0?'+':''}${rankDelta} ajuste(s)`: 'Sem ajustes');
 put('defensesLine',d.def.join(' / '));put('healthMax',d.healthMax);put('focusMax',d.focusMax);
 put('initiativeValue',(d.initiative>=0?'+':'')+d.initiative);put('karmaMax',c.alignment==='Heroic'?d.rank:0);
 put('baseMultiplier','×'+d.mult);put('speedLine',`${d.run} / ${d.climb} / ${d.jump} / ${d.swim}`);
 const short=['M','A','R','V','E','L'];const defense=$('#defenseTiles');if(defense)defense.innerHTML=d.def.map((v,i)=>`<div title="${PTATTR[ATTRS[i]]}: defesa 10 + atributo"><span>${short[i]}</span><strong>${v}</strong></div>`).join('');
 const healthAdjustment=num(c.manualModifiers?.find(m=>m.target==='HealthMax')?.value),focusAdjustment=num(c.manualModifiers?.find(m=>m.target==='FocusMax')?.value);put('healthFormula',`${d.a.Resilience} × 30 ${healthAdjustment>=0?'+':''}${healthAdjustment}${d.costume?.active?` + traje ${num(d.costume.healthMax)}`:''} · mínimo 10`);
 put('focusFormula',`${d.a.Vigilance} × 30 ${hasTrait(c,'Battle Ready')?'+ 30 (Battle Ready) ':''}${focusAdjustment>=0?'+':''}${focusAdjustment}${d.costume?.active?` + traje ${num(d.costume.focusMax)}`:''} · mínimo 10`);
 put('initiativeFormula',`Vigilância (${d.a.Vigilance})`);put('karmaFormula',c.alignment==='Heroic'?'Alinhamento Heroico · igual ao Rank':'Sem Karma inicial por alinhamento');
 ['speedRun','speedClimb','speedJump','speedSwim'].forEach((id,i)=>put(id,[d.run,d.climb,d.jump,d.swim][i]));
 const mult=$('#attributeMultipliers');if(mult)mult.innerHTML=[['Corpo a Corpo','Melee'],['Agilidade','Agility'],['Ego','Ego'],['Lógica','Logic']].map(([label,key])=>`<span>${label}</span><strong>×${d.damageMultipliers[key]}</strong>`).join('');
 const autoLines=[];const pe=d.powerEffects;if(pe.levels.Mighty)autoLines.push(`Mighty ${pe.levels.Mighty}: +${pe.levels.Mighty} em Corpo a Corpo`);if(pe.levels.Accuracy)autoLines.push(`Accuracy ${pe.levels.Accuracy}: +${pe.levels.Accuracy} em Agilidade`);if(pe.levels.Discipline)autoLines.push(`Discipline ${pe.levels.Discipline}: +${pe.levels.Discipline} em Ego`);if(pe.levels.Brilliance)autoLines.push(`Brilliance ${pe.levels.Brilliance}: +${pe.levels.Brilliance} em Lógica`);if(pe.healthDR)autoLines.push(`Redução automática de Saúde ${pe.healthDR}`);if(pe.focusDR)autoLines.push(`Redução automática de Foco ${pe.focusDR}`);if(pe.flags.additionalLimbs)autoLines.push('Vantagem automática em Corpo a Corpo/Agilidade');if(pe.levels['Heightened Senses'])autoLines.push(`Heightened Senses ${pe.levels['Heightened Senses']}: Vantagem${pe.levels['Heightened Senses']>=2?' dupla':''} em percepção`);if(pe.flags.environmentalProtection)autoLines.push('Environmental Protection: consultar ambientes protegidos na descrição do poder');const pas=$('#powerAutomationSummary');if(pas)pas.textContent=autoLines.length?autoLines.join(' · '):'Nenhum bônus passivo reconhecido nos poderes selecionados.';
 const dp=$('#defensePowerSummary');if(dp)dp.textContent=pe.defenseSubstitutions.length?pe.defenseSubstitutions.join(' · '):'Nenhuma substituição de Defesa por poderes selecionados.';
 const fs=$('#flightSummary');if(fs)fs.textContent=pe.levels.Flight?`Voo em combate: ${d.flightCombat} casas/rodada · fora de combate: ${d.flightOutside} casas/rodada.`:'Voo: não disponível (Flight não selecionado).';
 const breakdown=$('#mechanicsBreakdown');if(breakdown){const rows=[];rows.push(['Patamar efetivo',`${baseRank} ${rankDelta?`+ ${rankDelta}`:''} = ${d.rank}`, 'Patamar base e ajustes especiais ativos (origem, forma ou mutação).']);
 ATTRS.forEach((a,i)=>rows.push([`Defesa · ${PTATTR[a]}`,`10 + ${num(c.attributes?.[a])} + ${num(c.attributePermanent?.[a])} + ${num(c.attributeTemporary?.[a])} = ${d.def[i]}`,'Base 10 + atributo-base + modificador permanente + modificador temporário.']));
 if(d.costume?.active){const suitAttrs=Object.entries(d.costume.attributeBonuses||{}).filter(([,v])=>num(v)!==0).map(([k,v])=>`${PTATTR[k]||k} ${num(v)>0?'+':''}${num(v)}`).join(', ')||'nenhum';rows.push(['Bônus do traje vestido',suitAttrs,`Somente ${d.costume.name}: aplicado por estar vestido, habilitado e aprovado pelo Narrador. Não altera os valores-base.`]);rows.push(['Bônus do traje · Saúde/Foco/DR/deslocamento',`Saúde ${d.costume.healthMax>=0?'+':''}${d.costume.healthMax}; Foco ${d.costume.focusMax>=0?'+':''}${d.costume.focusMax}; DR ${d.costume.damageReduction}; deslocamento ${d.costume.speed>=0?'+':''}${d.costume.speed}`, 'Equipamento separado dos valores naturais; ao retirar o traje, estes bônus deixam de ser considerados.']);}
 const hm=num(c.manualModifiers?.find(m=>m.target==='HealthMax')?.value);rows.push(['Saúde máxima',`Resiliência ${d.a.Resilience} × 30 ${hm>=0?'+':''}${hm} = ${d.healthMax}`,'Inclui o ajuste manual cadastrado e respeita o mínimo de 10 pontos.']);
 const battle=hasTrait(c,'Battle Ready')?30:0,fm=num(c.manualModifiers?.find(m=>m.target==='FocusMax')?.value);rows.push(['Foco máximo',`Vigilância ${d.a.Vigilance} × 30 + ${battle} + ${fm} = ${d.focusMax}`,'Battle Ready, ajuste manual cadastrado e mínimo de 10 pontos, quando aplicáveis.']);
 rows.push(['Iniciativa',`Vigilância = ${d.initiative}`,'Valor calculado pelo atributo total de Vigilância.']);rows.push(['Karma inicial',c.alignment==='Heroic'?`Patamar efetivo = ${d.rank}`:'0 · alinhamento não heroico','Regra atualmente implementada na ficha.']);
 rows.push(['Multiplicador-base',`×${d.rank}`,'Derivado do Patamar efetivo nesta implementação.']);Object.entries(d.powerEffects.damageBonus).forEach(([a,v])=>{if(v)rows.push([`Bônus de poder · ${PTATTR[a]}`,`+${v}`,`Aplicado ao multiplicador de dano de ${PTATTR[a]} por poder básico selecionado.`]);});if(d.powerEffects.healthDR)rows.push(['Redução automática de dano à Saúde',String(d.powerEffects.healthDR),'Maior entre Sturdy e Reinforced Skeleton; efeitos de redução não se acumulam.']);if(d.powerEffects.focusDR)rows.push(['Redução automática de dano ao Foco',String(d.powerEffects.focusDR),'Derivada do maior nível de Uncanny selecionado.']);rows.push(['Corrida',`5 + piso(Agilidade ${Math.max(0,d.a.Agility)} ÷ 5) ${hasTrait(c,'Big')?'+ 1 (Big)':''} ${hasTrait(c,'Small')?'− 1 (Small)':''} = ${d.run}`,'Ajustes de porte entram pelos Traits Grande/Pequeno.']);rows.push(['Escalada / Salto / Natação',`arredondamento para cima de Corrida ÷ 2 = ${d.climb}`,'Os três valores usam a mesma regra resumida atualmente implementada.']);
 breakdown.innerHTML=rows.map(r=>`<div class="breakdown-item"><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong><small>${esc(r[2])}</small></div>`).join('');}
 const pending=[];const manualPowers=(c.powerPicks||[]).filter(p=>!powerAutomationInfo(p.name).label.startsWith('Automático'));if(manualPowers.length)pending.push(`${manualPowers.length} poder(es) com efeito contextual ainda exigem resolução na mesa: ${manualPowers.slice(0,6).map(p=>p.name).join(', ')}${manualPowers.length>6?'…':''}.`);const activeOrigin=origin(c.originId);if(activeOrigin&&(activeOrigin.specialDamageMultiplier||activeOrigin.specialKarma))pending.push('A origem possui modificadores especiais de dano/Karma cadastrados; a aplicação integral ainda exige conferência.');if(c.inventory?.length)pending.push('Equipamentos/itens seguem com bônus e efeitos manuais; o cadastro não presume estatísticas de cada item.');if(c.forms?.length)pending.push('Formas alternativas seguem com modificadores e condições de ativação manuais.');put('pendingEffects',pending.length?pending.join(' '):'Os poderes básicos reconhecidos estão integrados aos cálculos. Nenhum efeito contextual pendente foi identificado.');put('pendingEffectsCount',pending.length?`${pending.length} pendência(s)`:'0 pendentes');
 put('powerBudget',powerBudget(c));put('powerCount',c.powerPicks.length);put('themeBonus',themeBonus(c));put('powerTrades',`${num(c.powerToAttributes)} / ${num(c.powerToTraits)}`);put('traitBudget',traitsBudget(c));const v=validation(c);put('validationCount',v.filter(x=>x[0]==='bad').length+' erros');put('powerBudget2',powerBudget(c));put('powerUsed2',c.powerPicks.length+num(c.powerToAttributes)+num(c.powerToTraits));put('powerSetsCount',distinctPowerSets(c).size);put('themeBonus2',themeBonus(c));const warnings=$('#characterWarnings');if(warnings)warnings.innerHTML=v.length?v.map(x=>`<div class="listitem"><span>${esc(x[1])}</span><span class="pill ${x[0]==='bad'?'bad':'warn'}">${x[0]==='bad'?'Erro':'Aviso'}</span></div>`).join(''):'<div class="notice success">Nenhuma inconsistência encontrada nos campos que esta versão consegue verificar.</div>';
}
function renderOriginOccupation(){
 const c=active(),o=origin(c.originId),o2=c.secondOriginApproved?origin(c.secondOriginId):null,occ=occupation(c.occupationId);
 const display=r=>bilingualName(r);
 const listNames=(items,fn)=>Array.isArray(items)&&items.length?items.map(fn).join(', '):'Nenhum';
 $('#originDetail').textContent=o?`${display(o)} · PDF p. ${o.page||'referência não localizada'}. ${o.restrictions||'Sem restrição resumida neste cadastro.'}`:'Selecione uma origem.';
 $('#originPackage').innerHTML=o?`<div class="listitem"><div><strong>Traits</strong><span class="sub">${esc(listNames(o.traits,traitDisplayName))}</span></div></div><div class="listitem"><div><strong>Tags</strong><span class="sub">${esc(listNames(o.tags,tagDisplayName))}</span></div></div>${o2?`<div class="listitem"><div><strong>Origem adicional</strong><span class="sub">${esc(display(o2))}</span></div></div>`:''}`:'<div class="empty">Sem pacote de origem.</div>';
 const originPowerEntries=[...(o?.powers||[]).map(p=>({name:p,source:display(o)})),...(o2?.powers||[]).map(p=>({name:p,source:display(o2)}))];
 $('#originPowerOptions').innerHTML=originPowerEntries.length?originPowerEntries.map(entry=>{const p=entry.name,have=c.powerPicks.some(x=>samePowerName(x.name,p));return `<div class="listitem"><div><strong>${esc(powerDisplayName(p))}</strong><span class="sub">${esc(entry.source)} · ${have?'Já selecionado':'Escolha de origem · consome uma escolha de poder'}</span></div><button class="btn small ${have?'':'primary'}" data-origin-power="${esc(p)}" ${have?'disabled':''}>${have?'Adicionado':'Adicionar'}</button></div>`}).join(''):'<div class="empty">As origens selecionadas não listam poderes próprios no resumo.</div>';
 $('#occupationDetail').textContent=occ?`${display(occ)} · pacote de ocupação · PDF p. ${occ.page||'referência não localizada'}.`:'Selecione uma ocupação.';
 $('#occupationPackage').innerHTML=occ?`<div class="listitem"><div><strong>Traits</strong><span class="sub">${esc(listNames(occ.traits,traitDisplayName))}</span></div></div><div class="listitem"><div><strong>Tags</strong><span class="sub">${esc(listNames(occ.tags,tagDisplayName))}</span></div></div>`:'<div class="empty">Sem pacote de ocupação.</div>';
 $('#originRankToggle').checked=!!c.originRankActive;$('#werewolfFormToggle').checked=!!c.alternateFormActive;$('#originSecondOK').checked=!!c.secondOriginApproved;$('#secondaryMutationToggle').checked=!!c.secondaryMutationApplied;$('#secondOrigin').value=c.secondOriginId||'';
}
function canonicalPowerName(name){const n=String(name||'').trim();const aliases={'Mighty 1':'Mighty','Grow 1':'Grow','Animal Communication: Bats/Rodents':'Animal Communication'};return aliases[n]||n;}function samePowerName(a,b){return canonicalPowerName(a).toLowerCase()===canonicalPowerName(b).toLowerCase();}function originGrantsPower(c,name){const os=[origin(c.originId),...(c.secondOriginApproved?[origin(c.secondOriginId)]:[])].filter(Boolean);return os.some(o=>(o.powers||[]).some(x=>samePowerName(x,name)));}function findPower(name){const direct=DATA.powers.find(p=>p.name.toLowerCase()===String(name).toLowerCase());if(direct)return direct;const alias=canonicalPowerName(name);const core=DATA.powers.find(p=>p.name.toLowerCase()===alias.toLowerCase());if(core)return core;return DATA.narrativePowers.find(p=>p.name.toLowerCase()===String(name).toLowerCase())||null;}function powerDisplayName(name){const p=findPower(name);if(p)return bilingualName(p);const custom=active().customPowers?.find(x=>x.name===name);return custom?bilingualName({...custom,pt:custom.name,nameEn:custom.nameEn||custom.english}):String(name||'');}
const POWER_AUTO_RULES={
 'Accuracy':{label:'Automático',text:'Soma o nível ao multiplicador de dano de Agilidade e aos testes de Agilidade que não sejam ataques.'},
 'Brilliance':{label:'Automático',text:'Soma o nível ao multiplicador de dano de Lógica e aos testes de Lógica que não sejam ataques.'},
 'Discipline':{label:'Automático',text:'Soma o nível ao multiplicador de dano de Ego e aos testes de Ego que não sejam ataques.'},
 'Mighty':{label:'Automático',text:'Soma o nível ao multiplicador de dano de Corpo a Corpo e aos testes de Corpo a Corpo que não sejam ataques; também ajusta capacidade de erguer/carrear.'},
 'Sturdy':{label:'Automático',text:'Aplica Redução de Dano à Saúde igual ao nível. Reduções não se acumulam: vale a maior.'},
 'Uncanny':{label:'Automático',text:'Reduz o multiplicador de dano recebido pelo Foco conforme o nível.'},
 'Reinforced Skeleton':{label:'Automático',text:'Aplica Redução de Dano à Saúde 1, substituída por uma redução maior se houver.'},
 'Additional Limbs':{label:'Automático',text:'Concede uma Vantagem em testes de Corpo a Corpo e Agilidade; membros adicionais não geram Vantagens extras.'},
 'Brawling':{label:'Automático',text:'Permite usar a Defesa de Corpo a Corpo contra ataques de Agilidade.'},
 'Evasion':{label:'Automático',text:'Permite usar a Defesa de Agilidade contra ataques de Corpo a Corpo.'},
 'Integrity':{label:'Automático',text:'Permite usar a Defesa de Lógica contra ataques de Ego.'},
 'Wisdom':{label:'Automático',text:'Permite usar a Defesa de Ego contra ataques de Lógica.'},
 'Heightened Senses':{label:'Automático',text:'Concede Vantagem (nível 1) ou Vantagem Dupla (nível 2) em testes de Vigilância para perceber; afeta também testes inimigos para passar despercebidos.'},
 'Flight':{label:'Automático',text:'Calcula a velocidade de voo: Patamar × Corrida em combate; fora de combate, 3× (Flight 1) ou até 50× (Flight 2).'},
 'Healing Factor':{label:'Automático',text:'Recupera Saúde igual à Resiliência ao fim do turno do próprio personagem; a ficha dispara isso ao encerrar o turno do combatente associado.'},
 'Environmental Protection':{label:'Contextual',text:'Registra proteção contra frio/calor extremos, pressão oceânica, radiação intensa e/ou vácuo. A escolha exata do ambiente protegido continua sendo definida na mesa.'}
};
function powerRootAndLevel(name){const n=String(name||'').trim();const roots=['Accuracy','Brilliance','Discipline','Mighty','Sturdy','Uncanny','Heightened Senses','Flight'];for(const root of roots){const m=n.match(new RegExp('^'+root.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\$&')+'(?:\\s+(\\d+))?$','i'));if(m)return {root,level:Math.max(1,Number(m[1]||1))};}return {root:n,level:1};}
function powerAutomationInfo(name){const parsed=powerRootAndLevel(name),key=parsed.root;return POWER_AUTO_RULES[key]||{label:'Contextual',text:'O poder permanece cadastrado, mas o seu efeito específico exige interpretação do texto e do contexto de jogo.'};}
function powerEffects(c){
 const levels={Accuracy:0,Brilliance:0,Discipline:0,Mighty:0,Sturdy:0,Uncanny:0,'Heightened Senses':0,Flight:0};
 const flags={additionalLimbs:false,brawling:false,evasion:false,integrity:false,wisdom:false,reinforcedSkeleton:false,healingFactor:false,environmentalProtection:false};
 for(const pick of c.powerPicks||[]){const n=String(pick.name||'').trim(),parsed=powerRootAndLevel(n);if(Object.prototype.hasOwnProperty.call(levels,parsed.root))levels[parsed.root]=Math.max(levels[parsed.root],parsed.level);else if(n.toLowerCase()==='additional limbs')flags.additionalLimbs=true;else if(n.toLowerCase()==='brawling')flags.brawling=true;else if(n.toLowerCase()==='evasion')flags.evasion=true;else if(n.toLowerCase()==='integrity')flags.integrity=true;else if(n.toLowerCase()==='wisdom')flags.wisdom=true;else if(n.toLowerCase()==='reinforced skeleton')flags.reinforcedSkeleton=true;else if(n.toLowerCase()==='healing factor')flags.healingFactor=true;else if(n.toLowerCase()==='environmental protection')flags.environmentalProtection=true;}
 const damageBonus={Melee:levels.Mighty,Agility:levels.Accuracy,Ego:levels.Discipline,Logic:levels.Brilliance};
 const testBonus={Melee:levels.Mighty,Agility:levels.Accuracy,Ego:levels.Discipline,Logic:levels.Brilliance};
 const healthDR=Math.max(levels.Sturdy,flags.reinforcedSkeleton?1:0),focusDR=levels.Uncanny;
 const defenseSubstitutions=[];if(flags.brawling)defenseSubstitutions.push('Brawling: defesa de Corpo a Corpo contra ataques de Agilidade');if(flags.evasion)defenseSubstitutions.push('Evasion: defesa de Agilidade contra ataques de Corpo a Corpo');if(flags.integrity)defenseSubstitutions.push('Integrity: defesa de Lógica contra ataques de Ego');if(flags.wisdom)defenseSubstitutions.push('Wisdom: defesa de Ego contra ataques de Lógica');
 return {levels,flags,damageBonus,testBonus,healthDR,focusDR,defenseSubstitutions,passiveCount:(c.powerPicks||[]).filter(p=>powerAutomationInfo(p.name).label.startsWith('Automático')).length,contextualCount:(c.powerPicks||[]).filter(p=>powerAutomationInfo(p.name).label==='Contextual').length};
}
function defenseAgainstAttribute(c,attackAttribute){const d=derived(c),p=d.powerEffects;let use=attackAttribute;if(attackAttribute==='Agility'&&p.flags.brawling)use='Melee';else if(attackAttribute==='Melee'&&p.flags.evasion)use='Agility';else if(attackAttribute==='Ego'&&p.flags.integrity)use='Logic';else if(attackAttribute==='Logic'&&p.flags.wisdom)use='Ego';return {attribute:use,value:10+d.a[use],changed:use!==attackAttribute};}
function selectedPowerName(p){return p.name||'';}
function progressionRequirement(name){const m=String(name).match(/^(.*?)\s+([2-9])$/);return m?`${m[1]} ${Number(m[2])-1}`:null;}
function powerRequirementStatus(c,p,override=false){
 let missing=[];const pSets=Array.isArray(p.sets)?p.sets:[];
 if(p.narrativeOnly&&!originGrantsPower(c,p.name))missing.push('Poder narrativo só pode ser escolhido quando concedido pela origem e aprovado pelo Narrador');
 if(p.minRank&&effectiveRank(c)<p.minRank&&!override)missing.push(`Rank ${p.minRank}`);
 if(p.requiredOrigin&&c.originId!==p.requiredOrigin&&!(c.secondOriginApproved&&c.secondOriginId===p.requiredOrigin)&&!override)missing.push(`Exige origem ${p.requiredOrigin}`);
 const reqs=[...(p.prerequisites||[])];
 const selectedLevelName=(p.level&&p.level.from===1)?`${p.name} 1`:p.name;
 const progression=progressionRequirement(selectedLevelName);if(progression&&!reqs.some(x=>x.toLowerCase()===progression.toLowerCase()))reqs.push(progression);
 for(const pre of reqs){if(!pre)continue;const base=pre.split(',')[0].trim();if(!c.powerPicks.some(x=>samePowerName(x.name,base)))missing.push(`Pré-requisito: ${pre}`);}
 if(c.originId==='special-training'&&!override){
  const allowed=['Martial Arts','Melee Weapons','Ranged Weapons','Shield Bearer','Tactics'];
  if(p.basic&&!p.starred)missing.push('básico não marcado para Special Training');
  if(!p.basic&&!pSets.some(s=>allowed.includes(s))&&!originGrantsPower(c,p.name))missing.push('conjunto não permitido por Special Training');
  
 }
 if(['monstrous-vampire','monstrous-werewolf','spirit-of-vengeance'].includes(c.originId)&&!c.secondOriginApproved&&!override&&!originGrantsPower(c,p.name))missing.push('restrição de origem');
 if(c.originId==='magic-chaos'&&!allTags(c).includes('Chaotic')&&pSets.some(s=>s==='Magic: Chaos'))missing.push('exige Tag Chaotic');
 if(c.originId==='magic-demonic'&&!allTags(c).includes('Cursed')&&pSets.some(s=>s==='Magic: Demonic'))missing.push('exige Tag Cursed');
 if(c.originId==='magic-sorcery'&&!allTags(c).includes('Sorcerous')&&pSets.some(s=>s==='Magic: Sorcery'))missing.push('exige Tag Sorcerous');
 return missing;
}
function surprisingPowerTraitCount(c){return [...allTraits(c),...(c.traitsChosen||[])].filter(x=>String(x).toLowerCase()==='surprising power').length;}
function surprisingPowerCharges(c){const total=surprisingPowerTraitCount(c),used=(c.powerPicks||[]).filter(p=>p.surprisingOverride).length,legacyUsed=used===0&&c.surprisingPowerUsed?1:0;return Math.max(0,total-Math.max(used,legacyUsed));}
function updateSurprisingPowerState(c,removedOverride=false){const total=surprisingPowerTraitCount(c),used=(c.powerPicks||[]).filter(p=>p.surprisingOverride).length;if(used>0)c.surprisingPowerUsed=used>=total;else if(removedOverride)c.surprisingPowerUsed=false;}
function canSpendSurprisingPower(c,missing){if(surprisingPowerCharges(c)<=0||!missing.length)return false;return missing.every(x=>/^Rank \d+$/i.test(x)||/^Exige origem /i.test(x)||x==='restrição de origem'||/Special Training/i.test(x));}
function addPower(name,override=false,setChoice=null){
 const c=active(),p=findPower(name);if(!p)return alert('Poder não encontrado no catálogo indexado.');const originPower=originGrantsPower(c,name)||originGrantsPower(c,p.name);if(p.narrativeOnly&&!originPower)return alert('Este é um poder narrativo do Apêndice B. Só pode entrar na ficha quando estiver concedido pela origem selecionada e aprovado pelo Narrador.');
 const selectedName=(p.level&&p.level.from===1)?`${p.name} 1`:p.name;
 if(c.originId==='high-tech-pym' && !(c.powerPicks||[]).some(x=>samePowerName(x.name,'Grow 1')||samePowerName(x.name,'Shrink 1')) && !['Grow 1','Shrink 1'].some(x=>samePowerName(x,selectedName)))return alert('A origem Pym Particles exige selecionar Grow 1 e/ou Shrink 1 antes dos outros poderes.');
 if(c.powerPicks.some(x=>samePowerName(x.name,selectedName)))return alert('Esse nível de poder já está na ficha.');
 const used=c.powerPicks.length+num(c.powerToAttributes)+num(c.powerToTraits);if(used>=powerBudget(c))return alert('Não há escolhas de poder disponíveis. Ajuste primeiro o orçamento.');
 const miss=powerRequirementStatus(c,p,override);if(miss.length)return alert('Poder bloqueado:\n• '+miss.join('\n• '));
 if(override&&surprisingPowerCharges(c)<=0)return alert('Surprising Power precisa estar escolhido e ainda ter uma utilização disponível.');
 const isNarrative=!!p.narrativeOnly,isBasic=!!p.basic||isNarrative,sets=Array.isArray(p.sets)?p.sets:[];const set=isNarrative?'Poder narrativo (origem)':p.basic?'Basic Powers':(setChoice||sets[0]||'');
 c.powerPicks.push({id:p.id,name:selectedName,catalogName:p.name,levelValue:p.level?.from===1?1:null,levelRange:p.level||null,sets,basic:isBasic,starred:!!p.starred,minRank:p.minRank,prerequisites:p.prerequisites||[],setChoice:set,originPower,surprisingOverride:override,narrativeOnly:isNarrative});
 if(override)updateSurprisingPowerState(c);save();renderAll();
}
function removePower(i){const c=active(),removed=c.powerPicks.splice(i,1)[0];updateSurprisingPowerState(c,!!removed?.surprisingOverride);save();renderAll();}
function renderSelectedPowers(){const c=active();$('#selectedPowers').innerHTML=c.powerPicks.length?c.powerPicks.map((p,i)=>{const info=powerAutomationInfo(p.name),auto=info.label.startsWith('Automático');return `<div class="listitem"><div><strong>${esc(powerDisplayName(p.name))}</strong><span class="sub">${esc(p.setChoice||'Basic Powers')} · ${p.originPower?'Origem':'Escolha'}${p.surprisingOverride?' · exceção Surprising Power':''}</span><span class="pill ${auto?'ok':'warn'}">${esc(info.label)}</span><span class="sub">${esc(info.text)}</span></div><div class="actions"><button class="btn small" data-power-detail="${i}">Detalhes</button><button class="btn small danger" data-remove-power="${i}">×</button></div></div>`;}).join(''):'<div class="empty">Nenhum poder selecionado.</div>';$('#powerTree').innerHTML=c.powerPicks.length?c.powerPicks.map(p=>`<div class="listitem"><div><strong>${esc(powerDisplayName(p.name))}</strong><span class="sub">Pré-requisitos: ${esc(p.prerequisites.join(', ')||'nenhum registrado')}</span></div><span class="pill ${p.prerequisites.length?'warn':'ok'}">${p.prerequisites.length?'Dependência':'Inicial'}</span></div>`).join(''):'<div class="empty">Adicione poderes para visualizar seus pré-requisitos. Árvores integrais do apêndice não estão modeladas visualmente.</div>';}

function powerCanBeChosenNow(c,p){
 const selectedName=(p.level&&p.level.from===1)?`${p.name} 1`:p.name;
 if((c.powerPicks||[]).some(x=>samePowerName(x.name,selectedName)))return false;
 const used=(c.powerPicks||[]).length+num(c.powerToAttributes)+num(c.powerToTraits);
 if(used>=powerBudget(c))return false;
 if(c.originId==='high-tech-pym'&&!(c.powerPicks||[]).some(x=>samePowerName(x.name,'Grow 1')||samePowerName(x.name,'Shrink 1'))&&!['Grow 1','Shrink 1'].some(x=>samePowerName(x,selectedName)))return false;
 const missing=powerRequirementStatus(c,p,false);
 if(!missing.length)return true;
 // The official Surprising Power exception is represented as an explicit override option.
 return canSpendSurprisingPower(c,missing);
}
function renderPowerCatalog(){
 const q=$('#powerSearch').value.trim().toLowerCase(),set=$('#powerSetFilter').value,src=$('#powerSourceFilter').value,c=active();
 const onlyEligible=db.settings?.eligiblePowersOnly!==false,filter=$('#eligiblePowerFilter');if(filter)filter.checked=onlyEligible;
 const list=DATA.powers.filter(p=>(!q||(p.name+' '+(p.pt||'')+' '+(p.sets||[]).join(' ')+' '+(p.prerequisites||[]).join(' ')).toLowerCase().includes(q))&&(!set||(p.sets||[]).includes(set))&&(!src||p.source===src)&&(!onlyEligible||powerCanBeChosenNow(c,p)));
 $('#powerResultsCount').textContent=`${list.length} de ${DATA.powers.length} poderes no catálogo${onlyEligible?' · filtro de elegibilidade ativo':' · catálogo completo'}. Os 21 poderes narrativos e 8 limitações narrativas ficam em seções próprias e não são escolhas comuns. Poderes não automatizados continuam registrados para consulta e resolução pelo Narrador.`;
 $('#powerCatalog').innerHTML=list.map(p=>{
  const miss=powerRequirementStatus(c,p),added=c.powerPicks.some(x=>samePowerName(x.name,p.name)),auto=powerAutomationInfo(p.name),canOverride=canSpendSurprisingPower(c,miss);
  return `<div class="catalog-item"><div><strong>${esc(powerDisplayName(p.name))}</strong><div class="meta">${p.level?`Progressão ${p.level.from}–${p.level.to} · `:''}${esc(p.basic?'Poder básico':(p.sets||[]).join(' / '))} · ${p.minRank?'Rank '+p.minRank+'+ · ':''}${p.page?'PDF p. '+p.page:'Ref. índice pp. 92–96'} ${p.prerequisites?.length?'· Pré: '+esc(p.prerequisites.join(', ')):''}</div><div class="meta">${esc(auto.label)} · ${esc(auto.text)}</div><div class="meta">${esc(p.action||'Ação não catalogada')} · ${esc(p.duration||'Duração não catalogada')} · ${esc(p.cost||'Não especificado no resumo')}${p.source?' · '+esc(p.source):''}</div></div><div class="stack power-actions"><button class="btn small primary" data-add-power="${esc(p.name)}" ${added||miss.length?'disabled':''}>${added?'Adicionado':miss.length?'Bloqueado':'Adicionar'}</button>${miss.length?`<span class="tiny dangertext">${esc(miss.join('; '))}</span>${canOverride?`<button class="btn small" data-add-power-override="${esc(p.name)}">Usar Surprising Power</button>`:''}`:''}</div></div>`;
 }).join('')||'<div class="empty">Nenhum poder disponível com os filtros atuais. Desative o filtro de elegibilidade para consultar todo o catálogo.</div>';
}
function showPowerDetail(i){const c=active(),p=c.powerPicks[i];if(!p)return;const data=findPower(p.name),auto=powerAutomationInfo(p.name),pe=powerEffects(c),root=powerRootAndLevel(p.name).root;const permanent=auto.label.startsWith('Automático')||String(data?.duration||'').toLowerCase().includes('permanente');const effectLine=auto.label.startsWith('Automático')?`<div class="notice success"><b>Automação ativa:</b> ${esc(auto.text)}</div>`:`<div class="notice"><b>Resolução contextual:</b> ${esc(auto.text)} O custo, ação e concentração são registrados quando os metadados estão disponíveis; o efeito específico continua dependendo do contexto e da decisão do Narrador.</div>`;const button=permanent?'':'<button class="btn primary" id="useThisPower" data-use-power="'+i+'">Usar poder / registrar uso</button>';openModal(powerDisplayName(p.name),`<p><b>Conjunto atribuído:</b> ${esc(p.setChoice||'Poder básico')}</p><p><b>Pré-requisitos registrados:</b> ${esc((p.prerequisites||[]).join(', ')||'Nenhum')}</p><p><b>Ação:</b> ${esc(data?.action||'Não catalogada')}</p><p><b>Duração:</b> ${esc(data?.duration||'Não catalogada')}</p><p><b>Alcance:</b> ${esc(data?.range||'Não catalogado')}</p><p><b>Custo:</b> ${esc(data?.cost||'Não especificado no resumo')}</p><p><b>Referência:</b> PDF, p. ${data?.page||'não localizada'}.</p>${data?.summary?`<p><b>Resumo narrativo:</b> ${esc(data.summary)}</p>`:''}${data?.restriction?`<p><b>Restrição:</b> ${esc(data.restriction)}</p>`:''}${effectLine}${permanent?'<p class="tiny muted">Poder permanente: fica ativo enquanto estiver selecionado, sem botão de uso ou gasto de Foco.</p>':button}`);}
function renderExpansionDashboard(){const put=(id,n)=>{const el=document.getElementById(id);if(el)el.textContent=String(n)};put('expOriginCount',DATA.origins.length);put('expOccupationCount',DATA.occupations.length);put('expTraitCount',DATA.traits.length);put('expTagCount',DATA.tags.length);put('expPowerCount',DATA.powers.length);}
function renderLibrary(){const type=$('#libraryType').value,q=$('#librarySearch').value.trim().toLowerCase();let arr=DATA[type]||[];if(type==='custom')arr=customCatalog();const filtered=arr.filter(x=>{const t=JSON.stringify(x).toLowerCase();return !q||t.includes(q);});$('#libraryCount').textContent=`${filtered.length} registro(s) encontrados.`;$('#libraryResults').innerHTML=filtered.map(x=>{const name=bilingualName(x)||x.name||x.pt||'Registro';const meta=[x.sets?.join(', '),x.source,x.rank?`Rank ${x.rank}`:'',x.page?`PDF p. ${x.page}`:'',(!x.pt&&x.name?'Nome original em inglês · tradução revisada pendente':'')].filter(Boolean).join(' · ');return `<div class="catalog-item"><div><strong>${esc(name)}</strong><div class="meta">${esc(meta||x.variant||'Registro')}</div>${x.restrictions?`<div class="meta">${esc(x.restrictions)}</div>`:''}${x.restriction?`<div class="meta">Limitação: ${esc(x.restriction)}</div>`:''}${x.summary?`<div class="meta">${esc(x.summary)}</div>`:''}${x.description?`<div class="meta">${esc(x.description)}</div>`:''}${x.prerequisites?.length?`<div class="meta">Pré-requisitos: ${esc(x.prerequisites.join(', '))}</div>`:''}</div><span class="navbadge">${esc(x.category||type)}</span></div>`}).join('')||'<div class="empty">Nenhum resultado encontrado.</div>'; }
function customCatalog(){const co=DATA.customOptions||{};return [...(co.origins||[]).map(x=>({...x,category:'Origem proposta · não oficial'})),...(co.professions||[]).map(x=>({name:x,category:'Profissão / especialização narrativa'})),...(co.traits||[]).map(x=>({name:x,category:'Trait proposto · não balanceado'})),...(co.tags||[]).map(x=>({name:x,category:'Tag proposta · não oficial'})),...(active().customOrigins||[]).map(x=>({...x,category:'Origem personalizada da mesa'})),...(active().customOccupations||[]).map(x=>({...x,category:'Ocupação personalizada da mesa'})),...(active().customTraits||[]).map(x=>({name:x,category:'Trait personalizado da mesa'})),...(active().customTags||[]).map(x=>({name:x,category:'Tag personalizada da mesa'}))];}
function renderPlay(){const c=active(),d=derived(c);if(c.healthCurrent===null)c.healthCurrent=d.healthMax;else c.healthCurrent=Math.min(num(c.healthCurrent),d.healthMax);if(c.focusCurrent===null)c.focusCurrent=d.focusMax;else c.focusCurrent=Math.min(num(c.focusCurrent),d.focusMax);if(c.karmaCurrent===null)c.karmaCurrent=c.alignment==='Heroic'?d.rank:0;$('#healthCurrent').value=c.healthCurrent;$('#focusCurrent').value=c.focusCurrent;$('#karmaCurrent').value=c.karmaCurrent;$('#damageReduction').value=c.damageReduction||0;$('#healthNowText').textContent=`${c.healthCurrent} / ${d.healthMax}`;const lostEl=$('#healthLostText');if(lostEl)lostEl.textContent=`Pontos de Saúde perdidos: ${Math.max(0,d.healthMax-num(c.healthCurrent))}`;$('#focusNowText').textContent=`${c.focusCurrent} / ${d.focusMax}`;const focusLostEl=$('#focusLostText');if(focusLostEl)focusLostEl.textContent=`Pontos de Foco perdidos: ${Math.max(0,d.focusMax-num(c.focusCurrent))}`;$('#karmaNowText').textContent=`${c.karmaCurrent} / ${c.alignment==='Heroic'?d.rank:0}`;$('#damageReductionText').textContent=d.effectiveHealthDR;$('#focusReductionText').textContent=d.powerEffects.focusDR;const healing=$('#healingFactorControl');if(healing){healing.hidden=!d.powerEffects.flags.healingFactor;$('#healingFactorCombatantName').value=c.healingFactorCombatantName||c.codename||c.realName||'';$('#healingFactorHint').textContent=d.powerEffects.flags.healingFactor?(c.combatants.length?'A ficha recupera Saúde automaticamente ao encerrar o turno do combatente associado.':'Healing Factor ativo: fora de combate, use o botão para aplicar a regeneração de um turno (Resiliência).'):'Healing Factor não selecionado.';$('#applyHealingFactor').textContent=c.combatants.length?'Regeneração automática no turno':'Aplicar regeneração (+Resiliência)';$('#applyHealingFactor').disabled=!!c.combatants.length;}$('#activeConditions').innerHTML=c.conditions.length?c.conditions.map((x,i)=>`<div class="listitem"><div><strong>${esc(x.name)}</strong><span class="sub">${esc(x.duration||'Duração não informada')} · ${esc(x.source||'Aplicação manual')}</span></div><button class="btn small danger" data-remove-condition="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhuma condição ativa.</div>';$('#conditionSelect').value=DATA.conditions[0]?.name||'';$('#concentrationCount').textContent=`${c.concentrations.length} / ${d.rank}`;$('#concentrationPower').innerHTML='<option value="">Selecione poder</option>'+c.powerPicks.filter(p=>{const dat=findPower(p.name);return (dat?.duration||'').toLowerCase().includes('concentra');}).map(p=>`<option value="${esc(p.name)}">${esc(powerDisplayName(p.name))}</option>`).join('');$('#concentrationList').innerHTML=c.concentrations.length?c.concentrations.map((p,i)=>`<div class="listitem"><strong>${esc(p)}</strong><button class="btn small danger" data-remove-concentration="${i}">Encerrar</button></div>`).join(''):'<div class="empty">Nenhuma concentração ativa.</div>';$('#initiativeTable').innerHTML=c.combatants.length?c.combatants.map((x,i)=>`<div class="listitem"><div><strong>${i+1}. ${esc(x.name)}</strong><span class="sub">Iniciativa ${x.initiative} · ${x.surprised?'Surpreso · ':''}${x.standard?'Ação padrão usada · ':''}${x.move?'Movimento usado · ':''}${x.reaction?'Reação usada':''}</span></div><div class="actions"><button class="btn small" data-turn="${i}">Turno</button><button class="btn small" data-mark-action="${i}" data-action="standard">Padrão</button><button class="btn small" data-mark-action="${i}" data-action="move">Mov.</button><button class="btn small" data-mark-action="${i}" data-action="reaction">Reação</button><button class="btn small danger" data-remove-combatant="${i}">×</button></div></div>`).join(''):'<div class="empty">Adicione os combatentes para montar a ordem de iniciativa.</div>';$('#roundLabel').textContent=`Rodada ${c.round||0} · ${c.combatants[c.turnIndex]?.name?'Turno atual: '+c.combatants[c.turnIndex].name:'Nenhum turno selecionado.'}`;$('#resourceConditions').innerHTML=(c.healthCurrent<=0?'<span class="pill bad">Saúde ≤ 0: Unconscious</span>':'')+(c.focusCurrent<=0?'<span class="pill warn">Foco ≤ 0: Demoralized</span>':'')+(c.focusCurrent<=-d.focusMax?'<span class="pill bad">Foco ≤ −máximo: Shattered</span>':'');}
function addCondition(name,duration){const c=active();if(c.conditions.some(x=>x.name===name))return alert('Essa condição já está ativa.');c.conditions.push({name,duration,source:'Manual / poder'});if(['Stunned','Demoralized','Unconscious','Paralyzed'].includes(name))c.concentrations=[];save();renderPlay();}
function rollD6(){return Math.floor(Math.random()*6)+1;}
function performActionCheck(options={}){
 const c=active(),d=derived(c),attr=options.attr||'Melee',target=Number.isFinite(Number(options.target))?Number(options.target):10,mod=Number.isFinite(Number(options.mod))?Number(options.mod):0;
 let edge=Math.max(0,Math.min(10,Math.floor(num(options.edge)))),trouble=Math.max(0,Math.min(10,Math.floor(num(options.trouble))));
 const autoReasons=[];const pe=d.powerEffects;
 if(pe.flags.additionalLimbs&&['Melee','Agility'].includes(attr)){edge+=1;autoReasons.push('Additional Limbs: +1 Vantagem');}
 if(attr==='Vigilance'&&options.perception&&pe.levels['Heightened Senses']){const n=pe.levels['Heightened Senses']>=2?2:1;edge+=n;autoReasons.push(`Heightened Senses: +${n} Vantagem${n>1?' (dupla)':''}`);}
 const powerBonus=options.isAttack?0:num(pe.testBonus[attr]||0);
 const cancelled=Math.min(edge,trouble);edge-=cancelled;trouble-=cancelled;
 let d1=rollD6(),dm=rollD6(),d2=rollD6(),mLogo=dm===1;
 if(options.manual){d1=options.manual.d1;dm=options.manual.dm;d2=options.manual.d2;mLogo=!!options.manual.logo;}
 const initialSpecial=d1===6&&mLogo&&d2===6;const rerolls=[];
 const getFace=i=>i===0?d1:i===1?(mLogo?6:dm):d2;
 const setFace=(i,face)=>{if(i===0)d1=face;else if(i===1){dm=face;mLogo=face===1;}else d2=face;};
 const chosen=Math.max(0,Math.min(2,Math.floor(num(options.edgeDieChoice))));
 if(!initialSpecial){
  for(let n=0;n<edge;n++){const old=getFace(chosen),oldLogo=chosen===1&&mLogo,newFace=rollD6(),newVal=(chosen===1&&newFace===1)?6:newFace;const better=newVal>old||(chosen===1&&newFace===1&&!oldLogo);if(better)setFace(chosen,newFace);rerolls.push(`Vantagem ${n+1}: ${['D6 1','Dado Marvel','D6 2'][chosen]} ${better?'melhorou':'mantido'}.`);}
  for(let n=0;n<trouble;n++){let idx=0;for(let i=1;i<3;i++)if(getFace(i)>getFace(idx))idx=i;const old=getFace(idx),oldLogo=idx===1&&mLogo,newFace=rollD6(),newVal=(idx===1&&newFace===1)?6:newFace;const worse=newVal<old||(idx===1&&oldLogo&&newFace!==1&&newVal===old);if(worse)setFace(idx,newFace);rerolls.push(`Desvantagem ${n+1}: ${['D6 1','Dado Marvel','D6 2'][idx]} ${worse?'piorou':'mantido'}.`);}
 }
 const special=initialSpecial,marvelValue=mLogo?6:dm,total=d1+marvelValue+d2+d.a[attr]+powerBonus+mod;
 const success=special||total>=target;const result=special?'Sucesso automático (6 · símbolo · 6)':mLogo?(success?'Sucesso Fantástico':'Falha Fantástica'):(success?'Sucesso':'Falha');
 const signed=v=>v>0?`+ ${v}`:v<0?`− ${Math.abs(v)}`:'+ 0';
 const out=`<div class="row"><div class="die"><small>D6 1</small>${d1}</div><div class="die"><small>DADO MARVEL</small>${mLogo?'★':dm}</div><div class="die"><small>D6 2</small>${d2}</div></div><p><b>Conta:</b> ${d1} + ${mLogo?'6 (símbolo)':dm} + ${d2} + ${d.a[attr]} (${PTATTR[attr]}) ${powerBonus?signed(powerBonus)+' bônus passivo':''} ${signed(mod)} modificador = <b>${total}</b> · NA ${target}</p><div class="pill ${success?'ok':'bad'}">${result}</div><p class="muted tiny">${rerolls.join(' ')} ${autoReasons.join(' · ')} ${cancelled?`${cancelled} Vantagem(ns) e Desvantagem(ns) canceladas.`:''} ${options.isAttack?'Bônus passivos de teste não foram somados por ser um ataque.':''} ${special?'6 · símbolo · 6 é sucesso automático e ignora o NA e as Desvantagens.':''}</p>`;
 if(options.output)$(options.output).innerHTML=out;
 return {total,result,d1,dm,d2,mLogo,attr,target,mod,powerBonus,success,special};
}
function rollTest(manual=null){return performActionCheck({attr:$('#checkAttribute').value,target:num($('#checkTarget').value),mod:num($('#checkModifier').value),edge:num($('#checkEdge').value),trouble:num($('#checkTrouble').value),edgeDieChoice:num($('#edgeDieChoice')?.value??0),isAttack:!!$('#checkIsAttack')?.checked,perception:!!$('#checkIsPerception')?.checked,manual,output:'#checkResult'});}
function rollD12Attribute(){const c=active(),attr=$('#d12Attribute').value,d=derived(c),die=1+Math.floor(Math.random()*12),mod=num($('#d12Modifier').value),total=die+d.a[attr]+mod,targetText=$('#d12Target').value.trim(),target=targetText===''?null:Number(targetText);$('#d12Result').innerHTML=`<div class="row"><div class="die"><small>1d12</small>${die}</div><div class="die"><small>${esc(PTATTR[attr])}</small>${d.a[attr]>=0?'+':''}${d.a[attr]}</div><div class="die"><small>MODIFICADOR</small>${mod>=0?'+':''}${mod}</div></div><p><b>Total:</b> ${die} ${d.a[attr]>=0?'+':''} ${d.a[attr]} ${mod>=0?'+':''} ${mod} = <b>${total}</b>${target!==null?` · NA ${target} · <b>${total>=target?'Sucesso':'Falha'}</b>`:''}</p><small class="muted">Rolagem alternativa da mesa; não é o d616 oficial.</small>`;return total;}
function rollGeneralDice(){const count=Math.max(1,Math.min(20,Math.floor(num($('#generalDiceCount').value)||1))),sides=Math.max(2,num($('#generalDiceSides').value)),mod=num($('#generalDiceModifier').value),rolls=Array.from({length:count},()=>1+Math.floor(Math.random()*sides)),sum=rolls.reduce((a,b)=>a+b,0),total=sum+mod,targetText=$('#generalDiceTarget').value.trim(),target=targetText===''?null:Number(targetText);$('#generalDiceResult').innerHTML=`<p><b>Dados:</b> ${rolls.join(' + ')}</p><p><b>Conta:</b> ${count}d${sides} (${sum}) ${mod>=0?'+':''} ${mod} = <b>${total}</b>${target!==null?` · NA ${target} · <b>${total>=target?'Sucesso':'Falha'}</b>`:''}</p>`;return {rolls,total};}
function rollAttributeTab(){return performActionCheck({attr:$('#attributeTestAttribute').value,target:num($('#attributeTestTarget').value),mod:num($('#attributeTestModifier').value),edge:num($('#attributeTestEdge').value),trouble:num($('#attributeTestTrouble').value),edgeDieChoice:num($('#attributeTestEdgeDieChoice').value),isAttack:$('#attributeTestIsAttack').checked,perception:$('#attributeTestIsPerception').checked,output:'#attributeTestResult'});}

function rollPureTest(){
 const targetText=$('#pureTarget').value.trim(),target=targetText===''?null:Number(targetText);
 if(target!==null&&!Number.isFinite(target))return alert('Número-alvo inválido.');
 const d1=rollD6(),dm=rollD6(),d2=rollD6(),mLogo=dm===1,special=d1===6&&mLogo&&d2===6,marvelValue=mLogo?6:dm,total=d1+marvelValue+d2;
 let verdict='Rolagem pura · sem comparação com NA';
 if(target!==null)verdict=special?'Sucesso automático (6 M 6)':mLogo?(total>=target?'Sucesso Fantástico':'Falha Fantástica'):(total>=target?'Sucesso':'Falha');
 const targetLine=target===null?'Nenhum NA informado.':`NA ${target} · ${total>=target?'atingido':'não atingido'}${special?' · 6 M 6 ignora o NA':''}`;
 $('#pureCheckResult').innerHTML=`<div class="row"><div class="die"><small>D6</small>${d1}</div><div class="die"><small>DADO MARVEL</small>${mLogo?'★':dm}</div><div class="die"><small>D6</small>${d2}</div></div><p><b>Total puro:</b> ${d1} + ${mLogo?'6 (símbolo)':dm} + ${d2} = <b>${total}</b></p><div class="pill ${special||verdict.includes('Sucesso')?'ok':target!==null?'bad':'warn'}">${verdict}</div><p class="muted tiny">${targetLine} · Nenhum atributo, modificador, Vantagem ou Desvantagem foi somado.</p>`;
 return {d1,dm,d2,mLogo,total,target,result:verdict};
}
function calculateDamage(){const c=active(),d=derived(c),attr=$('#damageAttribute').value,m=num($('#damageMarvelDie').value),manualDR=num($('#targetDR').value),targetResource=$('#damageTargetResource').value,targetIsCharacter=$('#damageTargetIsCharacter').checked,autoDR=targetIsCharacter?(targetResource==='Focus'?d.powerEffects.focusDR:d.effectiveHealthDR):0,dr=Math.max(manualDR,autoDR),autoPower=num(d.powerEffects.damageBonus[attr]),manualPower=num($('#damageBonusPower').value),equipment=num($('#damageBonusEquipment').value),other=num($('#damageBonusOther').value),bonuses=[autoPower,manualPower,equipment,other],mod=num($('#damageModifier').value),fant=$('#damageFantastic').value==='yes';const reducedBase=d.mult-dr;const highest=Math.max(0,...bonuses);const blocked=reducedBase<1;const base=blocked?0:reducedBase;const mult=blocked?0:base+highest;let raw=blocked?0:Math.max(0,m*mult+d.a[attr]+mod);let final=blocked?0:(fant?raw*2:raw);const labels=['poder automático','poder manual','equipamento','outro'];const bonusLine=bonuses.map((v,i)=>`${labels[i]} ${v}`).join(' · ');$('#damageResult').innerHTML=`Alvo: ${targetResource==='Focus'?'Foco':'Saúde'}${targetIsCharacter?' · personagem da ficha':''}. Multiplicador-base: ${d.mult} − Redução do alvo: ${dr}${autoDR?` (inclui ${autoDR} automática)`:''} = ${base}. Bônus (não acumuláveis): ${bonusLine}; maior aplicado: ${highest}. Multiplicador aplicado: <b>${mult}</b>.<br>Dano: ${m} × ${mult} + ${d.a[attr]} + ${mod} = ${raw}${fant?' × 2 (Fantástico)':''} = <b>${final}</b>.`+(blocked?'<br><span class="dangertext">Redução de Dano reduziu o multiplicador-base abaixo de 1; nenhum dano é causado, incluindo o atributo.</span>':'');}
function usePowerAt(i){
 const c=active(),p=c.powerPicks[i],d=p?.customData||findPower(p?.name);if(!p||!d)return;
 const info=powerAutomationInfo(p.name);if(info.label.startsWith('Automático')||String(d.duration||'').toLowerCase().includes('permanente'))return alert(`${p.name} é um poder permanente. Seu efeito fica ativo automaticamente enquanto estiver selecionado.`);
 const rawCost=String(d.cost||'').trim();let costMatch=rawCost.match(/(\d+)\s*(?:de\s*)?Foco/i);let cost=costMatch?Number(costMatch[1]):0;
 const variableCost=/variável|ou mais|igual ao custo/i.test(rawCost);
 if(variableCost){const entered=prompt(`Este poder tem custo variável (${rawCost}). Informe o Foco que será gasto:` ,String(cost||''));if(entered===null)return;cost=Number(entered);if(!Number.isFinite(cost)||cost<0||!Number.isInteger(cost))return alert('Informe um custo de Foco inteiro e válido.');}
 const limit=5*effectiveRank(c);if(cost>limit)return alert(`O custo (${cost}) ultrapassa o limite por uso (${limit} Foco).`);
 if(cost&&num(c.focusCurrent)-cost<1)return alert('Foco insuficiente: não é permitido gastar abaixo de 1.');
 const duration=String(d.duration||'').toLowerCase(),isConcentration=duration.includes('concentra');if(isConcentration){if(c.concentrations.includes(p.name))return alert('Este poder já está em concentração.');if(c.concentrations.length>=effectiveRank(c))return alert('Limite de concentrações por Patamar atingido.');}
 const action=String(d.action||'').toLowerCase();const combatant=c.combatants[c.turnIndex];let actions=[];
 if(action.includes('padrão'))actions.push('standard');if(action.includes('movimento'))actions.push('move');if(action.includes('reação'))actions.push('reaction');
 if(combatant&&actions.length){let chosen=actions;
  if(/ou/.test(action)){const labels={standard:'Padrão',move:'Movimento',reaction:'Reação'};const menu=actions.map((a,j)=>`${j+1} — ${labels[a]}`).join('\n');const answer=prompt(`Escolha a ação usada por ${p.name}:\n${menu}`, '1');if(answer===null)return;const idx=Number(answer)-1;if(!Number.isInteger(idx)||idx<0||idx>=actions.length)return alert('Escolha inválida.');chosen=[actions[idx]];}
  for(const a of chosen){if(combatant[a])return alert(`A ação ${a==='standard'?'padrão':a==='move'?'de movimento':'de reação'} deste turno já foi usada.`);}
  for(const a of chosen)combatant[a]=true;
 }
 if(cost)c.focusCurrent=num(c.focusCurrent)-cost;if(isConcentration)c.concentrations.push(p.name);
 c.historyLog.unshift({date:new Date().toLocaleString('pt-BR'),text:`Uso de ${p.name}: ${cost?cost+' Foco gasto.':'sem custo fixo registrado.'} ${isConcentration?'Concentração iniciada.':''}`});
 save();renderAll();setView('play');
 const actionNote=!actions.length?' A ação não estava identificada no cadastro; confira a referência.':'';
 alert(`Uso registrado: ${p.name}. ${cost?cost+' Foco gasto.':'Sem custo fixo de Foco identificado.'} ${isConcentration?'Concentração iniciada e acompanhada pela ficha.':''}${actionNote} O efeito contextual ainda deve ser resolvido conforme a situação de jogo.`);
}
function applyHealingFactorOutsideCombat(){const c=active(),d=derived(c);if(!d.powerEffects.flags.healingFactor)return alert('Healing Factor não está selecionado.');if(c.combatants.length)return alert('Em combate, a regeneração é aplicada automaticamente ao encerrar o turno do combatente associado.');const before=num(c.healthCurrent),gain=Math.max(0,d.a.Resilience),after=Math.min(d.healthMax,before+gain);c.healthCurrent=after;c.historyLog.unshift({date:new Date().toLocaleString('pt-BR'),text:`Healing Factor aplicado fora de combate: +${after-before} Saúde (Resiliência).`});save();renderPlay();alert(`Healing Factor recuperou ${after-before} ponto(s) de Saúde (Resiliência ${d.a.Resilience}); Saúde atual: ${after}/${d.healthMax}.`);}

function renderCampaign(){const c=active();for(const suit of (c.costumes||[])){const existing=c.inventory.find(i=>i.costumeId===suit.id);if(!existing)c.inventory.push({name:suit.name,type:'Armadura / traje',quantity:1,weight:'',equipped:!!suit.equipped,details:'Sincronizado automaticamente com Trajes e uniformes.',costumeId:suit.id});else{existing.name=suit.name;existing.equipped=!!suit.equipped;}}c.inventory=c.inventory.filter(i=>!i.costumeId||(c.costumes||[]).some(s=>s.id===i.costumeId));$('#formsList').innerHTML=c.forms.length?c.forms.map((x,i)=>`<div class="listitem"><div><strong>${esc(x.name)}</strong><span class="sub">${esc(x.trigger)} · ${esc(x.details)}</span></div><button class="btn small danger" data-remove-form="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhuma forma alternativa cadastrada.</div>';const totalWeight=c.inventory.reduce((sum,x)=>sum+Math.max(0,num(x.weight))*Math.max(1,num(x.quantity)||1),0);const count=c.inventory.reduce((sum,x)=>sum+Math.max(1,num(x.quantity)||1),0);const countEl=$('#inventoryCount');if(countEl)countEl.textContent=count;const weightEl=$('#inventoryTotalWeight');if(weightEl)weightEl.textContent=totalWeight.toFixed(2).replace('.',',')+' kg';$('#inventoryList').innerHTML=c.inventory.length?c.inventory.map((x,i)=>`<div class="listitem aura-inventory-item"><div><strong>${esc(x.name)} <span class="pill">${esc(x.type)}</span> <span class="pill">${Math.max(1,num(x.quantity)||1)}×</span> ${x.equipped?'<span class="pill ok">Em uso</span>':''} ${x.status?`<span class="pill">${esc(x.status)}</span>`:''}</strong><span class="sub">${x.category?`${esc(x.category)} · `:''}${x.weight!==undefined&&x.weight!==''?`Peso: ${(Math.max(0,num(x.weight))*Math.max(1,num(x.quantity)||1)).toFixed(2).replace('.',',')} kg no total · `:''}${esc(x.details)}</span></div><div class="actions"><button class="btn small" data-edit-item="${i}" type="button">Editar</button><button class="btn small danger" data-remove-item="${i}">Remover</button></div></div>`).join(''):'<div class="empty">Inventário vazio. Use o catálogo de referência ou cadastre um item manualmente.</div>';const mc=$('#moneyCurrency'),mb=$('#moneyBalance'),mn=$('#moneyNote');if(mc)mc.value=c.moneyCurrency||'BRL';if(mb&&document.activeElement!==mb)mb.value=Number(c.moneyBalance||0);if(mn)mn.value=c.moneyNote||'';const mh=$('#moneyHistory');if(mh)mh.innerHTML=(c.moneyHistory||[]).length?c.moneyHistory.map(x=>`<div class="listitem"><div><strong>${x.type==='in'?'+':'−'} ${esc(x.amount)} ${esc(x.currency||c.moneyCurrency||'BRL')}</strong><span class="sub">${esc(x.date)} · ${esc(x.description||'Movimentação')}</span></div></div>`).join(''):'<div class="empty">Nenhuma movimentação registrada.</div>';$('#historyLog').innerHTML=c.historyLog.length?c.historyLog.map(x=>`<div class="listitem"><div><strong>${esc(x.date)}</strong><span class="sub">${esc(x.text)}</span></div></div>`).join(''):'<div class="empty">Nenhum evento no histórico.</div>';}
function renderAudit(){
 const items=[
 ['01','Identificação e informações gerais','active','Campos de identificação, universo, alinhamento, equipe, base e histórico narrativo.'],
 ['02','Sistema de Patamares','partial','Rank 1–6, orçamento, bônus de origem, avanço por Secondary Mutation e exceções; progressão completa ainda parcial.'],
 ['03','Distribuição de atributos','partial','Pontos-base, limites, negativos, bônus permanentes/temporários e defesas; alguns efeitos externos ainda são manuais.'],
 ['04','Catálogo de origens, espécies e variantes','active','41 de 41 origens e variantes cadastradas e disponíveis nos seletores, incluindo Technarch, Mummudrai, External, Knull, Venom, Power Cosmic e Marvel Zombie. As regras especiais de cada origem são avaliadas separadamente nos critérios de automação.'],
 ['05','Ocupações','active','18 ocupações, Tags e Traits iniciais extraídos do Capítulo 6.'],
 ['06','Catálogo de Traits','active','68 de 68 Traits cadastrados, pesquisáveis e selecionáveis. A aplicação automática de todos os efeitos é avaliada separadamente no motor de regras.'],
 ['07','Catálogo de Tags','active','62 de 62 Tags cadastradas e vinculadas aos pacotes de origem/ocupação. As Tags são rótulos narrativos; consequências contextuais ficam registradas para a mesa.'],
 ['08','Catálogo de poderes selecionáveis','active','389 de 389 entradas válidas após remover sete falsos registros gerados por rodapés/fragmentos do PDF. Inclui os 328 registros do Livro Básico, 42 entradas válidas e únicas do índice e 19 poderes adicionais do Apêndice B. Metadados ausentes são indicados no próprio poder, não tratados como poderes ausentes.'],
 ['09','Seleção de poderes','partial','Busca, filtros, orçamento, requisitos registrados, restrições de origem e escolha de origem.'],
 ['10','Conjuntos de poderes','partial','Contagem de conjuntos e bônus temático; seleção de conjuntos alternativos em poderes múltiplos é limitada.'],
 ['11','Poderes numerados e progressões','partial','Pré-requisitos detectados para parte dos níveis; progressões especiais incompletas.'],
 ['12','Árvores de poderes','partial','Exibição de pré-requisitos; diagramas de árvores completos e divergências de sete diagramas não foram transcritos.'],
 ['13','Efeitos automáticos dos poderes','partial','Motor automático para poderes básicos selecionados: bônus de atributo, multiplicadores de dano, reduções de Saúde/Foco, defesas alternativas, Vantagem situacional, voo, regeneração, custos e concentrações. Poderes ativos/contextuais ainda precisam de resolução específica e confirmação do Narrador.'],
 ['14','Estatísticas derivadas','partial','Defesas, Health, Focus, Initiative, Karma, movimento e multiplicador básico; outros modificadores são parciais.'],
 ['15','Motor de dano','partial','Fórmula básica, dano Fantástico, DR e escolha do maior bônus; exceções específicas de poderes faltam.'],
 ['16','Testes de ação d616','partial','Rolagem, símbolo Marvel, Edge/Trouble, NA e classificação; modificadores de situação permanecem manuais.'],
 ['17','Karma e recuperação','partial','Saldo, gasto e recuperação resumida; não cobre todas as situações e efeitos de mesa.'],
 ['18','Saúde e Foco durante o jogo','partial','Controles, máximos e limiares básicos; vários efeitos condicionais ainda são manuais.'],
 ['19','Ações e reações','partial','Tracker permite marcar padrão, movimento e reação; não valida todos os usos especiais.'],
 ['20','Iniciativa e turnos','partial','Ordem e rodada rastreadas; surpresa, iniciativa Fantástica e reações não têm todas as exceções.'],
 ['21','Movimento e posicionamento','partial','Velocidade calculada; terreno, linha de visão, queda e mapa não estão completamente implementados.'],
 ['22','Condições','partial','15 condições catalogadas; nem todos os efeitos, gatilhos e remoções são automáticos.'],
 ['23','Concentração e efeitos temporários','partial','Limite de concentração e encerramento comum; todos os gatilhos por poder/duração não estão modelados.'],
 ['24','Catálogo de poderes adicionais das expansões','active','19 de 19 poderes do Apêndice B cadastrados no catálogo selecionável; os 21 poderes narrativos e 8 limitações narrativas também estão disponíveis em seções próprias da Biblioteca.'],
 ['25','Regras especiais das expansões','partial','Módulos adicionais identificados; não existe implementação completa de cada mecânica.'],
 ['26','Equipes e manobras coletivas','partial','Cadastro de equipe e integrantes em texto; manobras e benefícios coletivos não são calculados.'],
 ['27','Sedes (quartéis-generais)','partial','Cadastro narrativo; construção, melhorias, recursos e efeitos não automatizados.'],
 ['28','Formas alternativas','partial','Registro de formas e uma opção de Rank temporário em Werewolf; troca de atributos/poderes não é automática.'],
 ['29','Identidade secreta e vida pessoal','active','Identificação, biografia em guia própria, passivas de Tags e habilidades em guia separada.'],
 ['30','Clones e simbiontes','partial','Tags, vínculos e anotações; cópia de ficha, separação e regras de simbionte não estão completas.'],
 ['31','Equipamentos e itens','partial','101 nomes identificados no índice, sem fichas técnicas completas e sem cobertura integral.'],
 ['32','Armaduras e trajes','partial','Podem ser anotados no inventário; bônus, danos e troca de trajes não estão automatizados.'],
 ['33','Veículos e naves','partial','Cadastro manual; atributos e regras de veículo/nave não foram implementados.'],
 ['34','Perfis de personagens oficiais','partial','128 nomes e Rank cadastrados; o documento de referência não fornece as fichas completas.'],
 ['35','Biblioteca pesquisável','active','Origens, ocupações, Traits, Tags, poderes selecionáveis, poderes narrativos, limitações, condições, perfis e itens podem ser pesquisados sem truncamento de 180/250 resultados.'],
 ['36','Salvamento e armazenamento','active','Múltiplas fichas, salvamento automático local, duplicação, exclusão e recuperação no navegador.'],
 ['37','Importação e exportação','active','JSON individual e backup geral com importação.'],
 ['38','Apresentação e impressão','active','Layout responsivo e impressão/PDF pelo navegador.'],
 ['39','Validação de regras','partial','Valida limites, origens especiais e algumas restrições de Tags/Traits; não cobre todas as dependências.'],
 ['40','Registro de modificadores','partial','Modificadores de atributos rastreáveis em campos; nem todos os efeitos indicam fonte automática.'],
 ['41','Histórico e auditoria','partial','Registro manual de eventos; trilha automática de todas as alterações ainda não está implementada.'],
 ['42','Validação técnica e testes automatizados','partial','Validação de sintaxe, integridade estrutural e testes focados de regras são executados; ainda não existe cobertura ponta a ponta de todas as telas e exceções narrativas.'],
 ['43','Ferramentas para o jogador','partial','Testes d616 por atributo, cálculo de dano com bônus passivos, recursos, condições, consulta e controle de uso de poderes; poderes contextuais ainda dependem da mesa.'],
 ['44','Ferramentas para o Narrador','partial','Tracker e cadastro de NPCs/campanha; encontros e recompensas ainda manuais.'],
 ['45','Reatividade','active','Alterações de campos atualizam cálculos e interface sem botão separado.'],
 ['46','Transparência','partial','Resultados e avisos mostram parte das fórmulas e das limitações; referências específicas ainda faltam em vários efeitos.'],
 ['47','Flexibilidade','active','Campos personalizados, exceções, origens e ocupações de mesa com marcação de conteúdo customizado.'],
 ['48','Entrega final de criação e sessão','active','A versão final reúne os módulos de criação de ficha, catálogo pesquisável sem truncamento, testes, combate, condições, recursos, concentração, inventário, campanha e ferramentas do Narrador. O escopo de automação mecânica permanece explicitamente separado.'],
 ['49','Limites entre automação e decisão narrativa','active','A interface separa cálculo e armazenamento da decisão do Narrador.'],
 ['50','Três ambientes integrados','active','Ficha, Central de jogo e Biblioteca integradas no mesmo arquivo.'],
 ['51','Automação integral dos efeitos individuais','partial','O catálogo está completo, mas nem todos os 389 poderes, Traits e exceções de expansão têm efeito executado automaticamente. O efeito, as condições, o custo e o resultado dos poderes contextuais continuam verificáveis na referência e resolvidos na mesa pelo jogador/Narrador.']
 ];
 const complete=items.filter(x=>x[2]==='active').length, partial=items.filter(x=>x[2]==='partial').length, missing=items.filter(x=>x[2]==='not').length;
 const pct=Math.round(complete/items.length*100), covered=complete+partial, coveredPct=Math.round(covered/items.length*100), total=items.length;
 $('#auditCompleteCount').textContent=complete;$('#auditPartialCount').textContent=partial;$('#auditMissingCount').textContent=missing;
 $('#auditProgressLabel').textContent=`${complete} de ${total} critérios concluídos integralmente`;
 $('#auditCoverageText').textContent=`${covered} de ${total} critérios já possuem alguma implementação (${coveredPct}%).`;
 $('#auditPercent').textContent=`${pct}% completos`;
 $('#auditProgress').style.width=(100*complete/total)+'%';
 $('#auditPartialProgress').style.width=(100*partial/total)+'%';
 $('#auditMissingProgress').style.width=(100*missing/total)+'%';
 const progress=$('#auditProgress').parentElement;
 progress.setAttribute('aria-label',`${complete} completos, ${partial} parciais e ${missing} não implementados, de ${total} critérios.`);
 const list=$('#auditSections');
 list.innerHTML=items.map(x=>`<details class="audit-item" data-status="${x[2]}" data-search="${esc((x[0]+' '+x[1]+' '+x[3]).toLowerCase())}">
   <summary><span class="audit-number">${x[0]}</span><span class="audit-name">${esc(x[1])}</span><span class="pill ${x[2]==='active'?'ok':x[2]==='partial'?'warn':'bad'}">${x[2]==='active'?'Implementado':x[2]==='partial'?'Parcial':'Não implementado'}</span><span class="audit-chevron">＋</span></summary>
   <div class="audit-detail">${esc(x[3])}</div>
 </details>`).join('');
 const applyAuditFilters=()=>{
   const q=($('#auditSearch')?.value||'').trim().toLowerCase(),status=$('#auditFilter')?.value||'all';
   let shown=0;
   list.querySelectorAll('.audit-item').forEach(el=>{
     const matchStatus=status==='all'||el.dataset.status===status;
     const matchText=!q||el.dataset.search.includes(q);
     el.hidden=!(matchStatus&&matchText);if(!el.hidden)shown++;
   });
   $('#auditResultCount').textContent=`${shown} de ${items.length} critérios exibidos`;
 };
 $('#auditSearch').oninput=applyAuditFilters;$('#auditFilter').onchange=applyAuditFilters;
 $('#auditClear').onclick=()=>{$('#auditSearch').value='';$('#auditFilter').value='all';applyAuditFilters();};
 applyAuditFilters();
 const stats=[['Origens / espécies / variantes',DATA.origins.length,'41 entradas cadastradas na Biblioteca'],['Ocupações',DATA.occupations.length,'pacotes extraídos'],['Traits',DATA.traits.length,'inclui Apêndices B/D'],['Tags',DATA.tags.length,'inclui Apêndices B/D'],['Poderes selecionáveis',DATA.powers.length,'389 entradas únicas válidas; lista completa, automação parcial'],['Poderes narrativos',DATA.narrativePowers.length,'biblioteca separada; uso narrativo / Narrador'],['Limitações narrativas',DATA.narrativeLimitations.length,'consultáveis; aplicação manual'],['Perfis',DATA.profiles.length,'somente nome e Rank'],['Itens no índice',DATA.items.length,'nomes indexados; estatísticas completas não constam no resumo'],['Condições',DATA.conditions.length,'15 entradas catalogadas']];
 $('#catalogIntegrity').innerHTML=stats.map(x=>`<div class="metric"><span>${x[0]} <span class="sub">${x[2]}</span></span><strong>${x[1]}</strong></div>`).join('');
}
function renderNotes(){
 const c=active(),activeTags=[...new Set(allTags(c).map(x=>String(x||'').trim()).filter(Boolean))],savedTags=Object.keys(c.tagPassives||{});
 const allTagNames=[...activeTags,...savedTags.filter(x=>!activeTags.includes(x))];
 $('#tagPassiveCount').textContent=`${activeTags.length} Tags ativas`;
 $('#tagPassiveList').innerHTML=allTagNames.length?allTagNames.map(tag=>{
  const isActive=activeTags.includes(tag),value=String(c.tagPassives?.[tag]||'');
  return `<article class="passive-note-card"><div class="row between"><div><strong>${esc(tagDisplayName(tag))}</strong><span class="sub">${isActive?'Tag presente na ficha':'Anotação preservada · Tag não ativa'}${meta?.category?' · '+esc(meta.category):''}</span>${meta?.description?`<span class="sub">${esc(meta.description)}</span>`:''}</div><div class="row" style="gap:6px"><span class="pill ${isActive?'ok':'warn'}">${isActive?'Ativa':'Arquivada'}</span><button type="button" class="btn small danger" data-remove-tag-passive="${esc(tag)}" title="Excluir esta anotação">×</button></div></div><label class="passive-label" for="tagpassive-${esc(tag).replace(/[^a-zA-Z0-9_-]/g,'-')}">Passiva / efeito contínuo</label><textarea id="tagpassive-${esc(tag).replace(/[^a-zA-Z0-9_-]/g,'-')}" data-tag-passive="${esc(tag)}" placeholder="Descreva a passiva, quando se aplica, limites e fonte da regra...">${esc(value)}</textarea></article>`;
 }).join(''):'<div class="empty">Nenhuma Tag ativa ou anotação de Tag registrada. As Tags da origem, ocupação e ficha aparecerão aqui automaticamente.</div>';
 $('#skillPassiveCount').textContent=`${c.skillPassives.length} habilidades`;
 $('#skillPassiveList').innerHTML=c.skillPassives.length?c.skillPassives.map((skill,i)=>`<article class="passive-note-card" data-skill-card="${esc(skill.id)}"><div class="row between"><strong>Habilidade ${i+1}</strong><button type="button" class="btn small danger" data-remove-skill-passive="${esc(skill.id)}">Remover</button></div><div class="field"><label>Nome da habilidade</label><input data-skill-name="${esc(skill.id)}" value="${esc(skill.name)}" placeholder="Nome da perícia / Skill"></div><div class="field"><label>Passiva / benefício / regra de referência</label><textarea data-skill-passive="${esc(skill.id)}" placeholder="Descreva a passiva, condições, limites e fonte da regra...">${esc(skill.passive)}</textarea></div></article>`).join(''):'<div class="empty">Nenhum Traço cadastrado. Adicione uma para criar seu espaço de anotação de passiva.</div>';
}

function renderAll(){renderHeader();fillForm();renderAgeStatus();renderAttributes();renderTraitsTags();renderDerived();renderOriginOccupation();renderSelectedPowers();renderPowerCatalog();renderNotes();renderPlay();renderCampaign();renderIdentity();}
function openModal(title,body){$('#modalTitle').textContent=title;$('#modalBody').innerHTML=body;$('#modalBack').classList.add('open');}
function closeModal(){$('#modalBack').classList.remove('open');}
function legacyOriginId(value){const v=String(value||'').trim().toLowerCase();const found=DATA.origins.find(x=>[x.id,x.name,x.pt].some(z=>String(z||'').trim().toLowerCase()===v));return found?.id||value;}
function legacyOccupationId(value){const v=String(value||'').trim().toLowerCase();const found=DATA.occupations.find(x=>[x.id,x.name,x.pt].some(z=>String(z||'').trim().toLowerCase()===v));return found?.id||value;}
function normalizeLegacyCharacter(raw){
 const src={...raw};
 if(src.codename==null)src.codename=src.alias??src.heroName??src.characterName??src.name??'';
 if(src.realName==null)src.realName=src.real_name??src.trueName??src.civilianName??'';
 if(src.rank==null)src.rank=src.rankLevel??src.level??1;
 if(!src.attributes&&src.abilities&&typeof src.abilities==='object'){
  const a=src.abilities;src.attributes={Melee:a.Melee??a.melee??a.might??a.Corpo??0,Agility:a.Agility??a.agility??0,Resilience:a.Resilience??a.resilience??0,Vigilance:a.Vigilance??a.vigilance??0,Ego:a.Ego??a.ego??0,Logic:a.Logic??a.logic??0};
 }
 if(src.originId==null&&src.origin!=null)src.originId=legacyOriginId(src.origin);
 if(src.occupationId==null&&src.occupation!=null)src.occupationId=legacyOccupationId(src.occupation);
 if(!Array.isArray(src.powerPicks)&&Array.isArray(src.powers))src.powerPicks=src.powers.map((p,i)=>typeof p==='string'?{id:'legacy-power-'+i,name:p,catalogName:p,sets:[],prerequisites:[],basic:false}:({...p,name:p.name||p.power||p.title||'Poder legado',id:p.id||'legacy-power-'+i}));
 if(!Array.isArray(src.traitsChosen)&&Array.isArray(src.traits))src.traitsChosen=src.traits.map(x=>typeof x==='string'?x:x?.name).filter(Boolean);
 if(!Array.isArray(src.tagsManual)&&Array.isArray(src.tags))src.tagsManual=src.tags.map(x=>typeof x==='string'?x:x?.name).filter(Boolean);
 if(src.healthCurrent==null&&src.health!=null)src.healthCurrent=src.health.current??src.health;
 if(src.focusCurrent==null&&src.focus!=null)src.focusCurrent=src.focus.current??src.focus;
 if(src.karmaCurrent==null&&src.karma!=null)src.karmaCurrent=src.karma.current??src.karma;
 return normalizeCharacter(src);
}
function extractLegacyCharacters(payload){
 if(Array.isArray(payload))return payload;
 const paths=[payload?.characters,payload?.savedCharacters,payload?.playerCharacters,payload?.heroes,payload?.db?.characters,payload?.database?.characters,payload?.data?.characters,payload?.backup?.characters,payload?.payload?.characters];
 for(const list of paths)if(Array.isArray(list))return list;
 const singles=[payload?.character,payload?.hero,payload?.playerCharacter,payload?.data?.character,payload?.db?.character,payload?.database?.character];
 for(const item of singles)if(item&&typeof item==='object'&&!Array.isArray(item))return [item];
 if(payload&&typeof payload==='object'&&!Array.isArray(payload)&&(payload.codename||payload.realName||payload.real_name||payload.characterName||payload.alias||payload.attributes||payload.abilities))return [payload];
 throw new Error('Não reconheci a estrutura. Selecione um backup JSON geral ou uma ficha JSON individual exportada pela versão anterior.');
}
function bindEvents(){
 $('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)setView(b.dataset.view);});
 $('#view-expansions')?.addEventListener('click',e=>{if(e.target.closest('[data-open-library]'))setView('library');});
 $('#rollAttributeTest').addEventListener('click',rollAttributeTab);$('#standardDifficulty').addEventListener('change',()=>{const v=$('#standardDifficulty').value;if(v==='manual')return;const base=10+Math.max(1,Math.min(6,effectiveRank(active())));$('#attributeTestTarget').value=Math.max(10,base+num(v));});$('#rollD12').addEventListener('click',rollD12Attribute);$('#rollGeneralDice').addEventListener('click',rollGeneralDice);
 $('#useCharacterDefense').addEventListener('click',()=>{const c=active(),a=$('#incomingAttackAttribute').value,dv=defenseAgainstAttribute(c,a);$('#attributeTestTarget').value=dv.value;$('#checkTarget').value=dv.value;$('#characterDefenseResult').innerHTML=`Defesa ${PTATTR[dv.attribute]}: <b>${dv.value}</b>${dv.changed?` · substitui a defesa padrão contra ataques de ${PTATTR[a]}`:''}. O NA também foi preenchido nos testes da aba e da Central de jogo.`;});
 $('#applyHealingFactor').addEventListener('click',applyHealingFactorOutsideCombat);
 $('#testModeTabs').addEventListener('click',e=>{const b=e.target.closest('[data-test-mode]');if(!b)return;const mode=b.dataset.testMode;const standardControls=$('[data-test-attribute-controls]');if(standardControls)standardControls.hidden=mode==='pure';$$('[data-test-mode]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-selected',String(on));});$$('[data-test-panel]').forEach(x=>x.hidden=x.dataset.testPanel!==mode);});
 $('#passiveNoteTabs').addEventListener('click',e=>{const b=e.target.closest('[data-passive-mode]');if(!b)return;const mode=b.dataset.passiveMode;$$('[data-passive-mode]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-selected',String(on));});$$('[data-passive-panel]').forEach(x=>x.hidden=x.dataset.passivePanel!==mode);});
 $('#characterSelect').addEventListener('change',e=>{db.activeId=e.target.value;save();renderAll();document.dispatchEvent(new Event('characterchange'));});
 $('#newCharacter').addEventListener('click',()=>{const c=defaultChar();db.characters.push(c);db.activeId=c.id;save();renderAll();document.dispatchEvent(new Event('characterchange'));setView('character');});$('#duplicateCharacter').addEventListener('click',()=>{const c=JSON.parse(JSON.stringify(active()));c.id=uid();c.codename=(c.codename||c.realName||'Personagem')+' — cópia';db.characters.push(c);db.activeId=c.id;save();renderAll();document.dispatchEvent(new Event('characterchange'));});$('#deleteCharacter').addEventListener('click',()=>{if(db.characters.length===1)return alert('A ficha precisa manter pelo menos um personagem.');if(!confirm('Excluir o personagem ativo? Esta ação não pode ser desfeita sem backup.'))return;db.characters=db.characters.filter(x=>x.id!==db.activeId);db.activeId=db.characters[0].id;save();renderAll();document.dispatchEvent(new Event('characterchange'));});
 $('#exportCharacter').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({version:7,exportedAt:new Date().toISOString(),character:active()},null,2)],{type:'application/json'});downloadBlob(blob,`${slugFile(active().codename||'personagem')}.json`);});$('#exportAll').addEventListener('click',()=>{downloadBlob(new Blob([JSON.stringify({version:7,exportedAt:new Date().toISOString(),characters:db.characters,activeId:db.activeId},null,2)],{type:'application/json'}),'marvel-multiverse-backup.json');});
 $('#importButton').addEventListener('click',()=>$('#importFile').click());
 $('#importFile').addEventListener('change',async e=>{
  const f=e.target.files?.[0];if(!f)return;const previousDb=db;
  try{
   if(f.size>50*1024*1024)throw new Error('O arquivo ultrapassa o limite de 50 MB.');
   const payload=JSON.parse(await f.text()),rawList=extractLegacyCharacters(payload);
   if(!rawList.length)throw new Error('O arquivo não contém personagens.');
   if(rawList.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw new Error('Estrutura de personagem inválida.');
   const existing=new Set(db.characters.map(x=>String(x.id))),added=[];let conflicts=0,importedActive=null;
   const sourceActive=payload?.activeId??payload?.db?.activeId??payload?.database?.activeId??payload?.data?.activeId;
   for(const raw of rawList){
    const item=normalizeLegacyCharacter(raw),originalId=String(item.id||'');
    if(existing.has(String(item.id))){conflicts++;item.id=uid();}
    existing.add(String(item.id));added.push(item);
    if(sourceActive!=null&&originalId===String(sourceActive))importedActive=item.id;
   }
   const format=payload?.version??payload?.db?.version??payload?.database?.version??'não informado';
   const summary=`Arquivo: ${f.name}\nFormato/versão detectada: ${format}\nPersonagens encontrados: ${added.length}\nIDs em conflito que receberão novos identificadores: ${conflicts}\n\nA importação será feita por acréscimo. Nenhum personagem atual será substituído; campos não reconhecidos também serão preservados. Continuar?`;
   if(!confirm(summary))return;
   db={...previousDb,version:7,settings:{eligiblePowersOnly:true,...(previousDb.settings||{})},characters:[...previousDb.characters,...added],activeId:importedActive||added[0]?.id||previousDb.activeId};
   if(!save()){db=previousDb;renderAll();throw new Error('Nenhum armazenamento confirmou a gravação. Os dados em memória foram restaurados; exporte um backup e libere espaço ou abra em um navegador com IndexedDB.');}
   renderAll();document.dispatchEvent(new Event('characterchange'));alert(`${added.length} personagem(ns) importado(s). Os personagens existentes foram preservados.`);
  }catch(err){if(db!==previousDb)db=previousDb;renderAll();alert(`Importação cancelada: ${err?.message||'arquivo JSON inválido ou incompatível'}. Nenhum dado anterior foi substituído.`);}
  finally{e.target.value='';}
 });
 $('#printButton').addEventListener('click',()=>{setView('character');document.body.classList.add('print-dossier');const cleanup=()=>document.body.classList.remove('print-dossier');window.addEventListener('afterprint',cleanup,{once:true});window.print();setTimeout(cleanup,1500);});
 $('#goAudit').addEventListener('click',()=>setView('audit'));
 $('#addTagPassive').addEventListener('click',()=>{const name=$('#newTagPassiveName').value.trim();if(!name)return alert('Informe o nome da Tag.');const c=active();if(!Object.prototype.hasOwnProperty.call(c.tagPassives,name))c.tagPassives[name]='';$('#newTagPassiveName').value='';save();renderNotes();});
 $('#addSkillPassive').addEventListener('click',()=>{const name=$('#newSkillPassiveName').value.trim();if(!name)return alert('Informe o nome do Traço.');active().skillPassives.push({id:'skill-'+uid(),name,passive:''});$('#newSkillPassiveName').value='';save();renderNotes();});
 $('#tagPassiveList').addEventListener('click',e=>{const b=e.target.closest('[data-remove-tag-passive]');if(!b)return;const c=active();delete c.tagPassives[b.dataset.removeTagPassive];save();renderNotes();});
 $('#skillPassiveList').addEventListener('click',e=>{const b=e.target.closest('[data-remove-skill-passive]');if(!b)return;const c=active();c.skillPassives=c.skillPassives.filter(x=>x.id!==b.dataset.removeSkillPassive);save();renderNotes();});
 $('#originSelect').addEventListener('change',e=>{active().originId=e.target.value;save();renderAll();});$('#creationOrigin').addEventListener('change',e=>{active().originId=e.target.value;save();renderAll();});$('#occupationSelect').addEventListener('change',e=>{active().occupationId=e.target.value;save();renderAll();});$('#creationOccupation').addEventListener('change',e=>{active().occupationId=e.target.value;save();renderAll();});
 $('#secondOrigin').addEventListener('change',e=>{active().secondOriginId=e.target.value;save();renderAll();});$('#originSecondOK').addEventListener('change',e=>{active().secondOriginApproved=e.target.checked;save();renderAll();});$('#originRankToggle').addEventListener('change',e=>{active().originRankActive=e.target.checked;save();renderAll();});$('#werewolfFormToggle').addEventListener('change',e=>{active().alternateFormActive=e.target.checked;save();renderAll();});$('#secondaryMutationToggle').addEventListener('change',e=>{active().secondaryMutationApplied=e.target.checked;save();renderAll();});
 document.addEventListener('input',e=>{const el=e.target,c=active();if(el.dataset.tagPassive!==undefined){c.tagPassives[el.dataset.tagPassive]=el.value;save();}if(el.dataset.skillPassive){const item=c.skillPassives.find(x=>x.id===el.dataset.skillPassive);if(item){item.passive=el.value;save();}}if(el.dataset.skillName){const item=c.skillPassives.find(x=>x.id===el.dataset.skillName);if(item){item.name=el.value;save();}}if(el.dataset.field){const k=el.dataset.field;c[k]=el.type==='checkbox'?el.checked:(k==='age'?(el.value===''?'':num(el.value)):(el.type==='number'?num(el.value):el.value));if(k==='thanosDisappeared'||k==='missedFourYears'){const snap=!!c[k];c.thanosDisappeared=snap;c.missedFourYears=snap;document.querySelectorAll('[data-field="thanosDisappeared"],[data-field="missedFourYears"]').forEach(peer=>{peer.checked=snap;});}document.querySelectorAll(`[data-field="${k}"]`).forEach(peer=>{if(peer!==el){if(peer.type==='checkbox')peer.checked=!!c[k];else peer.value=c[k]??'';}});save();if(k==='age')renderAgeStatus();renderHeader();if($('#view-identity'))renderIdentity();if(['rank','alignment','size','rankCap','rankXMode','originId','occupationId','powerToAttributes','powerToTraits'].includes(k))renderAll();else renderDerived();}if(el.dataset.attr){c.attributes[el.dataset.attr]=num(el.value);save();updateAttributeBudget(c);renderDerived();}if(el.dataset.attrPerm){c.attributePermanent[el.dataset.attrPerm]=num(el.value);save();renderDerived();}if(el.dataset.attrTemp){c.attributeTemporary[el.dataset.attrTemp]=num(el.value);save();renderDerived();}if(el.id==='powerSearch'||el.id==='powerSetFilter'||el.id==='powerSourceFilter')renderPowerCatalog();if(el.id==='librarySearch'||el.id==='libraryType')renderLibrary();if(el.id==='manualHealthModifier'||el.id==='manualFocusModifier'){const target=el.id==='manualHealthModifier'?'HealthMax':'FocusMax',value=num(el.value);c.manualModifiers=c.manualModifiers.filter(m=>m.target!==target);if(value!==0)c.manualModifiers.push({target,value,source:'Ajuste manual do jogador'});save();renderDerived();renderPlay();}});
 document.addEventListener('change',e=>{const el=e.target,c=active();if(el.dataset.field){const k=el.dataset.field;c[k]=el.type==='checkbox'?el.checked:el.value;save();if(k==='age')renderAgeStatus();else renderAll();}if(el.id==='healingFactorCombatantName'){c.healingFactorCombatantName=el.value.trim();save();}if(el.id==='healthCurrent'||el.id==='focusCurrent'||el.id==='karmaCurrent'||el.id==='damageReduction'){c[el.id==='healthCurrent'?'healthCurrent':el.id==='focusCurrent'?'focusCurrent':el.id==='karmaCurrent'?'karmaCurrent':'damageReduction']=num(el.value);save();renderPlay();}});
 $('#addTrait').addEventListener('click',()=>{const v=$('#traitAddSelect').value,c=active();if(!v)return;if(v!=='Surprising Power'&&(c.traitsChosen.includes(v)||allTraits(c).includes(v)))return alert('Trait já presente.');if(c.traitsChosen.length>=traitsBudget(c))return alert('Cota de Traits adicionais esgotada.');c.traitsChosen.push(v);save();renderAll();});
 $('#addTag').addEventListener('click',()=>{const v=$('#tagAddSelect').value,c=active();if(!v)return;if(!c.tagsManual.includes(v))c.tagsManual.push(v);save();renderAll();});
 $('#addCustomTrait').addEventListener('click',createDetailedCustomTrait);$('#addCustomTag').addEventListener('click',createDetailedCustomTag);$('#addCustomOrigin').addEventListener('click',()=>{const v=$('#customOriginName').value.trim(),en=$('#customOriginEnglish')?.value.trim()||'',c=active();if(!v)return;c.customOrigins.push({id:'custom-'+uid(),name:v,nameEn:en,category:'Origem personalizada',source:'Regra da mesa',traits:[],tags:[],powers:[],restrictions:'Origem de mesa: pacote e balanceamento pendentes.'});$('#customOriginName').value='';if($('#customOriginEnglish'))$('#customOriginEnglish').value='';catalogFill();renderAll();renderLibrary();});$('#addCustomOccupation').addEventListener('click',()=>{const v=$('#customOccupationName').value.trim(),en=$('#customOccupationEnglish')?.value.trim()||'',c=active();if(!v)return;c.customOccupations.push({id:'custom-'+uid(),name:v,nameEn:en,category:'Ocupação personalizada',source:'Regra da mesa',traits:[],tags:[]});$('#customOccupationName').value='';if($('#customOccupationEnglish'))$('#customOccupationEnglish').value='';catalogFill();renderAll();renderLibrary();});
 $('#traitSearch').addEventListener('input',e=>{$('#traitAddSelect').innerHTML=traitOptionsMarkup(e.target.value);});$('#tagSearch').addEventListener('input',e=>{$('#tagAddSelect').innerHTML=tagOptionsMarkup(e.target.value);});
 $('#powerCatalog').addEventListener('click',e=>{const b=e.target.closest('[data-add-power-override]');if(b){addPower(b.dataset.addPowerOverride,true);return;}const a=e.target.closest('[data-add-power]');if(a)addPower(a.dataset.addPower);});$('#selectedPowers').addEventListener('click',e=>{const r=e.target.closest('[data-remove-power]');if(r)removePower(num(r.dataset.removePower));const d=e.target.closest('[data-power-detail]');if(d)showPowerDetail(num(d.dataset.powerDetail));});$('#originPowerOptions').addEventListener('click',e=>{const b=e.target.closest('[data-origin-power]');if(b)addPower(b.dataset.originPower);});
 $('#characterWarnings').addEventListener('click',()=>setView('audit'));
 $('#powerSearch').addEventListener('input',renderPowerCatalog);$('#powerSetFilter').addEventListener('change',renderPowerCatalog);$('#powerSourceFilter').addEventListener('change',renderPowerCatalog);$('#eligiblePowerFilter')?.addEventListener('change',e=>{db.settings=db.settings||{};db.settings.eligiblePowersOnly=!!e.target.checked;save();renderPowerCatalog();});$('#librarySearch').addEventListener('input',renderLibrary);$('#libraryType').addEventListener('change',renderLibrary);
 $('#addCondition').addEventListener('click',()=>addCondition($('#conditionSelect').value,$('#conditionDuration').value.trim()));$('#addConcentration').addEventListener('click',()=>{const c=active(),v=$('#concentrationPower').value;if(!v)return alert('Selecione um poder com duração de concentração.');if(c.concentrations.length>=effectiveRank(c))return alert('Limite de concentração por Rank atingido.');if(c.concentrations.includes(v))return alert('Essa concentração já está ativa.');c.concentrations.push(v);save();renderPlay();});
 $('#rollCheck').addEventListener('click',()=>rollTest());$('#rollPureCheck').addEventListener('click',rollPureTest);$('#manualCheck').addEventListener('click',()=>openModal('Inserir resultado d616',`<p>Insira os resultados dos dois d6 e indique se o Dado Marvel mostrou o símbolo.</p><div class="formgrid"><div class="field f4"><label>D6 1</label><input id="manualD1" type="number" min="1" max="6" value="4"></div><div class="field f4"><label>Dado Marvel (valor normal)</label><input id="manualDM" type="number" min="1" max="6" value="4"></div><div class="field f4"><label>D6 2</label><input id="manualD2" type="number" min="1" max="6" value="4"></div></div><label class="switch"><input type="checkbox" id="manualLogo"> O símbolo Marvel apareceu</label><button class="btn primary" id="applyManual" style="margin-top:10px">Calcular resultado</button>`));
 $('#calculateDamage').addEventListener('click',calculateDamage);$('#spendKarmaHealth').addEventListener('click',()=>spendKarma('health'));$('#spendKarmaFocus').addEventListener('click',()=>spendKarma('focus'));$('#sleepReset').addEventListener('click',restCharacter);
 $('#addCombatantConfirm').addEventListener('click',addCombatantFromForm);
 $('#addCombatant').addEventListener('click',()=>$('#combatantName').focus());
 $('#startRound').addEventListener('click',startCombatRound);
 $('#nextTurn').addEventListener('click',advanceCombatTurn);
 $('#prevTurn').addEventListener('click',previousCombatTurn);
 $('#clearCombat').addEventListener('click',clearCombatSession);
 $('#addForm').addEventListener('click',()=>{const name=$('#formName').value.trim();if(!name)return;const c=active();c.forms.push({name,trigger:$('#formTrigger').value,details:$('#formDetails').value});['formName','formTrigger','formDetails'].forEach(x=>$('#'+x).value='');save();renderCampaign();renderDerived();});$('#toggleAddItem').addEventListener('click',()=>{const panel=$('#inventoryAddPanel');panel.hidden=!panel.hidden;$('#toggleAddItem').textContent=panel.hidden?'＋ Adicionar item':'Fechar cadastro';if(!panel.hidden)$('#itemName').focus();});$('#cancelAddItem').addEventListener('click',()=>{$('#inventoryAddPanel').hidden=true;$('#toggleAddItem').textContent='＋ Adicionar item';});$('#addItem').addEventListener('click',()=>{const name=$('#itemName').value.trim();if(!name)return alert('Informe o nome do item.');const c=active();const quantity=Math.max(1,Math.floor(num($('#itemQuantity').value)||1));const weight=$('#itemWeight').value.trim()===''?'':Math.max(0,num($('#itemWeight').value));c.inventory.push({name,type:$('#itemType').value,quantity,weight,equipped:$('#itemEquipped').checked,details:$('#itemDetails').value});['itemName','itemDetails','itemWeight'].forEach(x=>$('#'+x).value='');$('#itemQuantity').value='1';$('#itemEquipped').checked=false;$('#inventoryAddPanel').hidden=true;$('#toggleAddItem').textContent='＋ Adicionar item';save();renderCampaign();renderDerived();});$('#moneyCurrency')?.addEventListener('change',e=>{active().moneyCurrency=e.target.value;save();renderCampaign();});$('#moneyBalance')?.addEventListener('change',e=>{active().moneyBalance=Math.max(0,num(e.target.value));save();renderCampaign();});$('#moneyNote')?.addEventListener('change',e=>{active().moneyNote=e.target.value;save();});$('#addMoneyMovement')?.addEventListener('click',()=>{const c=active(),amount=Math.max(0,num($('#moneyAmount').value));if(!amount)return alert('Informe um valor maior que zero.');const type=$('#moneyType').value;if(type==='out'&&amount>num(c.moneyBalance))return alert('Saldo insuficiente para essa saída.');c.moneyCurrency=$('#moneyCurrency').value;c.moneyBalance=Math.max(0,num(c.moneyBalance)+(type==='in'?amount:-amount));c.moneyHistory=c.moneyHistory||[];c.moneyHistory.unshift({type,amount,currency:c.moneyCurrency,description:$('#moneyDescription').value.trim(),date:new Date().toLocaleString('pt-BR')});$('#moneyAmount').value='';$('#moneyDescription').value='';save();renderCampaign();});$('#addHistory').addEventListener('click',()=>{const textv=$('#historyNote').value.trim();if(!textv)return;active().historyLog.unshift({date:new Date().toLocaleString('pt-BR'),text:textv});$('#historyNote').value='';save();renderCampaign();});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-remove-trait]');if(b){active().traitsChosen.splice(num(b.dataset.removeTrait),1);save();renderAll();}const t=e.target.closest('[data-remove-tag]');if(t){active().tagsManual.splice(num(t.dataset.removeTag),1);save();renderAll();}const cond=e.target.closest('[data-remove-condition]');if(cond){active().conditions.splice(num(cond.dataset.removeCondition),1);save();renderPlay();}const con=e.target.closest('[data-remove-concentration]');if(con){active().concentrations.splice(num(con.dataset.removeConcentration),1);save();renderPlay();}const co=e.target.closest('[data-remove-combatant]');if(co)removeCombatantAt(num(co.dataset.removeCombatant));const turn=e.target.closest('[data-turn]');if(turn){active().turnIndex=num(turn.dataset.turn);save();renderPlay();}const mark=e.target.closest('[data-mark-action]');if(mark){const actor=active().combatants[num(mark.dataset.markAction)];if(actor){actor[mark.dataset.action]=true;save();renderPlay();}}const f=e.target.closest('[data-remove-form]');if(f){active().forms.splice(num(f.dataset.removeForm),1);save();renderCampaign();renderDerived();}const it=e.target.closest('[data-remove-item]');if(it){active().inventory.splice(num(it.dataset.removeItem),1);save();renderCampaign();renderDerived();}const use=e.target.closest('[data-use-power]');if(use)usePowerAt(num(use.dataset.usePower));});
 $('#modalBody').addEventListener('click',e=>{if(e.target.id==='applyManual'){const d1=num($('#manualD1').value),dm=num($('#manualDM').value),d2=num($('#manualD2').value);if([d1,dm,d2].some(x=>x<1||x>6))return alert('Cada dado deve ficar entre 1 e 6.');closeModal();rollTest({d1,dm,d2,logo:$('#manualLogo').checked});}});$('#modalClose').addEventListener('click',closeModal);$('#modalBack').addEventListener('click',e=>{if(e.target.id==='modalBack')closeModal();});
}
function spendKarma(kind){
 const c=active(),d=derived(c);if(num(c.karmaCurrent)<1)return alert('Sem Karma disponível.');
 if(num(c.healthCurrent)<=-d.healthMax)return alert('Um personagem morto não pode realizar esta recuperação.');
 if(num(c.focusCurrent)<=-d.focusMax)return alert('Um personagem Abalado (Shattered) não pode realizar esta recuperação.');
 const attr=kind==='health'?'Resilience':'Vigilance';const attrEl=$('#checkAttribute'),targetEl=$('#checkTarget'),oldAttr=attrEl.value,oldTarget=targetEl.value;
 attrEl.value=attr;targetEl.value='10';c.karmaCurrent-=1;
 const result=rollTest();attrEl.value=oldAttr;targetEl.value=oldTarget;
 const success=String(result.result).includes('Sucesso');
 if(success){const marvel=result.mLogo?6:result.dm;const fantastic=!!result.mLogo;const raw=marvel*d.rank*(fantastic?2:1);const key=kind==='health'?'healthCurrent':'focusCurrent';const max=kind==='health'?d.healthMax:d.focusMax;const before=num(c[key]);const after=Math.min(max,before+raw);c[key]=after;$('#checkResult').innerHTML+=`<div class="notice success" style="margin-top:10px">Recuperação com Karma: 1 Karma gasto; Teste de ${kind==='health'?'Resiliência (Saúde)':'Vigilância (Foco)'} contra NA 10. Recuperação ${marvel} × Rank ${d.rank}${fantastic?' × 2 (Sucesso Fantástico)':''} = ${raw}; ${after-before} ponto(s) recuperado(s), até o máximo ${max}.</div>`;}
 else $('#checkResult').innerHTML+=`<div class="notice warn" style="margin-top:10px">Recuperação com Karma: 1 Karma gasto; o teste falhou e nenhum recurso foi recuperado.</div>`;
 save();renderPlay();
}
function restCharacter(){
 const c=active(),d=derived(c);if(num(c.healthCurrent)<=-d.healthMax)return alert('Um personagem morto não recupera com descanso.');if(num(c.focusCurrent)<=-d.focusMax)return alert('Um personagem Abalado (Shattered) não recupera com descanso.');
 const mode=prompt('Tipo de recuperação:\n1 — Descanso leve (Rank por hora)\n2 — Sono (2 × Rank por hora)','1');if(mode===null)return;if(!['1','2'].includes(mode))return alert('Escolha 1 ou 2.');
 const hours=Number(prompt('Quantas horas?','1'));if(!Number.isFinite(hours)||hours<=0||!Number.isInteger(hours))return alert('Informe um número inteiro de horas maior que zero.');
 const rate=d.rank*(mode==='2'?2:1);const hBefore=num(c.healthCurrent),fBefore=num(c.focusCurrent);c.healthCurrent=Math.min(d.healthMax,hBefore+rate*hours);c.focusCurrent=Math.min(d.focusMax,fBefore+rate*hours);
 let karmaReset=false;if(mode==='2'){const full=prompt('Foi uma noite completa de sono? Digite SIM para restaurar o Karma ao valor inicial; qualquer outra resposta mantém o saldo.','NÃO');if(String(full||'').trim().toLowerCase()==='sim'){c.karmaCurrent=c.alignment==='Heroic'?d.rank:0;karmaReset=true;}}
 save();renderPlay();alert(`${mode==='2'?'Sono':'Descanso leve'} registrado: ${hours} hora(s), recuperação de ${rate*hours} Saúde e ${rate*hours} Foco, limitada aos máximos.${karmaReset?' Karma restaurado ao valor inicial.':''}`);
}
function downloadBlob(blob,name){const a=document.createElement('a');const url=URL.createObjectURL(blob);a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
function slugFile(s){return String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'personagem';}

/* ===== Modules added in the integrated update ===== */
function activeCostume(c){return (c.costumes||[]).find(x=>x.equipped)||null;}
function costumeEffects(c){
 const s=activeCostume(c),empty={attributeBonuses:{},healthMax:0,focusMax:0,damageReduction:0,focusReduction:0,initiative:0,speed:0,active:false,name:''};
 if(!s||!s.bonusEnabled||!s.approved)return empty;
 return {attributeBonuses:s.attributeBonuses||{},healthMax:num(s.healthMax),focusMax:num(s.focusMax),damageReduction:num(s.damageReduction),focusReduction:num(s.focusReduction),initiative:num(s.initiative),speed:num(s.speed),active:true,name:s.name||'Traje equipado'};
}
function ageInfo(c){
 const chrono=c.age===''||c.age===null||c.age===undefined?'':num(c.age);
 let subjective=c.subjectiveAge===''||c.subjectiveAge===null||c.subjectiveAge===undefined?'':num(c.subjectiveAge);
 let automatic=false;
 if(subjective===''&&c.missedFourYears&&chrono!==''){subjective=Math.max(0,chrono-4);automatic=true;}
 return {chrono,subjective,automatic,apparent:c.apparentAge||''};
}
function safeImageSrc(src){
 const v=String(src||'').trim();
 if(/^data:image\/(?:jpeg|png|webp|gif);base64,/i.test(v))return v;
 try{const u=new URL(v,location.href);if(['http:','https:'].includes(u.protocol)&&u.origin===location.origin)return u.href;if(['http:','https:'].includes(u.protocol))return u.href;}catch(e){}
 return '';
}
function renderIdentity(){
 const c=active(),age=ageInfo(c),suit=activeCostume(c);
 const summary=$('#identitySummary');
 if(summary){
  const cells=[
   ['Terra original',c.originEarth||'Não informada'],
   ['Origem',c.birthplace||c.countryOfOrigin||'Não informada'],
   ['Espécie',c.species||'Não informada'],
   ['Nacionalidade',c.nationality||c.countryOfOrigin||'Não informada'],
   ['Local de criação',c.raisedIn||'Não informado'],
   ['Localização atual',c.currentLocation||'Não informada'],
   ['Idade cronológica',age.chrono===''?'Não informada':age.chrono+' anos'],
   ['Idade subjetiva',age.subjective===''?'Não informada':age.subjective+' anos'+(age.automatic?' · cálculo automático':'')],
   ['Super-herói favorito',c.favoriteHero||'Não informado'],
   ['Status na campanha',c.characterStatus||'Não informado'],
   ['Traje vestido',suit?.name||'Nenhum']
  ];
  summary.innerHTML=cells.map(([k,v])=>`<div class="identity-chip"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
 }
 const ageNotice=$('#ageRuleNotice');
 if(ageNotice){
  if(age.automatic)ageNotice.textContent=`Idade subjetiva calculada: ${age.chrono} − 4 = ${age.subjective} anos. Como o campo manual está vazio, a ficha aplica a regra narrativa dos quatro anos sem alterar valores mecânicos.`;
  else if(c.missedFourYears&&age.subjective!=='')ageNotice.textContent=`Idade subjetiva manual: ${age.subjective} anos. A idade cronológica é ${age.chrono} anos. O cálculo automático foi suspenso para evitar descontar quatro anos duas vezes.`;
  else if(c.missedFourYears)ageNotice.textContent='A regra dos quatro anos está marcada, mas a idade cronológica ainda não foi informada. A idade subjetiva será calculada quando houver um valor.';
  else ageNotice.textContent='A diferença de quatro anos não está ativa. Informe a idade subjetiva manualmente quando a história exigir uma diferença temporal.';
 }
 const gallery=$('#characterGallery');
 if(gallery)gallery.innerHTML=(c.gallery||[]).length?c.gallery.map(x=>{
  const src=safeImageSrc(x.src);
  const related=(c.costumes||[]).find(s=>s.id===x.costumeId);return `<article class="gallery-item">${src?`<img src="${esc(src)}" alt="${esc(x.caption||x.kind||'Imagem do personagem')}" loading="lazy" onerror="this.onerror=null;this.src='/assets/presets/avatar-unknown.svg'">`:'<div class="suit-thumb placeholder">Imagem indisponível</div>'}<span class="pill">${esc(x.kind||'Imagem')}</span>${related?`<span class="tiny muted">Traje: ${esc(related.name)}</span>`:''}<span class="tiny muted">${esc(x.caption||'Sem legenda')}</span><button class="btn small danger" data-remove-gallery="${esc(x.id)}" type="button">Remover imagem</button></article>`;
 }).join(''):'<div class="empty">A galeria ainda está vazia. Adicione um retrato, traje, forma ou equipamento.</div>';
 const heroPreview=$('#heroImagePreview');if(heroPreview){const worn=(c.costumes||[]).find(x=>x.equipped&&x.image);const portrait=(c.gallery||[]).find(x=>x.kind==='Retrato'&&!x.presetKey&&safeImageSrc(x.src))||(c.gallery||[]).find(x=>x.kind==='Retrato'&&safeImageSrc(x.src))||(c.gallery||[]).find(x=>safeImageSrc(x.src));const src=safeImageSrc(worn?.image||portrait?.src||'');const label=worn?`Traje vestido: ${worn.name}`:(portrait?.caption||portrait?.kind||'Imagem do personagem');heroPreview.innerHTML=src?`<img src="${esc(src)}" alt="${esc(label)}" onerror="this.onerror=null;this.src='/assets/presets/avatar-unknown.svg'"><div><strong>${esc(c.codename||c.realName||'Personagem')}</strong><div class="tiny muted">${esc(label)}</div></div>`:`<svg class="default-portrait" viewBox="0 0 600 520" role="img" aria-label="Retrato ilustrativo padrão de personagem" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pbgDefault" x2="1" y2="1"><stop stop-color="#253b55"/><stop offset="1" stop-color="#101725"/></linearGradient><linearGradient id="capeDefault" x2="1" y2="1"><stop stop-color="#b93449"/><stop offset="1" stop-color="#541f35"/></linearGradient></defs><rect width="600" height="520" fill="url(#pbgDefault)"/><circle cx="300" cy="205" r="170" fill="none" stroke="#e5bd70" stroke-opacity=".18" stroke-width="2"/><path d="M130 520 Q150 350 240 315 L360 315 Q450 350 470 520Z" fill="url(#capeDefault)"/><path d="M220 320 L250 278 L350 278 L380 320 L420 520 L180 520Z" fill="#18283b" stroke="#7890a9" stroke-width="5"/><path d="M250 285 L300 330 L350 285 L365 355 L300 400 L235 355Z" fill="#c99b62"/><path d="M260 150 Q300 95 340 150 L350 245 Q330 285 300 290 Q270 285 250 245Z" fill="#b8c4d0" stroke="#e5bd70" stroke-width="5"/><path d="M248 178 Q300 125 352 178 L342 205 Q300 185 258 205Z" fill="#172536"/><text x="300" y="475" text-anchor="middle" fill="#e5bd70" font-family="Arial,sans-serif" font-size="16" letter-spacing="5">PERSONAGEM</text></svg><div><strong>${esc(c.codename||c.realName||'Imagem do personagem')}</strong><div class="tiny muted">Retrato ilustrativo padrão · substitua pela imagem do personagem na galeria do Dossiê.</div></div>`;}
 const costumes=$('#costumeList');
 if(costumes){
  const list=c.costumes||[];
  costumes.innerHTML=list.length?list.map(x=>{
   const src=safeImageSrc(x.image);
   const bOn=!!(x.equipped&&x.bonusEnabled&&x.approved);
   const bonusText=bOn?`Bônus validados · ${Object.entries(x.attributeBonuses||{}).filter(([,v])=>num(v)!==0).map(([k,v])=>`${PTATTR[k]||k} ${num(v)>0?'+':''}${num(v)}`).join(', ')||'sem bônus de atributo'} · Saúde ${num(x.healthMax)>=0?'+':''}${num(x.healthMax)} · Foco ${num(x.focusMax)>=0?'+':''}${num(x.focusMax)} · DR ${num(x.damageReduction)} · deslocamento ${num(x.speed)>=0?'+':''}${num(x.speed)}`:`Sem bônus aplicado${x.equipped?' · traje vestido, mas bônus desabilitados ou sem aprovação':''}`;
   return `<article class="suit-card ${x.equipped?'suit-active':''}">${src?`<img class="suit-thumb" src="${esc(src)}" alt="${esc(x.name)}" onerror="this.onerror=null;this.src='/assets/presets/costume-custom.svg'">`:'<div class="suit-thumb placeholder">TRAJE</div>'}<div><div class="row" style="gap:7px;flex-wrap:wrap"><strong>${esc(x.name)}</strong>${x.category?`<span class="pill">${esc(x.category)}</span>`:''}${x.status?`<span class="pill">${esc(x.status)}</span>`:''}${x.equipped?'<span class="pill ok">Vestido</span>':''}${x.approved?'<span class="pill ok">Aprovado</span>':'<span class="pill warn">Pendente</span>'}</div><span class="sub">${esc(x.material||'Material não informado')} · ${esc(x.maker||'Criador não informado')}</span><span class="sub">${esc(x.tech||'')} ${esc(x.resistances||'')} ${esc(x.limitations||'')} ${esc(x.description||'')}</span><span class="sub">${esc(bonusText)}</span></div><div class="actions"><button class="btn small ${x.equipped?'':'primary'}" data-equip-suit="${esc(x.id)}" type="button">${x.equipped?'Retirar':'Vestir'}</button><button class="btn small" data-edit-suit="${esc(x.id)}" type="button">Editar</button><button class="btn small" data-export-suit="${esc(x.id)}" type="button">Exportar</button><button class="btn small danger" data-remove-suit="${esc(x.id)}" type="button">Excluir</button></div></article>`;
  }).join(''):'<div class="empty">Nenhum traje cadastrado.</div>';
 }
 const galleryCostume=$('#galleryCostume');if(galleryCostume){const keep=galleryCostume.value;galleryCostume.innerHTML='<option value="">Nenhum / não se aplica</option>'+(c.costumes||[]).map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');galleryCostume.value=keep;}
 const count=$('#costumeCount');if(count)count.textContent=`${(c.costumes||[]).length} ${c.costumes?.length===1?'traje':'trajes'}`;
 const label=$('#equippedCostumeLabel');if(label)label.textContent=suit?.name||'Nenhum';
 const summaryBox=$('#costumeBonusSummary');
 if(summaryBox){
  const eff=costumeEffects(c);
  if(!suit)summaryBox.textContent='Nenhum traje vestido. Os valores-base permanecem intactos.';
  else if(!eff.active)summaryBox.textContent=`${suit.name} está vestido, mas nenhum bônus foi aplicado. Habilite os bônus e marque a aprovação do Narrador para ativá-los.`;
  else summaryBox.textContent=`Bônus ativos de ${suit.name}: ${Object.entries(eff.attributeBonuses).filter(([,v])=>num(v)!==0).map(([k,v])=>`${PTATTR[k]||k} ${num(v)>0?'+':''}${num(v)}`).join(', ')||'sem atributos'}; Saúde ${eff.healthMax>=0?'+':''}${eff.healthMax}; Foco ${eff.focusMax>=0?'+':''}${eff.focusMax}; Redução Saúde ${eff.damageReduction}; Redução Foco ${eff.focusReduction}; Iniciativa ${eff.initiative>=0?'+':''}${eff.initiative}; deslocamento ${eff.speed>=0?'+':''}${eff.speed}. Valores-base preservados.`;
 }
 renderHeader();
}
function renderHeader(){
 const c=active();
 const el=$('#characterSelect');
 if(el){el.innerHTML=db.characters.map(x=>`<option value="${esc(x.id)}">${esc(x.codename||x.realName||'Sem nome')}</option>`).join('');el.value=c.id;}
 const title=$('#heroTitle');if(title)title.textContent=c.codename||c.realName||'Novo personagem';
 const pill=$('#rankPill');if(pill)pill.textContent=`Patamar ${effectiveRank(c)} · ${({Heroic:'Heroico',Villainous:'Vilanesco',Antihero:'Anti-herói',Antivillain:'Antivilão',Vigilante:'Vigilante',Civilian:'Civil',Independent:'Independente',Cosmic:'Entidade cósmica',Neutral:'Neutro',Other:'Outro'}[c.alignment]||'Outro')}`;
 const facts=[];
 const age=ageInfo(c);
 if(age.chrono!=='')facts.push(`${age.chrono} anos cronológicos`);
 if(age.subjective!=='')facts.push(`${age.subjective} anos subjetivos${age.automatic?' (−4 anos)':''}`);
 if(c.originEarth)facts.push(`Terra original: ${c.originEarth}`);
 if(c.currentLocation)facts.push(`Atual: ${c.currentLocation}`);
 if(c.favoriteHero)facts.push(`Favorito: ${c.favoriteHero}`);
 const suit=activeCostume(c);if(suit)facts.push(`Traje: ${suit.name}`);
 if(c.thanosDisappeared)facts.push('Desapareceu no Estalo');
 const q=$('#heroQuickFacts');if(q)q.innerHTML=facts.map((x,i)=>`<span class="hero-fact ${i===facts.length-1&&c.thanosDisappeared?'emphasis':''}">${esc(x)}</span>`).join('');
}
function renderNotes(){
 const c=active(),activeTags=[...new Set(allTags(c).map(x=>String(x||'').trim()).filter(Boolean))],savedTags=Object.keys(c.tagPassives||{});
 const allTagNames=[...activeTags,...savedTags.filter(x=>!activeTags.includes(x))];
 const count=$('#tagPassiveCount');if(count)count.textContent=`${activeTags.length} Tags ativas`;
 const tagList=$('#tagPassiveList');
 if(tagList)tagList.innerHTML=allTagNames.length?allTagNames.map(tag=>{
  const isActive=activeTags.includes(tag),value=String(c.tagPassives?.[tag]||''),id='tagpassive-'+slugFile(tag),meta=c.customTagRecords?.find(x=>x.name===tag);
  return `<article class="passive-note-card"><div class="row between"><div><strong>${esc(tagDisplayName(tag))}</strong><span class="sub">${isActive?'Tag presente na ficha':'Anotação preservada · Tag não ativa'}${meta?.category?' · '+esc(meta.category):''}</span>${meta?.description?`<span class="sub">${esc(meta.description)}</span>`:''}</div><div class="row" style="gap:6px"><span class="pill ${isActive?'ok':'warn'}">${isActive?'Ativa':'Arquivada'}</span><button type="button" class="btn small danger" data-remove-tag-passive="${esc(tag)}" title="Excluir esta anotação">×</button></div></div><label class="passive-label" for="${esc(id)}">Descrição pessoal / observações da Tag</label><textarea id="${esc(id)}" data-tag-passive="${esc(tag)}" placeholder="Registre contexto, vínculos, condições e referência da mesa...">${esc(value)}</textarea></article>`;
 }).join(''):'<div class="empty">Nenhuma Tag ativa ou anotação registrada. As Tags da origem, ocupação e ficha aparecem aqui automaticamente.</div>';
 const skillCount=$('#skillPassiveCount');if(skillCount)skillCount.textContent=`${c.skillPassives.length} Traços anotados`;
 const skillList=$('#skillPassiveList');
 if(skillList)skillList.innerHTML=c.skillPassives.length?c.skillPassives.map((t,i)=>`<article class="passive-note-card" data-skill-card="${esc(t.id)}">
  <div class="row between"><strong>Traço ${i+1}</strong><button type="button" class="btn small danger" data-remove-skill-passive="${esc(t.id)}">Remover</button></div>
  <div class="formgrid">
   <div class="field f6"><label>Nome em português</label><input data-skill-name="${esc(t.id)}" value="${esc(t.name)}" placeholder="Nome do Traço"/></div><div class="field f6"><label>Nome original / inglês</label><input data-skill-english="${esc(t.id)}" value="${esc(t.nameEn||'')}" placeholder="Original name"/></div>
   <div class="field f6"><label>Classificação</label><select data-skill-origin="${esc(t.id)}"><option ${t.origin==='Oficial'?'selected':''}>Oficial</option><option ${t.origin==='Personalizado'?'selected':''}>Personalizado</option><option ${t.origin==='Adaptado'?'selected':''}>Adaptado</option></select></div>
   <div class="field f6"><label>Descrição / resumo fiel</label><textarea data-skill-description="${esc(t.id)}" rows="2">${esc(t.description||'')}</textarea></div>
   <div class="field f6"><label>Efeito mecânico</label><textarea data-skill-effect="${esc(t.id)}" rows="2">${esc(t.effect||'')}</textarea></div>
   <div class="field f6"><label>Descrição pessoal da passiva</label><textarea data-skill-passive="${esc(t.id)}" rows="3">${esc(t.passive||'')}</textarea></div>
   <div class="field f6"><label>Condições de ativação</label><textarea data-skill-conditions="${esc(t.id)}" rows="2">${esc(t.conditions||'')}</textarea></div>
   <div class="field f6"><label>Limitações</label><textarea data-skill-limitations="${esc(t.id)}" rows="2">${esc(t.limitations||'')}</textarea></div>
   <div class="field f6"><label>Observações</label><textarea data-skill-notes="${esc(t.id)}" rows="2">${esc(t.notes||'')}</textarea></div>
  </div>
 </article>`).join(''):'<div class="empty">Nenhum Traço anotado. Use o campo abaixo para criar um registro personalizado ou adaptado, sem alterar o catálogo oficial.</div>';
}
function renderSelectedPowers(){
 const c=active(),list=$('#selectedPowers');
 if(list)list.innerHTML=c.powerPicks.length?c.powerPicks.map((p,i)=>{
  const info=p.customData?{label:'Personalizado',text:p.customData.type||'Regra da campanha'}:powerAutomationInfo(p.name),auto=info.label.startsWith('Automático');
  return `<div class="listitem"><div><strong>${esc(powerDisplayName(p.name))}</strong><span class="sub">${esc(p.setChoice||'Basic Powers')} · ${p.customData?'Personalizado':(p.originPower?'Origem':'Escolha')}</span><span class="pill ${p.customData?'warn':(auto?'ok':'warn')}">${esc(info.label)}</span><span class="sub">${esc(info.text||p.customData?.mechanics||'')}</span>${p.rollConfig?.expression?`<span class="pill">${esc(p.rollConfig.type==='damage'?'Dano':'Efeito')}: ${esc(p.rollConfig.expression)}</span>`:''}</div><div class="actions"><button class="btn small" data-power-detail="${i}">Detalhes / rolagem</button><button class="btn small" data-toggle-favorite="${i}" aria-label="${p.favorite?'Remover favorito':'Marcar favorito'}">${p.favorite?'★':'☆'}</button><button class="btn small danger" data-remove-power="${i}">×</button></div></div>`;
 }).join(''):'<div class="empty">Nenhum poder selecionado.</div>';
 const tree=$('#powerTree');
 if(tree)tree.innerHTML=c.powerPicks.length?c.powerPicks.map(p=>`<div class="listitem"><div><strong>${esc(powerDisplayName(p.name))}</strong><span class="sub">Pré-requisitos: ${esc((p.prerequisites||[]).join(', ')||p.customData?.notes||'nenhum registrado')}</span></div><span class="pill ${p.prerequisites?.length?'warn':'ok'}">${p.customData?'Personalizado':(p.prerequisites?.length?'Dependência':'Inicial')}</span></div>`).join(''):'<div class="empty">Adicione poderes para visualizar seus pré-requisitos. Árvores integrais do apêndice não estão modeladas visualmente.</div>';
 renderPowerRollHistory();
}
function parseDiceExpression(expression){
 const raw=String(expression||'').trim().replace(/\s+/g,'');
 const match=raw.match(/^(\d{1,3})d(4|6|8|10|12|20|100)([+-]\d{1,5})?$/i);
 if(!match)return null;
 const count=Number(match[1]),sides=Number(match[2]),modifier=Number(match[3]||0);
 if(count<1||count>100||sides<2||Math.abs(modifier)>10000)return null;
 return {count,sides,modifier,expression:raw};
}
function renderPowerRollHistory(){
 const el=$('#powerRollHistory'),c=active();if(!el)return;
 el.innerHTML=(c.rollHistory||[]).length?c.rollHistory.slice(0,40).map(r=>`<div class="listitem"><div><strong>${esc(powerDisplayName(r.power))} · ${esc(r.type==='damage'?'Dano':'Efeito')}</strong><span class="sub">${esc(r.expression)} → [${(r.dice||[]).join(', ')}] ${num(r.modifier)>=0?'+':''}${num(r.modifier)} = <b>${num(r.total)}</b> · ${esc(r.when||'')}</span><span class="sub">${esc(r.label||'Resultado')}</span></div></div>`).join(''):'<div class="empty">Nenhuma rolagem de poder registrada.</div>';
}
function showPowerDetail(i){
 const c=active(),p=c.powerPicks[i];if(!p)return;
 const d=p.customData||findPower(p.name)||findPower(p.catalogName),cfg=p.rollConfig||{type:'damage',expression:'',label:'Dano / efeito',notes:''};
 const pe=powerAutomationInfo(p.name),permanent=!p.customData&&(pe.label.startsWith('Automático')||String(d?.duration||'').toLowerCase().includes('permanente'));
 const desc=p.customData?`<p><b>Tipo:</b> ${esc(p.customData.type||'Outro')} · <b>Origem:</b> Personalizado</p><p><b>Descrição narrativa:</b> ${esc(p.customData.narrative||'Não informada')}</p><p><b>Aparência visual:</b> ${esc(p.customData.appearance||'Não informada')}</p><p><b>Descrição mecânica:</b> ${esc(p.customData.mechanics||'Pendente de definição/validação pelo Narrador')}</p>`:`${d?.summary?`<p><b>Resumo narrativo:</b> ${esc(d.summary)}</p>`:''}${d?.restriction?`<p><b>Restrição:</b> ${esc(d.restriction)}</p>`:''}`;
 const cost=p.customData?.cost||d?.cost||'Não especificado',action=p.customData?.action||d?.action||'Não catalogada',duration=p.customData?.duration||d?.duration||'Não catalogada',range=p.customData?.range||d?.range||'Não catalogado';
 openModal(powerDisplayName(p.name),`<p><b>Conjunto:</b> ${esc(p.setChoice||'Poder básico')} · <b>Patamar mínimo:</b> ${esc(p.customData?.minRank||d?.minRank||'Não informado')}</p><p><b>Ação:</b> ${esc(action)} · <b>Duração:</b> ${esc(duration)}</p><p><b>Alcance:</b> ${esc(range)} · <b>Custo:</b> ${esc(cost)}</p><div class="notice info tiny">Regra de alcance configurada para a mesa: o alcance listado é o máximo sem Desvantagem; até o dobro, o uso exige Desvantagem; acima do dobro, o alvo não pode ser atingido. Se o poder não tiver alcance registrado, não presuma uma distância.</div><p><b>Pré-requisitos:</b> ${esc((p.prerequisites||[]).join(', ')||p.customData?.notes||'Não registrados')}</p><p><b>Referência:</b> ${p.customData?'Conteúdo personalizado':`PDF, p. ${d?.page||'não localizada'}`}</p>${desc}<div class="notice ${permanent?'success':'info'}">${permanent?'Poder permanente: seu efeito reconhecido permanece ativo enquanto estiver selecionado.':p.customData?'Poder personalizado: valide o equilíbrio, os custos e os efeitos com o Narrador.':'Efeito contextual: confirme aplicação e exceções com a descrição do poder e o Narrador.'}</div>
 <div class="barline"></div><h3>Rolagem própria de dano ou efeito</h3><p class="tiny muted">Independente do teste d616. Use uma expressão simples, por exemplo 3d6+2, 2d10-1 ou 1d12. Não preencha quando o poder não exigir uma rolagem própria.</p>
 <div class="formgrid"><div class="field f4"><label>Tipo</label><select id="powerRollType">${['damage','effect'].map(x=>`<option value="${x}" ${cfg.type===x?'selected':''}>${x==='damage'?'Dano':'Efeito'}</option>`).join('')}</select></div><div class="field f4"><label>Expressão de dados</label><input id="powerRollExpression" value="${esc(cfg.expression||'')}" placeholder="Ex.: 3d6+2"/></div><div class="field f4"><label>O que representa?</label><input id="powerRollLabel" value="${esc(cfg.label||'Dano / efeito')}" placeholder="Dano, cura, intensidade..."/></div><div class="field f12"><label>Observações</label><textarea id="powerRollNotes" rows="2">${esc(cfg.notes||'')}</textarea></div></div>
 <div class="quick-actions"><button class="btn primary" id="savePowerRoll" data-power-index="${i}">Salvar configuração</button><button class="btn" id="rollPowerNow" data-power-index="${i}">Salvar e rolar</button>${!permanent?`<button class="btn" id="usePowerModal" data-power-index="${i}">Usar poder / registrar Foco</button>`:''}</div><div class="roll-result" id="powerRollResult" aria-live="polite">Configure os dados para habilitar a rolagem independente.</div>`);
}
function savePowerRollConfig(i,rollNow=false){
 const p=active().powerPicks[i];if(!p)return;
 const expression=$('#powerRollExpression')?.value.trim()||'';
 if(expression&&!parseDiceExpression(expression))return alert('Expressão inválida. Use, por exemplo, 3d6+2, 2d10-1 ou 1d12. Quantidade máxima: 100 dados.');
 p.rollConfig={type:$('#powerRollType')?.value||'damage',expression,label:$('#powerRollLabel')?.value.trim()||'Dano / efeito',notes:$('#powerRollNotes')?.value||''};
 save();renderSelectedPowers();
 if(rollNow){if(!expression)return alert('Informe uma expressão antes de rolar.');rollPowerDice(i);}
 else {const result=$('#powerRollResult');if(result)result.textContent=expression?'Configuração salva. A rolagem está separada do teste d616.':'Configuração salva sem rolagem própria.';}
}
function rollPowerDice(i){
 const c=active(),p=c.powerPicks[i],cfg=p?.rollConfig,parsed=parseDiceExpression(cfg?.expression);
 if(!p||!parsed)return alert('Configure uma expressão válida antes de rolar.');
 const dice=Array.from({length:parsed.count},()=>1+Math.floor(Math.random()*parsed.sides)),sum=dice.reduce((a,b)=>a+b,0),total=sum+parsed.modifier;
 const record={id:uid(),power:p.name,type:cfg.type||'damage',expression:parsed.expression,dice,modifier:parsed.modifier,total,label:cfg.label||'Dano / efeito',when:new Date().toLocaleString('pt-BR')};
 c.rollHistory.unshift(record);c.rollHistory=c.rollHistory.slice(0,100);
 const out=$('#powerRollResult');
 if(out)out.innerHTML=`<strong>${esc(record.label)}: ${total}</strong><div>${dice.map((n,j)=>`<span class="roll-die" title="Dado ${j+1}">${n}</span>`).join('')} <span class="muted tiny"> ${parsed.count}d${parsed.sides} ${parsed.modifier>=0?'+':''}${parsed.modifier}</span></div><div class="tiny muted">Teste d616 não alterado · ${esc(record.when)}</div>`;
 save();renderPowerRollHistory();
}
function createCustomPower(){
 const name=$('#customPowerName').value.trim();if(!name)return alert('Informe o nome do poder.');
 const c=active(),minRank=$('#customPowerRank').value?num($('#customPowerRank').value):null;
 if(minRank&&minRank>effectiveRank(c))return alert(`Este poder exige Patamar ${minRank}; o personagem está no Patamar ${effectiveRank(c)}.`);
 const expression=$('#customPowerDice').value.trim();if(expression&&!parseDiceExpression(expression))return alert('Expressão de dados inválida. Use, por exemplo, 3d6+2.');
 const set=$('#customPowerSet').value.trim()||'Poderes personalizados',type=$('#customPowerType').value;
 const customData={type,narrative:$('#customPowerNarrative').value,appearance:$('#customPowerAppearance').value,mechanics:$('#customPowerMechanics').value,minRank,cost:$('#customPowerCost').value,action:$('#customPowerAction').value,duration:$('#customPowerDuration').value,range:$('#customPowerRange').value,trigger:$('#customPowerTrigger').value,notes:$('#customPowerNotes').value};
 const pick={id:'custom-power-'+uid(),name,catalogName:name,sets:[set],setChoice:set,basic:false,prerequisites:[],originPower:false,customData,rollConfig:expression?{type:$('#customPowerRollType').value,expression,label:$('#customPowerRollLabel').value.trim()||'Dano / efeito',notes:''}:null,favorite:false};
 c.powerPicks.push(pick);
 ['customPowerName','customPowerSet','customPowerNarrative','customPowerAppearance','customPowerMechanics','customPowerRank','customPowerCost','customPowerAction','customPowerDuration','customPowerRange','customPowerTrigger','customPowerDice','customPowerRollLabel','customPowerNotes'].forEach(id=>{const el=$('#'+id);if(el)el.value='';});
 save();renderAll();alert('Poder personalizado adicionado à ficha. O registro do catálogo oficial não foi alterado.');
}
function clearCustomPowerForm(){
 ['customPowerName','customPowerSet','customPowerNarrative','customPowerAppearance','customPowerMechanics','customPowerRank','customPowerCost','customPowerAction','customPowerDuration','customPowerRange','customPowerTrigger','customPowerDice','customPowerRollLabel','customPowerNotes'].forEach(id=>{const el=$('#'+id);if(el)el.value='';});
}
function renderPlay(){
 const c=active(),d=derived(c);
 if(c.healthCurrent===null)c.healthCurrent=d.healthMax;if(c.focusCurrent===null)c.focusCurrent=d.focusMax;if(c.karmaCurrent===null)c.karmaCurrent=c.alignment==='Heroic'?d.rank:0;
 $('#healthCurrent').value=c.healthCurrent;$('#focusCurrent').value=c.focusCurrent;$('#karmaCurrent').value=c.karmaCurrent;$('#damageReduction').value=c.damageReduction||0;
 $('#healthNowText').textContent=`${c.healthCurrent} / ${d.healthMax}`;$('#focusNowText').textContent=`${c.focusCurrent} / ${d.focusMax}`;$('#karmaNowText').textContent=`${c.karmaCurrent} / ${c.alignment==='Heroic'?d.rank:0}`;
 $('#damageReductionText').textContent=d.effectiveHealthDR;$('#focusReductionText').textContent=d.effectiveFocusDR;
 const healing=$('#healingFactorControl');if(healing){healing.hidden=!d.powerEffects.flags.healingFactor;$('#healingFactorCombatantName').value=c.healingFactorCombatantName||c.codename||c.realName||'';$('#healingFactorHint').textContent=d.powerEffects.flags.healingFactor?(c.combatants.length?'A ficha recupera Saúde automaticamente ao encerrar o turno do combatente associado.':'Healing Factor ativo: fora de combate, use o botão para aplicar a regeneração de um turno (Resiliência).'):'Healing Factor não selecionado.';$('#applyHealingFactor').textContent=c.combatants.length?'Regeneração automática no turno':'Aplicar regeneração (+Resiliência)';$('#applyHealingFactor').disabled=!!c.combatants.length;}
 $('#activeConditions').innerHTML=c.conditions.length?c.conditions.map((x,i)=>`<div class="listitem"><div><strong>${esc(x.name)}</strong><span class="sub">${esc(x.duration||'Duração não informada')} · ${esc(x.source||'Aplicação manual')}</span></div><button class="btn small danger" data-remove-condition="${i}">Remover</button></div>`).join(''):'<div class="empty">Nenhuma condição ativa.</div>';
 $('#conditionSelect').value=DATA.conditions[0]?.name||'';$('#concentrationCount').textContent=`${c.concentrations.length} / ${d.rank}`;
 $('#concentrationPower').innerHTML='<option value="">Selecione poder</option>'+c.powerPicks.filter(p=>{const dat=p.customData||findPower(p.name);return (dat?.duration||'').toLowerCase().includes('concentra');}).map(p=>`<option value="${esc(p.name)}">${esc(powerDisplayName(p.name))}</option>`).join('');
 $('#concentrationList').innerHTML=c.concentrations.length?c.concentrations.map((p,i)=>`<div class="listitem"><strong>${esc(p)}</strong><button class="btn small danger" data-remove-concentration="${i}">Encerrar</button></div>`).join(''):'<div class="empty">Nenhuma concentração ativa.</div>';
 c.combatants.forEach(x=>{if(!x.status)x.status='active';if(!x.player)x.player='';});
 const names={active:'Ativo',incapacitated:'Incapacitado',defeated:'Derrotado',out:'Fora de combate'};
 $('#initiativeTable').innerHTML=c.combatants.length?c.combatants.map((x,i)=>`<div class="listitem ${num(c.round)>0&&i===c.turnIndex?'initiative-active':''}"><div><strong>${i+1}. ${esc(x.name)} ${num(c.round)>0&&i===c.turnIndex?'<span class="turn-now">VEZ DE AGIR</span>':''}</strong><span class="sub">${esc(x.player||'Jogador não informado')} · Iniciativa ${num(x.initiative)} · ${esc(names[x.status]||'Ativo')} · ${x.surprised?'Surpreso · ':''}${x.standard?'Ação padrão usada · ':''}${x.move?'Movimento usado · ':''}${x.reaction?'Reação usada':''}</span></div><div class="actions"><button class="btn small" data-move-combatant="${i}" data-direction="-1" aria-label="Mover para cima">↑</button><button class="btn small" data-move-combatant="${i}" data-direction="1" aria-label="Mover para baixo">↓</button><button class="btn small" data-turn="${i}">Selecionar turno</button><select data-combatant-status="${i}" aria-label="Status de ${esc(x.name)}">${Object.entries(names).map(([k,v])=>`<option value="${k}" ${x.status===k?'selected':''}>${v}</option>`).join('')}</select><button class="btn small" data-mark-action="${i}" data-action="standard">Padrão</button><button class="btn small" data-mark-action="${i}" data-action="move">Mov.</button><button class="btn small" data-mark-action="${i}" data-action="reaction">Reação</button><button class="btn small danger" data-remove-combatant="${i}">×</button></div></div>`).join(''):'<div class="empty">Adicione os combatentes para montar a ordem de iniciativa.</div>';
 const current=num(c.round)>0?c.combatants[c.turnIndex]:null,spot=$('#initiativeSpotlight');
 if(spot)spot.innerHTML=current?`<span class="eyebrow">Personagem ativo · Rodada ${num(c.round)||1}</span><h2 style="margin:5px 0">${esc(current.name)}</h2><div class="muted tiny">${esc(current.player||'Jogador não informado')} · Iniciativa ${num(current.initiative)} · ${esc(names[current.status]||'Ativo')}</div><span class="turn-now">VEZ DE AGIR</span>`:'Nenhum turno iniciado. Adicione combatentes e pressione PRÓXIMO para iniciar.';
 $('#roundLabel').textContent=`Rodada ${c.round||0} · ${current?.name?'Turno atual: '+current.name:'Nenhum turno iniciado.'}`;
 $('#resourceConditions').innerHTML=(c.healthCurrent<=0?'<span class="pill bad">Saúde ≤ 0: Unconscious</span>':'')+(c.focusCurrent<=0?'<span class="pill warn">Foco ≤ 0: Demoralized</span>':'')+(c.focusCurrent<=-d.focusMax?'<span class="pill bad">Foco ≤ −máximo: Shattered</span>':'');
}
function addCombatantFromForm(){
 const c=active(),name=$('#combatantName').value.trim();if(!name)return alert('Informe o combatente.');
 const currentId=c.combatants[c.turnIndex]?.id;
 c.combatants.push({id:uid(),name,player:$('#combatantPlayer').value.trim(),initiative:num($('#combatantInit').value),status:$('#combatantStatus').value||'active',surprised:$('#combatantSurprised').checked,standard:false,move:false,reaction:false});
 c.combatants.sort((a,b)=>num(b.initiative)-num(a.initiative));const preserved=currentId?c.combatants.findIndex(x=>x.id===currentId):-1;c.turnIndex=preserved>=0?preserved:0;
 ['combatantName','combatantPlayer','combatantInit'].forEach(id=>$('#'+id).value='');$('#combatantSurprised').checked=false;
 save();renderPlay();
}
function startCombatRound(){
 const c=active();if(!c.combatants.length)return alert('Adicione pelo menos um combatente.');
 c.round=Math.max(0,num(c.round))+1;const first=c.combatants.findIndex(x=>(x.status||'active')==='active');c.turnIndex=first>=0?first:0;
 c.combatants.forEach(x=>{x.standard=false;x.move=false;x.reaction=false;});
 save();renderPlay();
}
function endCombatantTurnEffects(c,current){
 if(!current)return;
 for(const con of c.conditions){if(['Ablaze','Bleeding'].includes(con.name))c.healthCurrent=Math.max(-derived(c).healthMax*2,num(c.healthCurrent)-5);}
 const d=derived(c),linked=String(c.healingFactorCombatantName||c.codename||c.realName||'').trim().toLowerCase();
 if(d.powerEffects.flags.healingFactor&&linked&&String(current.name||'').trim().toLowerCase()===linked){
  const before=num(c.healthCurrent);c.healthCurrent=Math.min(d.healthMax,before+Math.max(0,d.a.Resilience));
  c.historyLog.unshift({date:new Date().toLocaleString('pt-BR'),text:`Healing Factor automático no fim do turno: +${c.healthCurrent-before} Saúde.`});c.healingFactorLastTurn=++c.turnCounter;
 }
}
function advanceCombatTurn(){
 const c=active();if(!c.combatants.length)return;
 if(!c.round){c.round=1;const first=c.combatants.findIndex(x=>(x.status||'active')==='active');c.turnIndex=first>=0?first:0;save();renderPlay();return;}
 const current=c.combatants[c.turnIndex];endCombatantTurnEffects(c,current);
 const n=c.combatants.length;let next=-1;
 for(let step=1;step<=n;step++){const i=(num(c.turnIndex)+step)%n;if((c.combatants[i].status||'active')==='active'){next=i;break;}}
 if(next<0){alert('Não há combatentes ativos. Altere o status de alguém para continuar.');save();renderPlay();return;}
 if(next<=num(c.turnIndex))c.round=num(c.round)+1;
 c.turnIndex=next;
 const actor=c.combatants[next];actor.standard=false;actor.move=false;actor.reaction=false;
 if(c.healthCurrent<=0&&!c.conditions.some(x=>x.name==='Unconscious'))c.conditions.push({name:'Unconscious',duration:'Até Saúde > 0',source:'Automático por Saúde'});
 if(c.focusCurrent<=0&&!c.conditions.some(x=>x.name==='Demoralized'))c.conditions.push({name:'Demoralized',duration:'Até Foco > 0',source:'Automático por Foco'});
 c.historyLog.unshift({date:new Date().toLocaleString('pt-BR'),text:`Turno avançou para ${actor.name}, rodada ${c.round}.`});
 save();renderPlay();
}
function previousCombatTurn(){
 const c=active();if(!c.combatants.length||!c.round)return;
 const n=c.combatants.length;let prev=-1;
 for(let step=1;step<=n;step++){const i=(num(c.turnIndex)-step+n*2)%n;if((c.combatants[i].status||'active')==='active'){prev=i;break;}}
 if(prev<0)return;
 if(prev>num(c.turnIndex))c.round=Math.max(1,num(c.round)-1);
 c.turnIndex=prev;save();renderPlay();
}
function removeCombatantAt(index){const c=active(),currentId=c.combatants[c.turnIndex]?.id;c.combatants.splice(index,1);const next=currentId?c.combatants.findIndex(x=>x.id===currentId):-1;c.turnIndex=next>=0?next:Math.min(c.turnIndex,Math.max(0,c.combatants.length-1));if(!c.combatants.length){c.round=0;c.turnIndex=0;}save();renderPlay();}
function moveCombatant(index,direction){const c=active(),to=index+direction;if(to<0||to>=c.combatants.length)return;const activeId=c.combatants[c.turnIndex]?.id;[c.combatants[index],c.combatants[to]]=[c.combatants[to],c.combatants[index]];const next=activeId?c.combatants.findIndex(x=>x.id===activeId):-1;if(next>=0)c.turnIndex=next;save();renderPlay();}
function clearCombatSession(){
 const c=active();if(!confirm('Limpar somente a sessão de combate atual? Personagens, fichas, recursos e histórico permanente serão preservados.'))return;
 c.combatants=[];c.round=0;c.turnIndex=0;save();renderPlay();
}
function resetCostumeForm(){
 ['costumeName','costumeImage','costumeMaterial','costumeMaker','costumeResistances','costumeLimitations','costumeTech','costumeDescription','costumeColor','costumeOrigin','costumeMelee','costumeAgility','costumeResilience','costumeVigilance','costumeEgo','costumeLogic','costumeHealth','costumeFocus','costumeDR','costumeSpeed','costumeInitiative','costumeFocusDR'].forEach(id=>{const el=$('#'+id);if(el)el.value=(id.startsWith('costume')&&['costumeMelee','costumeAgility','costumeResilience','costumeVigilance','costumeEgo','costumeLogic','costumeHealth','costumeFocus','costumeDR','costumeSpeed'].includes(id))?0:'';});
 $('#costumeBonusEnabled').checked=false;$('#costumeApproved').checked=false;if($('#costumeCategory'))$('#costumeCategory').value='custom';if($('#costumeStatus'))$('#costumeStatus').value='available';if($('#costumePreset'))$('#costumePreset').value='';editingCostumeId=null;
}
let editingCostumeId=null;
function saveCostumeFromForm(){
 const name=$('#costumeName').value.trim();if(!name)return alert('Informe o nome do traje.');
 const attr={Melee:num($('#costumeMelee').value),Agility:num($('#costumeAgility').value),Resilience:num($('#costumeResilience').value),Vigilance:num($('#costumeVigilance').value),Ego:num($('#costumeEgo').value),Logic:num($('#costumeLogic').value)};
 const costumeCategory=$('#costumeCategory')?.value||'custom';const costumePreset=$('#costumePreset')?.value||'';const defaultCostumeImage=`/assets/presets/costume-${costumeCategory==='everyday'?'casual':costumeCategory}.svg`;const data={id:editingCostumeId||uid(),name,image:$('#costumeImage').value.trim()||defaultCostumeImage,material:$('#costumeMaterial').value.trim(),maker:$('#costumeMaker').value.trim(),resistances:$('#costumeResistances').value.trim(),limitations:$('#costumeLimitations').value.trim(),tech:$('#costumeTech').value.trim(),description:$('#costumeDescription').value,category:costumeCategory,status:$('#costumeStatus')?.value||'available',color:$('#costumeColor')?.value||'',origin:$('#costumeOrigin')?.value||'',presetKey:costumePreset||(costumeCategory==='everyday'?'casual':costumeCategory),effectsClassification:'manual-narrator-validation',bonusEnabled:$('#costumeBonusEnabled').checked,approved:$('#costumeApproved').checked,attributeBonuses:attr,healthMax:num($('#costumeHealth').value),focusMax:num($('#costumeFocus').value),damageReduction:num($('#costumeDR').value),speed:num($('#costumeSpeed').value),initiative:num($('#costumeInitiative').value),focusReduction:num($('#costumeFocusDR').value),equipped:false};
 const c=active(),old=(c.costumes||[]).find(x=>x.id===editingCostumeId);
 data.equipped=data.status==='equipped';
 if(data.equipped)c.costumes.forEach(x=>{x.equipped=false;if(x.status==='equipped')x.status='available';});
 if(data.equipped)data.status='equipped';
 if(editingCostumeId){c.costumes=c.costumes.map(x=>x.id===editingCostumeId?{...old,...data}:x);}else c.costumes.push(data);
 resetCostumeForm();save();renderIdentity();renderDerived();renderPlay();renderCampaign();
}
function editCostume(id){
 const x=active().costumes.find(s=>s.id===id);if(!x)return;editingCostumeId=id;
 const values={costumeName:x.name,costumeImage:x.image,costumeMaterial:x.material,costumeMaker:x.maker,costumeResistances:x.resistances,costumeLimitations:x.limitations,costumeTech:x.tech,costumeDescription:x.description,costumeCategory:x.category||'custom',costumeStatus:x.status||'available',costumeColor:x.color||'',costumeOrigin:x.origin||'',costumePreset:x.presetKey||'',costumeMelee:x.attributeBonuses?.Melee,costumeAgility:x.attributeBonuses?.Agility,costumeResilience:x.attributeBonuses?.Resilience,costumeVigilance:x.attributeBonuses?.Vigilance,costumeEgo:x.attributeBonuses?.Ego,costumeLogic:x.attributeBonuses?.Logic,costumeHealth:x.healthMax,costumeFocus:x.focusMax,costumeDR:x.damageReduction,costumeSpeed:x.speed,costumeInitiative:x.initiative,costumeFocusDR:x.focusReduction};
 Object.entries(values).forEach(([id,v])=>{const el=$('#'+id);if(el)el.value=v??'';});
 $('#costumeBonusEnabled').checked=!!x.bonusEnabled;$('#costumeApproved').checked=!!x.approved;
 $('#addCostume').textContent='Salvar alterações';$('#costumeName').focus();
}
async function compressImageFile(file){
 if(!file||!file.type.startsWith('image/'))throw new Error('Selecione um arquivo de imagem.');
 if(file.size>8*1024*1024)throw new Error('A imagem original deve ter até 8 MB.');
 const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(new Error('Não foi possível ler a imagem.'));r.readAsDataURL(file);});
 const img=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Formato de imagem não reconhecido.'));im.src=data;});
 const scale=Math.min(1,1000/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
 const result=canvas.toDataURL('image/jpeg',0.68);
 if(result.length>160000)throw new Error('A imagem comprimida ultrapassou o limite de armazenamento por imagem. Reduza a imagem original e tente novamente.');
 return result;
}
function addGalleryEntry(src,kind,caption,costumeId=''){
 const safe=safeImageSrc(src);if(!safe)return alert('Informe uma URL http(s) válida ou selecione um arquivo de imagem.');
 const c=active();if(c.gallery.length>=15)return alert('Limite de 15 imagens por personagem para proteger o armazenamento local.');
 c.gallery.push({id:uid(),src:safe,kind:kind||'Outro',caption:caption||'',costumeId:costumeId||''});save();renderIdentity();
}
function bindEnhancementEvents(){
 $('#createCustomPower')?.addEventListener('click',createCustomPower);
 $('#clearCustomPower')?.addEventListener('click',clearCustomPowerForm);
 $('#savePowerRoll')?.addEventListener('click',()=>savePowerRollConfig(num($('#savePowerRoll').dataset.powerIndex),false));
 $('#rollPowerNow')?.addEventListener('click',()=>savePowerRollConfig(num($('#rollPowerNow').dataset.powerIndex),true));
 $('#usePowerModal')?.addEventListener('click',()=>usePowerAt(num($('#usePowerModal').dataset.powerIndex)));
 $('#modalBody')?.addEventListener('click',e=>{
  const saveBtn=e.target.closest('#savePowerRoll');if(saveBtn)savePowerRollConfig(num(saveBtn.dataset.powerIndex),false);
  const rollBtn=e.target.closest('#rollPowerNow');if(rollBtn)savePowerRollConfig(num(rollBtn.dataset.powerIndex),true);
  const useBtn=e.target.closest('#usePowerModal');if(useBtn)usePowerAt(num(useBtn.dataset.powerIndex));
 });
 
 $('#addCostume')?.addEventListener('click',saveCostumeFromForm);
 $('#costumeImageFile')?.addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{$('#costumeImage').value=await compressImageFile(file);alert('Imagem do traje carregada e comprimida. Salve o traje para armazená-la.');}catch(err){alert(err.message||'Não foi possível carregar a imagem.');}e.target.value='';});
 $('#resetCostumeForm')?.addEventListener('click',()=>{resetCostumeForm();$('#addCostume').textContent='＋ Salvar traje';});
 $('#customTagManagerSearch')?.addEventListener('input',renderCustomTagManager);
 $('#customTagManagerList')?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.favCustomTag)toggleFavoriteCustomTag(b.dataset.favCustomTag);else if(b.dataset.editCustomTag)editCustomTag(b.dataset.editCustomTag);else if(b.dataset.duplicateCustomTag)duplicateCustomTag(b.dataset.duplicateCustomTag);else if(b.dataset.deleteCustomTag)deleteCustomTag(b.dataset.deleteCustomTag);});
 $('#costumeList')?.addEventListener('click',e=>{
  const equip=e.target.closest('[data-equip-suit]');if(equip){const c=active(),s=c.costumes.find(x=>x.id===equip.dataset.equipSuit);if(!s)return;const next=!s.equipped;c.costumes.forEach(x=>x.equipped=false);if(next)s.equipped=true;save();renderIdentity();renderDerived();renderPlay();return;}
  const edit=e.target.closest('[data-edit-suit]');if(edit){editCostume(edit.dataset.editSuit);return;}
  const del=e.target.closest('[data-remove-suit]');if(del){const c=active();if(!confirm('Excluir este traje?'))return;c.costumes=c.costumes.filter(x=>x.id!==del.dataset.removeSuit);save();renderIdentity();renderDerived();renderPlay();}
 });
 $('#characterGallery')?.addEventListener('click',e=>{
  const b=e.target.closest('[data-remove-gallery]');if(!b)return;const c=active();c.gallery=c.gallery.filter(x=>x.id!==b.dataset.removeGallery);save();renderIdentity();
 });
 $('#addGalleryUrl')?.addEventListener('click',()=>{addGalleryEntry($('#galleryUrl').value,$('#galleryKind').value,$('#galleryCaption').value,$('#galleryCostume').value);$('#galleryUrl').value='';});
 $('#galleryFile')?.addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{const data=await compressImageFile(file);addGalleryEntry(data,$('#galleryKind').value,$('#galleryCaption').value||file.name,$('#galleryCostume').value);}
  catch(err){alert(err.message||'Não foi possível adicionar a imagem.');}
  e.target.value='';
 });
 $('#skillPassiveList')?.addEventListener('change',e=>{
  const el=e.target,id=el.dataset.skillOrigin;if(!id)return;const t=active().skillPassives.find(x=>x.id===id);if(t){t.origin=el.value;save();}
 });
 $('#skillPassiveList')?.addEventListener('input',e=>{
  const el=e.target,c=active(),maps={skillName:'name',skillEnglish:'nameEn',skillPassive:'passive',skillDescription:'description',skillEffect:'effect',skillConditions:'conditions',skillLimitations:'limitations',skillNotes:'notes'};
  for(const [data,key] of Object.entries(maps)){const id=el.dataset[data];if(id){const t=c.skillPassives.find(x=>x.id===id);if(t){t[key]=el.value;save();}break;}}
 });
 $('#selectedPowers')?.addEventListener('click',e=>{
  const b=e.target.closest('[data-toggle-favorite]');if(!b)return;const p=active().powerPicks[num(b.dataset.toggleFavorite)];if(p){p.favorite=!p.favorite;save();renderSelectedPowers();}
 });
 $('#initiativeTable')?.addEventListener('click',e=>{const b=e.target.closest('[data-move-combatant]');if(b)moveCombatant(num(b.dataset.moveCombatant),num(b.dataset.direction));});
 $('#initiativeTable')?.addEventListener('change',e=>{
  const sel=e.target.closest('[data-combatant-status]');if(!sel)return;const c=active(),actor=c.combatants[num(sel.dataset.combatantStatus)];if(actor){actor.status=sel.value;save();renderPlay();}
 });
 $('#characterSelect')?.addEventListener('change',()=>renderIdentity());
}

// Startup
catalogFill();bindEvents();bindEnhancementEvents();renderAll();renderStorageState(!storageAvailable?'error':restoredData?'ready':'new');setView('character');initializeRpgVault();

window.MARVEL_SAMPLE_CHARACTER={"version":6,"exportedAt":"2026-12-29T01:58:54.133416+00:00","character":{"id":"1c2a9b4ac64748e8","realName":"Anthony Edward Stark","codename":"Iron Man","identity":"Pública","universe":"Terra-616","alignment":"Heroic","rank":"5","rankCap":6,"size":"Average","age":"","countryOfOrigin":"Estados Unidos","languages":"Inglês","thanosDisappeared":false,"height":"1,85 m","weight":"102 kg","gender":"Masculino","team":"Vingadores","base":"Stark Tower, Nova York","originId":"high-tech-battle-suit","secondOriginId":"","occupationId":"engineer","originDescription":"High Tech: Battle Suit. Tony Stark não possui poderes inatos: suas capacidades sobre-humanas dependem de uma armadura tecnológica avançada. A origem concede Tech Reliance e, quando a armadura está em uso, a Tag Extreme Appearance. A armadura principal desta ficha é a Iron Man's Mysterium Armor, adaptada para o Rank 5.","occupationDescription":"Engineer (Engenheiro). Tony projeta, constrói e aperfeiçoa sistemas tecnológicos, armaduras, reatores de energia e inteligência artificial. O pacote da ocupação concede Lab Access, Gearhead e Inventor. Narrativamente, também é fundador e principal executivo das Stark Industries.","profession":"Inventor, engenheiro e CEO das Stark Industries","specialization":"Armaduras de combate, engenharia energética, inteligência artificial e sistemas de defesa","appearance":"Homem adulto de porte atlético, cabelo castanho-escuro e barba curta bem aparada. Costuma usar roupas caras e tecnológicas, com postura confiante. Como Iron Man, veste uma armadura vermelha e dourada de alta tecnologia, com reator luminoso no peito e emissores de energia nas mãos. A versão desta ficha é baseada na Mysterium Armor.","personality":"Brilhante, sarcástico, espirituoso, arrogante e provocador. Usa humor e confiança excessiva para controlar situações e esconder vulnerabilidades. É um inventor obsessivo, competitivo e estrategista, capaz de preparar soluções improváveis para ameaças muito superiores. Apesar do ego e da impulsividade, possui um senso profundo de responsabilidade e está disposto a se sacrificar para proteger outras pessoas. A interpretação combina a personalidade mais irreverente e emocional do MCU com a inteligência estratégica e a capacidade de preparação do Tony das HQs.","history":"Anthony Edward Stark nasceu em uma família ligada à indústria e à tecnologia. Herdou e transformou as Stark Industries, tornando-se um dos maiores inventores e empresários do mundo. Sua genialidade em engenharia permitiu criar armaduras capazes de enfrentar ameaças que normalmente estariam muito além de qualquer tecnologia humana.\n\nDepois de experiências que o confrontaram diretamente com as consequências de suas invenções, Tony passou a usar sua inteligência e seus recursos para proteger o mundo como Iron Man. Sua trajetória mistura feitos heroicos, decisões moralmente controversas, rivalidades intelectuais e uma tendência a acreditar que pode resolver sozinho problemas que exigiriam confiança nos outros.\n\nEsta versão combina o Tony Stark dos quadrinhos — especialmente sua capacidade de preparar contramedidas para adversários como Victor von Doom — com o humor, a personalidade pública e o desenvolvimento emocional do Tony do MCU. A armadura principal é a Mysterium Armor, projetada para resistir a ameaças mágicas, refletindo sua busca por soluções tecnológicas mesmo diante do sobrenatural.","motivation":"- Proteger a Terra de ameaças tecnológicas, místicas, alienígenas e cósmicas.\n- Corrigir os danos causados por suas próprias invenções e decisões.\n- Desenvolver tecnologia capaz de enfrentar inimigos que parecem impossíveis de derrotar.\n- Provar que preparação, inteligência e criatividade podem superar força bruta e poderes sobrenaturais.\n- Aprender a confiar em aliados e não carregar sozinho todas as responsabilidades.","relationships":"- Vingadores: equipe e aliados centrais.\n- Pepper Potts: parceira afetiva e figura importante em sua vida pessoal e profissional.\n- James Rhodes: amigo próximo e aliado de confiança.\n- Peter Parker: jovem herói que Tony orienta e protege, embora a relação possa variar conforme a continuidade.\n- Victor von Doom: rival intelectual e adversário recorrente; representa um dos desafios para os quais Tony desenvolve contramedidas.","notes":"CONCEITO: combinação do Tony Stark das HQs (estrategista, inventor, capaz de preparar tecnologia para enfrentar Doutor Destino) com o Tony Stark do MCU (sarcástico, carismático, impulsivo e emocionalmente marcado por suas escolhas).\n\nARMADURA PRINCIPAL: Iron Man's Mysterium Armor. O livro de referência a registra como uma armadura de Rank 5, com proteção especial contra magia. Seu perfil concede atributos Corpo a Corpo 3, Agilidade 4, Resiliência 6, Vigilância 4, Ego 5 e Lógica 5, além do Trait Fearless.\n\nAs armaduras de batalha concedem Tech Reliance e a restrição Worn; a Tag Extreme Appearance representa a presença visual da armadura. Mysterium, Salvation e Summonable são registrados na descrição do equipamento porque não aparecem como poderes selecionáveis comuns no catálogo da ficha. Os poderes selecionáveis cadastrados abaixo representam os recursos de combate presentes no perfil da armadura.\n\nA ficha representa Tony já equipado com a Mysterium Armor. A Hulkbuster e outras armaduras podem ser adicionadas posteriormente como formas ou itens separados, com aprovação do Narrador.","userNote1":"Versão híbrida: HQs + MCU. O foco é o Tony inventor e estrategista, mas com o humor, a arrogância e a humanidade da interpretação cinematográfica.","userNote2":"A Mysterium Armor é a armadura principal desta ficha. Não confundir com a Hulkbuster: esta versão é especializada em enfrentar ameaças mágicas, não em maximizar força física.","userNote3":"Rank 5. Origem: High Tech: Battle Suit. Ocupação: Engineer. Atributos conforme o perfil da Mysterium Armor no material de referência: Melee 3, Agility 4, Resilience 6, Vigilance 4, Ego 5, Logic 5.","teamRole":"Estrategista, inventor e combatente de suporte tecnológico","teamNotes":"Fornece análise tática, armamento especializado, sistemas de comunicação e contramedidas tecnológicas.","affiliations":"Vingadores; Stark Industries","hqName":"Stark Tower","hqLocation":"Manhattan, Nova York, Estados Unidos","hqCapacity":"","hqTeam":"Vingadores","hqDetails":"Torre tecnológica e sede empresarial; pode funcionar como laboratório, centro de comando e base dos Vingadores conforme a continuidade da campanha.","npcs":"A.U.R.A.; F.R.I.D.A.Y.; Pepper Potts; James Rhodes","sessionNotes":"","gmApproval":"Não","ruleExceptions":"A Mysterium Armor é tratada como a armadura de batalha principal e sua descrição segue o perfil de equipamento do material de referência. Ajustes de poderes, restrições e estatísticas adicionais devem ser aprovados pelo Narrador.","attributes":{"Melee":3,"Agility":4,"Resilience":6,"Vigilance":4,"Ego":5,"Logic":5},"attributePermanent":{},"attributeTemporary":{},"powerPicks":[{"id":"accuracy-1","name":"Accuracy 1","catalogName":"Accuracy 1","levelValue":null,"levelRange":null,"sets":["Basic Powers"],"basic":true,"starred":true,"minRank":null,"prerequisites":[],"setChoice":"Basic Powers","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-burst","name":"Elemental Burst","catalogName":"Elemental Burst","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":null,"prerequisites":[],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-blast","name":"Elemental Blast","catalogName":"Elemental Blast","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":2,"prerequisites":["Elemental Burst"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-barrier","name":"Elemental Barrier","catalogName":"Elemental Barrier","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":2,"prerequisites":["Elemental Blast"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-barrage","name":"Elemental Barrage","catalogName":"Elemental Barrage","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":4,"prerequisites":["Elemental Blast"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-push","name":"Elemental Push","catalogName":"Elemental Push","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":3,"prerequisites":["Elemental Burst"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"elemental-ricochet","name":"Elemental Ricochet","catalogName":"Elemental Ricochet","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":3,"prerequisites":["Elemental Burst"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"environmental-protection","name":"Environmental Protection","catalogName":"Environmental Protection","levelValue":null,"levelRange":null,"sets":["Basic Powers"],"basic":true,"starred":false,"minRank":null,"prerequisites":[],"setChoice":"Basic Powers","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"flight-2","name":"Flight 2","catalogName":"Flight 2","levelValue":null,"levelRange":null,"sets":["Basic Powers"],"basic":true,"starred":false,"minRank":null,"prerequisites":[],"setChoice":"Basic Powers","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"mighty-2","name":"Mighty 2","catalogName":"Mighty 2","levelValue":null,"levelRange":null,"sets":["Basic Powers"],"basic":true,"starred":true,"minRank":null,"prerequisites":[],"setChoice":"Basic Powers","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"sturdy-3","name":"Sturdy 3","catalogName":"Sturdy 3","levelValue":null,"levelRange":null,"sets":["Basic Powers"],"basic":true,"starred":true,"minRank":null,"prerequisites":[],"setChoice":"Basic Powers","originPower":false,"surprisingOverride":false,"narrativeOnly":false},{"id":"supernova","name":"Supernova","catalogName":"Supernova","levelValue":null,"levelRange":null,"sets":["Elemental Control"],"basic":false,"starred":false,"minRank":4,"prerequisites":["Elemental Blast"],"setChoice":"Elemental Control","originPower":false,"surprisingOverride":false,"narrativeOnly":false}],"healingFactorCombatantName":"","turnCounter":0,"healingFactorLastTurn":0,"traitsChosen":["Combat Expert","Combat Reflexes","Famous","Iron Will","Presence"],"tagsManual":["Heroic","Public Identity","Rich"],"customTraits":[],"customTags":[],"customOrigins":[],"customOccupations":[],"powerToAttributes":0,"powerToTraits":0,"originRankActive":true,"alternateFormActive":false,"secondOriginApproved":false,"secondOriginRankActive":true,"healthCurrent":180,"focusCurrent":120,"karmaCurrent":5,"damageReduction":0,"conditions":[],"concentrations":[],"forms":[],"inventory":[{"name":"Iron Man's Mysterium Armor","type":"Armadura / traje","quantity":1,"weight":90,"equipped":true,"details":"Armadura de batalha de alta tecnologia construída por Tony Stark e projetada para protegê-lo de ameaças mágicas. Perfil de Rank 5; Valor de Poder 17 no material de referência. Poderes do perfil: Accuracy 1; Elemental Barrage (Energy); Elemental Barrier (Energy); Elemental Blast (Energy); Elemental Burst (Energy); Elemental Push (Energy); Elemental Ricochet (Energy); Environmental Protection; Flight 2; Mighty 2; Mysterium; Salvation; Sturdy 3; Summonable; Supernova. Restrições: Flashy e Worn. Concede o Trait Fearless quando vestida. Peso de 90 kg é estimativa de organização da mesa, não valor oficial."},{"name":"Reator Arc","type":"Equipamento","quantity":1,"weight":0.5,"equipped":true,"details":"Fonte de energia compacta integrada à armadura; mantém os sistemas vitais e os emissores energéticos."},{"name":"Assistente de IA embarcada","type":"Equipamento","quantity":1,"weight":0,"equipped":true,"details":"Sistema de inteligência artificial para análise tática, diagnóstico, navegação, comunicação e controle da armadura. A identidade da IA pode ser A.U.R.A. ou F.R.I.D.A.Y., conforme a continuidade adotada."},{"name":"Interface holográfica e comunicador","type":"Equipamento","quantity":1,"weight":0.2,"equipped":true,"details":"Interface de projeção, comunicação criptografada, telemetria e acesso remoto aos sistemas Stark."}],"historyLog":[],"combatants":[],"round":0,"turnIndex":0,"manualModifiers":[],"tagPassives":{},"skillPassives":[],"surprisingPowerUsed":false,"secondaryMutationApplied":false}};

/* ===== MARVEL LAB: CRUD seguro de poderes, traços, passivas e Tags ===== */
let LAB_MODE='powers',LAB_SELECTED=null;
const labArrays={powers:'customPowers',traits:'customTraitRecords',tags:'customTagLibrary'};
const labLabels={powers:'Poderes do personagem',traits:'Traços e passivas',tags:'Tags do personagem'};
const labFields={
 powers:[['name','Nome em português','text'],['nameEn','Nome original / alternativo','text'],['set','Conjunto de poderes','text'],['type','Tipo(s) de poder','text'],['origin','Classificação','select'],['description','Descrição narrativa','textarea'],['mechanics','Descrição mecânica','textarea'],['prerequisites','Pré-requisitos','text'],['rank','Patamar mínimo','number'],['focusCost','Custo de Foco','number'],['action','Tipo de ação','text'],['trigger','Gatilho','text'],['duration','Duração','text'],['range','Alcance','text'],['area','Área de efeito','text'],['damage','Dano / efeito mecânico','text'],['conditions','Condições aplicadas','text'],['limitations','Limitações','textarea'],['rollExpression','Expressão de dados (ex.: 3d6+2)','text'],['rollMeaning','O que a rolagem representa','text'],['notes','Observações do jogador / Narrador','textarea']],
 traits:[['name','Nome em português','text'],['nameEn','Nome original em inglês','text'],['origin','Classificação','select'],['description','Descrição / resumo mecânico','textarea'],['effect','Efeito mecânico','textarea'],['passive','Minha interpretação da passiva','textarea'],['conditions','Condições de ativação','textarea'],['limitations','Limitações','textarea'],['notes','Observações','textarea']],
 tags:[['name','Nome em português','text'],['nameEn','Nome original em inglês','text'],['category','Categoria','text'],['origin','Classificação','select'],['description','Descrição','textarea'],['notes','Observações','textarea']]
};
function labList(){return active()[labArrays[LAB_MODE]]||(active()[labArrays[LAB_MODE]]=[]);}
function labEscape(v){return esc(v??'');}
function labNew(mode=LAB_MODE,seed=null){
 LAB_MODE=mode;const obj={...(seed||{}),id:'lab-'+uid(),origin:seed?.origin||'Personalizado',createdAt:new Date().toISOString()};
 labList().unshift(obj);LAB_SELECTED=obj.id;save();renderLab();
}
function labSelect(id){LAB_SELECTED=id;renderLab();}
function labFieldHtml(f,o){
 const [key,label,type]=f, val=o[key]??'';
 if(type==='textarea')return `<div class="field wide"><label>${label}</label><textarea data-lab-field="${key}">${labEscape(val)}</textarea></div>`;
 if(type==='select')return `<div class="field"><label>${label}</label><select data-lab-field="${key}"><option ${val==='Oficial'?'selected':''}>Oficial</option><option ${val==='Personalizado'?'selected':''}>Personalizado</option><option ${val==='Adaptado'?'selected':''}>Adaptado</option></select></div>`;
 const min=key==='rank'||key==='focusCost'?' min="0"':'';
 return `<div class="field"><label>${label}</label><input data-lab-field="${key}" type="${type}"${min} value="${labEscape(val)}" placeholder="${label}"></div>`;
}
function renderLab(){
 const c=active(),arr=labList(),q=($('#labSearch')?.value||'').toLowerCase();
 $('#labListTitle').textContent=labLabels[LAB_MODE];$('#labCount').textContent=arr.length;
 const shown=arr.filter(x=>JSON.stringify(x).toLowerCase().includes(q));
 $('#labList').innerHTML=shown.length?shown.map(x=>`<div class="lab-item ${x.id===LAB_SELECTED?'active':''}" data-lab-select="${labEscape(x.id)}"><div class="row between"><h4>${labEscape(x.name||'Sem nome')}</h4><span class="lab-badge">${labEscape(x.origin||'Personalizado')}</span></div><p>${labEscape(x.description||x.effect||x.mechanics||x.category||'Sem descrição')}</p><div class="lab-badges">${LAB_MODE==='powers'?`<span class="lab-badge">${labEscape(x.set||'Sem conjunto')}</span><span class="lab-badge">${labEscape(x.type||'Sem tipo')}</span>${x.rollExpression?`<span class="lab-badge">${labEscape(x.rollExpression)}</span>`:''}`:LAB_MODE==='traits'?`<span class="lab-badge">Traço / passiva</span>`:`<span class="lab-badge">${labEscape(x.category||'Tag')}</span>`}</div><div class="row wrap"><button class="btn small" data-lab-edit="${labEscape(x.id)}" type="button">Editar</button><button class="btn small" data-lab-duplicate="${labEscape(x.id)}" type="button">Duplicar</button><button class="btn small danger" data-lab-delete="${labEscape(x.id)}" type="button">Excluir</button></div></div>`).join(''):'<div class="lab-empty">Nenhum registro nesta categoria. Use o botão “Novo” para criar.</div>';
 let o=arr.find(x=>x.id===LAB_SELECTED);if(!o)o=arr[0]||null;if(o)LAB_SELECTED=o.id;
 $('#labEditorTitle').textContent=o?(o.name||'Editar registro'):'Novo '+(LAB_MODE==='powers'?'poder':LAB_MODE==='traits'?'traço':'Tag');
 $('#labOrigin').textContent=o?.origin||'Personalizado';
 $('#labEditor').innerHTML=o?`<form id="labForm" class="lab-form">${labFields[LAB_MODE].map(f=>labFieldHtml(f,o)).join('')}<div class="wide row wrap"><button class="btn primary" type="submit">Salvar alterações</button>${LAB_MODE==='powers'&&o.rollExpression?'<button class="btn" type="button" id="labRollPower">Rolar Dano/Efeito</button>':''}<button class="btn" type="button" id="labNewSame">Novo registro</button></div><div class="wide lab-help">Identificação: ${labEscape(o.origin||'Personalizado')}. Alterações ficam isoladas no registro deste personagem.</div><div class="wide" id="labRollResult"></div></form>`:'<div class="lab-empty">Selecione um registro ou crie um novo para editar seus campos.</div>';
 const hist=(c.rollHistory||[]).filter(x=>x.source==='power-lab');
 $('#labHistory').innerHTML=hist.length?hist.slice(0,30).map(x=>`<div class="lab-item"><div class="row between"><strong>${labEscape(x.powerName||'Poder')}</strong><span class="lab-badge">${labEscape(x.expression||'')}</span></div><p>${labEscape((x.dice||[]).join(' · '))} ${num(x.modifier)>=0?'+':''}${num(x.modifier)} = <strong>${num(x.total)}</strong></p><p>${labEscape(x.rollMeaning||'Dano / efeito')} · ${labEscape(x.timestamp||'')}</p></div>`).join(''):'<div class="lab-empty">Nenhuma rolagem personalizada registrada.</div>';
}
function labRoll(expression){
 const m=String(expression||'').trim().match(/^(\d{1,2})\s*d\s*(4|6|8|10|12|20|100)(?:\s*([+-])\s*(\d{1,4}))?$/i);
 if(!m)throw new Error('Expressão inválida. Use, por exemplo, 2d6, 3d8+2 ou 1d12-1.');
 const count=Number(m[1]),sides=Number(m[2]),mod=Number(m[4]||0)*(m[3]==='-'?-1:1);
 if(count<1||count>30)throw new Error('A quantidade de dados deve ficar entre 1 e 30.');
 const dice=Array.from({length:count},()=>1+Math.floor(Math.random()*sides));
 return {dice,modifier:mod,total:dice.reduce((a,b)=>a+b,0)+mod,expression:`${count}d${sides}${mod>=0?'+':''}${mod}`};
}
function labImportSample(){
 const raw=window.MARVEL_SAMPLE_CHARACTER;
 if(!raw)return alert('Exemplo não encontrado neste arquivo.');
 const item=normalizeCharacter(raw.character||raw);if(db.characters.some(x=>x.id===item.id))item.id=uid();
 db.characters.push(item);db.activeId=item.id;save();renderAll();setView('lab');renderLab();
 alert('Personagem de exemplo importado como nova ficha. Nenhum personagem existente foi substituído.');
}
function bindLab(){
 $('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-view="lab"]');if(b)renderLab();});
 $('#labSampleTony').addEventListener('click',labImportSample);
 $('#labSearch').addEventListener('input',renderLab);
 $('#view-lab').addEventListener('click',e=>{
  const mode=e.target.closest('[data-lab-mode]');if(mode){LAB_MODE=mode.dataset.labMode;LAB_SELECTED=null;labNew(LAB_MODE);return;}
  const sel=e.target.closest('[data-lab-select]');if(sel){labSelect(sel.dataset.labSelect);return;}
  const edit=e.target.closest('[data-lab-edit]');if(edit){labSelect(edit.dataset.labEdit);return;}
  const dup=e.target.closest('[data-lab-duplicate]');if(dup){const src=labList().find(x=>x.id===dup.dataset.labDuplicate);if(src)labNew(LAB_MODE,{...JSON.parse(JSON.stringify(src)),id:undefined,name:(src.name||'Registro')+' — cópia',origin:'Adaptado'});return;}
  const del=e.target.closest('[data-lab-delete]');if(del){if(!confirm('Excluir somente este registro personalizado?'))return;const a=labList(),i=a.findIndex(x=>x.id===del.dataset.labDelete);if(i>=0)a.splice(i,1);LAB_SELECTED=null;save();renderLab();return;}
  if(e.target.id==='labNewSame'){labNew(LAB_MODE);return;}
  if(e.target.id==='labRollPower'){
   const o=labList().find(x=>x.id===LAB_SELECTED);if(!o)return;
   try{const r=labRoll(o.rollExpression);const c=active();c.rollHistory=c.rollHistory||[];c.rollHistory.unshift({id:uid(),source:'power-lab',type:'power-effect',powerName:o.name,expression:r.expression,dice:r.dice,modifier:r.modifier,total:r.total,rollMeaning:o.rollMeaning||'Dano / efeito',timestamp:new Date().toLocaleString('pt-BR')});save();$('#labRollResult').innerHTML=`<div class="lab-roll">Dados: ${r.dice.join(' · ')}<br>Modificador: ${r.modifier>=0?'+':''}${r.modifier}<br><strong>Total: ${r.total}</strong><div class="lab-help">${labEscape(o.name)} · ${labEscape(o.rollMeaning||'Dano / efeito')}</div></div>`;renderLab();}catch(err){alert(err.message);}
  }
 });
 $('#view-lab').addEventListener('submit',e=>{
  if(e.target.id!=='labForm')return;e.preventDefault();
  const o=labList().find(x=>x.id===LAB_SELECTED);if(!o)return;
  e.target.querySelectorAll('[data-lab-field]').forEach(el=>{o[el.dataset.labField]=el.type==='number'?(el.value===''?'':Number(el.value)):el.value.trim();});
  if(!o.name){alert('Informe pelo menos o nome do registro.');return;}
  o.updatedAt=new Date().toISOString();save();renderLab();alert('Registro salvo no personagem ativo.');
 });
 $('#labClearHistory').addEventListener('click',()=>{if(!confirm('Limpar o histórico de rolagens personalizadas deste personagem?'))return;active().rollHistory=(active().rollHistory||[]).filter(x=>x.source!=='power-lab');save();renderLab();});
}
const oldRenderAll=renderAll;
renderAll=function(){oldRenderAll();if($('#view-lab'))renderLab();};
bindLab();
/* Fim do MARVEL LAB */


/* Revisão estrutural compatível: preserva dados e funcionalidades existentes. */
(function(){
 const $q=(sel,root=document)=>root.querySelector(sel);
 const escHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // Separar o formulário completo de traje sem recriar campos nem alterar IDs.
 const costumeForm=$q('#costumeForm');
 if(costumeForm){
   const card=costumeForm.closest('.card');
   const view=document.createElement('section'); view.className='view'; view.id='view-costume';
   const wrap=document.createElement('div'); wrap.className='grid'; wrap.appendChild(card);
   view.appendChild(wrap);
   const identity=$q('#view-identity');
   if(identity) identity.parentNode.insertBefore(view,identity.nextSibling);
 }
 // Banco de dados é somente leitura e consulta os catálogos já carregados.
 const dbView=document.createElement('section'); dbView.className='view'; dbView.id='view-database';
 dbView.innerHTML=`<div class="card database-shell"><div class="eyebrow">Arquivo de referência · consulta</div><h2>Banco de Dados</h2><p class="muted">Repositório pesquisável dos catálogos carregados nesta ficha. A consulta não altera personagens nem registros de origem.</p><div class="db-controls"><input id="dbSearch" type="search" placeholder="Pesquisar nome, descrição, requisito ou conteúdo…"><select id="dbCategory"><option value="">Todas as categorias</option></select><select id="dbOrigin"><option value="">Todas as procedências</option><option>Livro básico</option><option>Expansão</option><option>Personalizado / mesa</option><option>Referência</option></select></div><div class="db-count muted tiny" id="dbCount" aria-live="polite"></div><div id="dbResults" class="db-results"></div></div>`;
 const footer=document.querySelector('.site-footer');
 (footer?.parentNode||document.querySelector('.app')).insertBefore(dbView,footer||null);
 const nav=$q('#tabs');
 if(nav){
   const b=nav.querySelector('[data-view="database"]');
   // nav item already exists in markup; keep Banco de Dados as final tab
   if(b) nav.appendChild(b);
   const c=nav.querySelector('[data-view="costume"]');
   if(c){const after=nav.querySelector('[data-view="identity"]');after?.after(c);}
 }
 const cats={
  origins:'Origens',occupations:'Ocupações',traits:'Traits',tags:'Tags',powers:'Poderes',
  conditions:'Condições',profiles:'Perfis',items:'Equipamentos e itens',
  narrativePowers:'Poderes narrativos',narrativeLimitations:'Limitações narrativas'
 };
 const all=[];
 function addRecords(key,label){
  const val=window.DATA?.[key] ?? (typeof DATA!=='undefined'?DATA[key]:undefined);
  if(!Array.isArray(val))return;
  val.forEach((r,i)=>{
   const o=typeof r==='string'?{name:r}:r;
   const name=o.name||o.pt||o.title||o.id||`${label} ${i+1}`;
   const origin=String(o.origin||o.source||o.book||o.expansion||'Livro básico');
   all.push({key,label,name,origin,detail:o,index:i});
  });
 }
 Object.entries(cats).forEach(([k,v])=>addRecords(k,v));
 // Fontes com nomes alternativos, sem duplicar registros.
 if(!all.some(x=>x.label==='Ocupações'))addRecords('jobs','Ocupações');
 if(!all.some(x=>x.label==='Perfis'))addRecords('characterProfiles','Perfis');
 const categorySelect=$q('#dbCategory');
 [...new Set(all.map(x=>x.label))].sort((a,b)=>a.localeCompare(b,'pt-BR')).forEach(c=>categorySelect.add(new Option(c,c)));
 function renderDb(){
  const q=($q('#dbSearch')?.value||'').trim().toLocaleLowerCase('pt-BR');
  const cat=categorySelect.value,src=$q('#dbOrigin').value;
  const found=all.filter(x=>{
   if(cat&&x.label!==cat)return false;
   if(src){const o=x.origin.toLocaleLowerCase('pt-BR');const match=src==='Livro básico'?/(livro básico|core|basic)/i.test(o):src==='Expansão'?/(apêndice|expans|spider|secret wars|x-men|avengers)/i.test(o):src==='Personalizado / mesa'?/(personaliz|mesa|custom|homebrew)/i.test(o):true;if(!match)return false;}
   const d=JSON.stringify(x.detail).toLocaleLowerCase('pt-BR');
   return !q||(x.name+' '+x.label+' '+x.origin+' '+d).toLocaleLowerCase('pt-BR').includes(q);
  });
  $q('#dbCount').textContent=`${found.length} registro(s) · ${all.length} no catálogo consultável`;
  $q('#dbResults').innerHTML=found.slice(0,500).map((x,i)=>`<details class="db-record"><summary><span><b>${escHTML(x.name)}</b><small>${escHTML(x.label)} · ${escHTML(x.origin)}</small></span><span class="db-open">Ver detalhes</span></summary><div class="db-detail">${Object.entries(x.detail||{}).filter(([k,v])=>!['id','name','pt'].includes(k)&&v!==''&&v!==null&&v!==undefined).map(([k,v])=>`<p><b>${escHTML(k)}:</b> ${escHTML(Array.isArray(v)?v.join(', '):(typeof v==='object'?JSON.stringify(v):v))}</p>`).join('')||'<p class="muted">Sem descrição adicional cadastrada neste índice.</p>'}</div></details>`).join('')||'<div class="empty">Nenhum registro encontrado.</div>';
 }
 $q('#dbSearch').addEventListener('input',renderDb);categorySelect.addEventListener('change',renderDb);$q('#dbOrigin').addEventListener('change',renderDb);renderDb();
 // Controles independentes de perda: atualizam current existente sem tocar nos máximos.
 function installLossControls(){
  const cHealth=$q('#healthCurrent')?.closest('.resource'),cFocus=$q('#focusCurrent')?.closest('.resource');
  if(!cHealth||!cFocus||$q('#healthLossControl'))return;
  function make(id,label,currentId){
   const box=document.createElement('div');box.className='loss-control';box.id=id;
   box.innerHTML=`<div class="loss-heading"><b>${label} perdida</b><span class="loss-value" id="${id}Value">0</span></div><div class="loss-actions"><button type="button" data-loss="${id}" data-step="-1" aria-label="Recuperar 1 ponto">−</button><input type="number" min="0" max="999999" step="1" value="0" aria-label="${label} perdida" id="${id}Input"><button type="button" data-loss="${id}" data-step="1" aria-label="Perder 1 ponto">+</button></div><small class="muted" id="${id}Remaining">Restante: —</small>`;
   return box;
  }
  cHealth.appendChild(make('healthLossControl','Vida','healthCurrent'));
  cFocus.appendChild(make('focusLossControl','Foco','focusCurrent'));
  function sync(){
   const c=active(),d=derived(c);
   [['health','healthCurrent',d.healthMax],['focus','focusCurrent',d.focusMax]].forEach(([kind,key,max])=>{
    const lost=Math.max(0,Math.min(max*2,Math.round(max-num(c[key]))));
    const inp=$q(`#${kind}LossControlInput`),val=$q(`#${kind}LossControlValue`),rem=$q(`#${kind}LossControlRemaining`);
    if(inp&&document.activeElement!==inp){inp.value=lost;inp.max=max*2;}
    if(val)val.textContent=lost;
    if(rem)rem.textContent=`Atual: ${max-lost} · Máximo: ${max}`;
   });
  }
  document.addEventListener('click',e=>{
   const b=e.target.closest('[data-loss]');if(!b)return;
   const kind=b.dataset.loss==='healthLossControl'?'health':'focus',key=kind==='health'?'healthCurrent':'focusCurrent',max=kind==='health'?derived(active()).healthMax:derived(active()).focusMax;
   const c=active(),lost=Math.max(0,Math.min(max*2,Math.round(max-num(c[key])))),next=Math.max(0,Math.min(max*2,lost+Number(b.dataset.step)));
   c[key]=max-next;save();renderPlay();sync();
  });
  ['health','focus'].forEach(kind=>{
   const input=$q(`#${kind}LossControlInput`);
   input.addEventListener('change',()=>{
    const c=active(),d=derived(c),max=kind==='health'?d.healthMax:d.focusMax;
    const lost=Math.max(0,Math.min(max*2,Math.round(Number(input.value)||0)));
    c[kind==='health'?'healthCurrent':'focusCurrent']=max-lost;save();renderPlay();sync();
   });
  });
  const old=window.renderPlay;
  // renderPlay lexical binding is wrapped by proxy through scheduled observer below.
  sync();
  return sync;
 }
 const syncLossControls=installLossControls();
 // Sincronização explícita após cada render, evitando MutationObserver recursivo.
 const originalRenderPlay=renderPlay;
 renderPlay=function(){originalRenderPlay();syncLossControls?.();};
})();


/* Revisão complementar: união do dossiê/biografia, imagem padrão e guias por página. */
(function(){
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 // Corrige a associação das páginas: o conteúdo de Trajes não pode ocupar a aba Dossiê.
 const costumeView=$('#view-identity'), dossierView=$('#view-biography');
 if(costumeView && dossierView){
   costumeView.id='view-costume';
   dossierView.id='view-identity';
   dossierView.classList.remove('active');
 }
 // Origem e ocupação são escolhidas uma única vez na Identificação; os espelhos técnicos permanecem ocultos para compatibilidade com os cálculos antigos.
 const creationView=$('#view-creation');
 if(creationView){
   const mirrorHost=document.createElement('div');mirrorHost.className='hide';mirrorHost.id='creationSelectionMirrors';creationView.appendChild(mirrorHost);
   [['creationOrigin','originSelect','Origem principal'],['creationOccupation','occupationSelect','Ocupação principal']].forEach(([id,source,label])=>{
     const select=$('#'+id),sourceSelect=$('#'+source);if(!select||!sourceSelect)return;
     const oldField=select.closest('.field');if(!oldField)return;
     const summary=document.createElement('div');summary.className='creation-selection-summary';summary.dataset.mirror=source;
     const refresh=()=>{const option=sourceSelect.selectedOptions[0];summary.innerHTML=`<span class="muted tiny">${label} · definida em Identificação do personagem</span><strong>${option&&option.value?option.textContent:'Ainda não selecionada'}</strong>`;};
     refresh();oldField.replaceWith(summary);mirrorHost.appendChild(select);
     sourceSelect.addEventListener('change',refresh);
   });
 }
 // A idade cronológica já existe na identificação principal. Evita duplicar o mesmo dado no dossiê.
 const duplicateChronAge=$('#view-identity [data-field="age"]');
 if(duplicateChronAge){const field=duplicateChronAge.closest('.field');if(field){const note=document.createElement('p');note.className='tiny muted';note.textContent='A idade cronológica é registrada uma única vez em Identificação do personagem.';field.replaceWith(note);}}
 // Levar as três anotações pessoais para a aba final de anotações, sem renomear seus campos.
 const notesView=$('#view-annotations');
 if(notesView){
   const personalFields=['userNote1','userNote2','userNote3'].map(k=>$('#view-identity [data-field="'+k+'"]')).filter(Boolean);
   if(personalFields.length){const section=document.createElement('div');section.className='card span-12 personal-notes-section';section.innerHTML='<h2>Anotações pessoais</h2><p class="tiny muted">Registros pessoais preservados e agrupados ao final da ficha.</p>';
     const grid=document.createElement('div');grid.className='formgrid';personalFields.forEach(el=>grid.appendChild(el.closest('.field')||el));section.appendChild(grid);notesView.appendChild(section);}
 }
 // Retrato vetorial original como padrão; imagens cadastradas continuam tendo prioridade.
 const defaultPortrait=`<svg class="default-portrait" viewBox="0 0 600 520" role="img" aria-label="Retrato ilustrativo padrão de personagem" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="pbg" x2="1" y2="1"><stop stop-color="#253b55"/><stop offset="1" stop-color="#101725"/></linearGradient><linearGradient id="cape" x2="1" y2="1"><stop stop-color="#b93449"/><stop offset="1" stop-color="#541f35"/></linearGradient><linearGradient id="armor" x2="0" y2="1"><stop stop-color="#e5bd70"/><stop offset="1" stop-color="#7c4b3c"/></linearGradient></defs><rect width="600" height="520" fill="url(#pbg)"/><circle cx="300" cy="205" r="170" fill="none" stroke="#e5bd70" stroke-opacity=".13" stroke-width="2"/><circle cx="300" cy="205" r="135" fill="none" stroke="#e5bd70" stroke-opacity=".1"/><path d="M130 520 Q150 350 240 315 L360 315 Q450 350 470 520Z" fill="url(#cape)" opacity=".95"/><path d="M220 320 L250 278 L350 278 L380 320 L420 520 L180 520Z" fill="#18283b" stroke="#7890a9" stroke-width="5"/><path d="M250 285 L300 330 L350 285 L365 355 L300 400 L235 355Z" fill="url(#armor)"/><path d="M260 150 Q300 95 340 150 L350 245 Q330 285 300 290 Q270 285 250 245Z" fill="#b8c4d0" stroke="#e5bd70" stroke-width="5"/><path d="M248 178 Q300 125 352 178 L342 205 Q300 185 258 205Z" fill="#172536"/><path d="M266 220 Q300 235 334 220" fill="none" stroke="#53677e" stroke-width="5" stroke-linecap="round"/><path d="M210 360 L160 520 M390 360 L440 520" stroke="#e5bd70" stroke-opacity=".55" stroke-width="8"/><text x="300" y="475" text-anchor="middle" fill="#e5bd70" font-family="Arial,sans-serif" font-size="16" letter-spacing="5">PERSONAGEM</text></svg>`;
 const oldRenderHeader=window.renderHeader;
 if(typeof oldRenderHeader==='function'){
   window.renderHeader=function(){oldRenderHeader();const preview=$('#heroImagePreview');if(preview&&!preview.querySelector('img')){const title=preview.querySelector('strong');const label=preview.querySelector('.tiny');preview.innerHTML=defaultPortrait+`<div class="default-portrait-caption"><strong>${title?.textContent||'Novo personagem'}</strong><div class="tiny muted">Retrato ilustrativo · substitua pela imagem do personagem no Dossiê</div></div>`;}}
 }
 // Guias contextuais dinâmicos: cada aba recebe atalhos para seus próprios títulos.
 function updateGuide(view){
   if(!view||!view.classList.contains('view'))return;
   let guide=$('.section-guide',view);
   if(!guide){guide=document.createElement('nav');guide.className='section-guide no-print';guide.setAttribute('aria-label','Guia desta página');view.insertBefore(guide,view.firstChild);}
   const headings=$$('h2,h3',view).filter(h=>!h.closest('.section-guide')&&!h.closest('[hidden]')&&h.textContent.trim());
   const seen=new Set();const entries=[];
   headings.forEach((h,i)=>{let id=h.id;if(!id){id='guide-'+view.id+'-'+i;h.id=id;}if(seen.has(id))return;seen.add(id);entries.push({id,text:h.textContent.trim().replace(/\s+/g,' '),level:h.tagName.toLowerCase()});});
   const markup=entries.length?'<span class="guide-label">Nesta página</span>'+entries.map(x=>`<a href="#${encodeURIComponent(x.id)}" data-guide-target="${x.id}" title="Ir para ${x.text.replace(/"/g,'&quot;')}">${x.level==='h3'?'↳ ':''}${x.text}</a>`).join(''):'';if(guide.innerHTML!==markup)guide.innerHTML=markup;
 }
 function updateActiveGuide(){const active=$('.view.active');if(active)updateGuide(active);}
 const originalSetView=window.setView;
 if(typeof originalSetView==='function')window.setView=function(id){originalSetView(id);$$('[data-mirror]').forEach(el=>{const src=$('#'+el.dataset.mirror),opt=src?.selectedOptions[0];const strong=el.querySelector('strong');if(strong)strong.textContent=opt&&opt.value?opt.textContent:'Ainda não selecionada';});requestAnimationFrame(updateActiveGuide);};
 document.addEventListener('click',e=>{const a=e.target.closest('[data-guide-target]');if(!a)return;e.preventDefault();const target=document.getElementById(a.dataset.guideTarget);target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
 updateActiveGuide();
})();


/* A.U.R.A. relocates explanatory copy to the foot of its card, never beside a field. */
(function(){
 const selector=':scope > p.tiny.muted, .sourcefoot, .size-reference, .notice.info.tiny, .rule-notes';
 function placeNotes(root=document){
  root.querySelectorAll('.view .card').forEach(card=>{
   const notes=Array.from(card.querySelectorAll(selector)).filter(n=>!n.closest('.AURA-footnotes')&&!n.querySelector('input,select,textarea,button,a')); 
   if(!notes.length)return;
   let box=card.querySelector(':scope > .AURA-footnotes');
   if(!box){box=document.createElement('aside');box.className='AURA-footnotes';box.setAttribute('aria-label','Observações do sistema A.U.R.A.');const title=document.createElement('span');title.className='AURA-footnotes-title';title.textContent='A.U.R.A. · Observações de sistema';box.appendChild(title);card.appendChild(box);}
   notes.forEach(n=>{n.classList.add('AURA-footnote-entry');box.appendChild(n);});
  });
 }
 placeNotes();
 if('MutationObserver' in window){const observer=new MutationObserver(records=>{if(records.some(r=>r.addedNodes.length))placeNotes();});document.querySelectorAll('.view').forEach(v=>observer.observe(v,{childList:true,subtree:true}));}
 const oldRenderAll=window.renderAll;if(typeof oldRenderAll==='function')window.renderAll=function(){oldRenderAll();placeNotes();};
 const oldSetView=window.setView;if(typeof oldSetView==='function')window.setView=function(id){oldSetView(id);placeNotes();};
})();

