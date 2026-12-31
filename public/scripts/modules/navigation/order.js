/* Organização final da navegação: mantém os módulos e seus IDs originais. */
(function(){
  const nav = document.getElementById('tabs');
  if (!nav) return;

  const order = [
    'character','identity','costume','creation','notes','powers',
    'inventory','annotations','play','campaign','lab','expansions',
    'library','database','audit'
  ];

  order.forEach(key => {
    const tab = nav.querySelector('[data-view="' + key + '"]');
    if (tab) nav.appendChild(tab);
  });

  const app = document.querySelector('.app');
  if (!app) return;

  const viewOrder = [
    'view-character','view-identity','view-costume','view-biography',
    'view-creation','view-notes','view-powers','view-inventory',
    'view-annotations','view-dice20','view-play','view-campaign',
    'view-lab','view-expansions','view-library','view-database','view-audit'
  ];

  viewOrder.forEach(id => {
    const view = document.getElementById(id);
    if (view) app.appendChild(view);
  });
})();
