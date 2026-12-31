(function(){
 const nav=document.getElementById('tabs'),app=document.querySelector('.app');
 const tab=nav?.querySelector('[data-view="scales"]'),view=document.getElementById('view-scales');
 if(nav&&tab)nav.appendChild(tab);
 if(app&&view)app.appendChild(view);
 const fields=[...document.querySelectorAll('[data-scale-field]')];
 function activeCharacter(){try{return typeof active==='function'?active():null}catch(e){return null}}
 function read(){const c=activeCharacter();return c&&c.AURAScale&&typeof c.AURAScale==='object'?c.AURAScale:{scaleType:'standard',controller:'player'};}
 function paint(){const d=read();fields.forEach(el=>{const v=d[el.dataset.scaleField];if(el.type==='checkbox')el.checked=!!v;else if(v!==undefined)el.value=String(v)});document.querySelectorAll('[data-scale-panel]').forEach(p=>{p.hidden=p.dataset.scalePanel!==d.scaleType});const refs={'Abstract Entity':'Tags: Alien Heritage, Allspeak, Extreme Appearance. Traits: Connections: Abstract Entities, Fresh Eyes, Loner, Stranger, Weird. Poderes narrativos: Immortality, Invulnerable Form, Invulnerable Mind, Manifestation.','Cosmic Being':'Tags: Alien Heritage, Allspeak, Extreme Appearance. Traits: Connections: Cosmic Beings, Fresh Eyes, Loner, Stranger, Unusual Size (frequente), Weird. Poderes narrativos: Immortality, Invulnerable Form, Invulnerable Mind, Manifestation.','Dominion':'Tags: A.I., Allspeak, Extreme Appearance. Traits: Eidetic Memory, Font of Information, Fresh Eyes, Loner, Weird. Poderes narrativos: Immortality, Invulnerable Form, Invulnerable Mind, Timeless. Limitação: Limited Timelines.','Primordial Being':'Tags: Alien Heritage, Allspeak, Extreme Appearance. Traits: Connections: Elders of the Universe, Fresh Eyes, Loner, Stranger, Unusual Size (frequente), Weird. Poder narrativo: Immortality. Limitação: Limited Omnipotence.'};const ref=document.getElementById('xOriginReference');if(ref)ref.textContent=refs[document.querySelector('[data-scale-field=\"xOrigin\"]')?.value]||'Origem personalizada: registre Traits, Tags, poderes e limitações autorizados pelo Narrador.';const status=document.getElementById('scaleSaveStatus');if(status)status.textContent='Dados carregados';}
 function write(){const c=activeCharacter();if(!c){alert('Nenhum personagem ativo.');return}const d={...(c.AURAScale||{})};fields.forEach(el=>{d[el.dataset.scaleField]=el.type==='checkbox'?el.checked:el.value});c.AURAScale=d;if(typeof save==='function')save();const status=document.getElementById('scaleSaveStatus');if(status)status.textContent='Salvo no personagem';}
 fields.forEach(el=>el.addEventListener('change',()=>{if(el.dataset.scaleField==='scaleType')paint();write()}));
 document.getElementById('scaleSave')?.addEventListener('click',write);
 document.getElementById('scaleLoad')?.addEventListener('click',paint);
 nav?.addEventListener('click',e=>{if(e.target.closest('[data-view="scales"]'))setTimeout(paint,0)});
 document.addEventListener('characterchange',paint);
 paint();
})();
