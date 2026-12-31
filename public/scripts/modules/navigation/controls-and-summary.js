(function(){
 const nav=document.getElementById('tabs'),toggle=document.getElementById('navToggle'),shell=document.querySelector('.nav-shell'),label=document.getElementById('navToggleLabel');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const closed=shell.classList.toggle('nav-closed');document.body.classList.toggle('nav-hidden',closed);toggle.setAttribute('aria-expanded',String(!closed));toggle.setAttribute('aria-label',closed?'Abrir navegação':'Recolher navegação');if(label)label.textContent=closed?'Abrir':'Recolher';});}
 function updateHeroAttributes(){
  const target=document.getElementById('heroAttributeSummary'),source=document.getElementById('attributeInputs');
  if(!target||!source)return;
  const names={Melee:'Corpo a corpo',Agility:'Agilidade',Resilience:'Resiliência',Vigilance:'Vigilância',Ego:'Ego',Logic:'Lógica'};
  const entries=[...source.querySelectorAll('[data-attr]')];
  target.innerHTML=entries.map(input=>{const key=input.dataset.attr;const stat=input.closest('.stat');const def=stat?.querySelector('.k:nth-of-type(2)')?.textContent||'Defesa';return `<div class="hero-attribute"><div class="name">${names[key]||key}</div><div class="value">${Number(input.value)||0}</div><div class="def">${def}</div></div>`;}).join('');
 }
 const observer=new MutationObserver(updateHeroAttributes);
 const source=document.getElementById('attributeInputs');
 if(source){observer.observe(source,{childList:true,subtree:true,attributes:true,attributeFilter:['value']});source.addEventListener('input',updateHeroAttributes);updateHeroAttributes();}
 document.addEventListener('input',e=>{if(e.target.matches('[data-attr]'))updateHeroAttributes();});
})();
