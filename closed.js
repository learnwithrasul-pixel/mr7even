// Shop vorübergehend geschlossen – zum Wiederöffnen closed.css/closed.js-Einbindung entfernen
(function(){
  var note='<strong>Derzeit sind keine Artikel verfügbar</strong>Unser Sortiment wird gerade aufgefüllt. Bitte schauen Sie bald wieder vorbei.';
  var grid=document.querySelector('#produkte .product-grid');
  if(grid){var d=document.createElement('div');d.className='shop-closed-note';d.innerHTML=note;grid.parentNode.insertBefore(d,grid);}
  document.querySelectorAll('a[href*="buy.stripe"]').forEach(function(a){a.removeAttribute('href');a.textContent='Derzeit nicht verfügbar';});
  document.querySelectorAll('.add-cart').forEach(function(b){b.disabled=true;b.removeAttribute('data-stripe');b.textContent='Derzeit nicht verfügbar';});
})();
