(function(){
 const $=s=>document.querySelector(s);
 function getChar(){try{return typeof active==='function'?active():null}catch(e){return null}}
 function getScale(c){return c?.AURAScale?.scaleType||((c?.rankXMode)?'x':(c?.rankKMode)?'k':'standard')}
 function repaint(){const c=getChar();if(!c)return;const banner=$('#activeScaleBanner'),hero=$('#heroImagePreview');if(banner&&hero&&banner.previousElementSibling!==hero.parentElement)hero.parentElement.insertAdjacentElement('afterend',banner);const mode=getScale(c);document.body.classList.toggle('AURA-scale-x',mode==='x');document.body.classList.toggle('AURA-scale-k',mode==='k');const pill=$('#rankPill'),title=$('#activeScaleTitle'),desc=$('#activeScaleDescription');if(pill)pill.textContent=mode==='x'?'Rank X · Narrador':mode==='k'?'Rank K · Perfil Kaiju':`Patamar ${typeof effectiveRank==='function'?effectiveRank(c):c.rank||1}`;if(title)title.textContent=mode==='x'?'MODO RANK X ATIVO · ENTIDADE NARRATIVA':mode==='k'?'MODO RANK K ATIVO · BASE MECÂNICA RANK 6':'MODO PADRÃO · MARVEL MULTIVERSE RPG';if(desc)desc.textContent=mode==='x'?'A ficha está identificada como Rank X. Não é Rank 7: atributos, Saúde e Foco convencionais não são usados como escala de poder. Controle narrativo do Narrador.':mode==='k'?'A ficha está identificada como Rank K. A estrutura mecânica usa Rank 6 sem alterar o Patamar original armazenado.':'Personagem no sistema convencional de Patamares 1–6.';}
 function apply(mode){const c=getChar();if(!c){alert('Selecione ou crie um personagem primeiro.');return}c.AURAScale=c.AURAScale&&typeof c.AURAScale==='object'?c.AURAScale:{};c.AURAScale.scaleType=mode;c.AURAScale.controller=mode==='standard'?'player':'narrator';c.rankXMode=mode==='x';c.rankKMode=mode==='k';if(mode==='x'){c.AURAScale.xOrigin=c.AURAScale.xOrigin||'Abstract Entity';}if(mode==='k'){c.AURAScale.kState=c.AURAScale.kState||'Ativo';c.AURAScale.kSpecies=c.AURAScale.kSpecies||'Kaiju';c.AURAScale.kProfile=c.AURAScale.kProfile||c.codename||c.realName||'';c.AURAScale.kSize=c.AURAScale.kSize||'Titanic';}if(typeof save==='function')save();document.dispatchEvent(new Event('characterchange'));if(typeof renderAll==='function')renderAll();repaint();const status=$('#scaleSaveStatus');if(status)status.textContent=mode==='x'?'Modo Rank X aplicado à ficha':mode==='k'?'Modo Rank K aplicado à ficha':'Modo convencional restaurado';}
 $('#applyScaleX')?.addEventListener('click',()=>apply('x'));
 $('#applyScaleK')?.addEventListener('click',()=>apply('k'));
 $('#applyScaleStandard')?.addEventListener('click',()=>apply('standard'));
 // A seleção do tipo no módulo também atualiza imediatamente o modo da ficha.
 document.querySelectorAll('[data-scale-field="scaleType"]').forEach(el=>el.addEventListener('change',()=>apply(el.value)));
 // Compatibilidade com fichas que já usam o checkbox antigo de Rank X.
 document.addEventListener('change',e=>{if(e.target?.matches('[data-field="rankXMode"]'))apply(e.target.checked?'x':'standard')});
 if(typeof renderHeader==='function'){const old=renderHeader;renderHeader=function(){old();repaint()}}
 document.addEventListener('characterchange',()=>setTimeout(repaint,0));
 document.addEventListener('change',e=>{if(e.target?.matches('#characterSelect'))setTimeout(repaint,0)});document.addEventListener('click',e=>{if(e.target.closest('#characterSelect'))setTimeout(repaint,0)});
 const oldScaleSave=$('#scaleSave');oldScaleSave?.addEventListener('click',()=>setTimeout(repaint,0));
 repaint();
})();
