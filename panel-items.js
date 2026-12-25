// Paneldən gələn mallar (panel-items.json). Sınaq mallarında alış düyməsi yoxdur.
(function(){
  fetch('/panel-items.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
    if(!d||!d.items||!d.items.length)return;
    var el=function(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
    var sec=el('div','section');sec.id='panel-items';
    var head=el('div','section-head');head.appendChild(el('h2','section-title','Testartikel (nicht bestellbar)'));sec.appendChild(head);
    var grid=el('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px';
    d.items.forEach(function(i){
      var card=el('div');card.style.cssText='border:1px solid #e0e0e0;border-radius:8px;overflow:hidden;background:#fff;display:flex;flex-direction:column';
      if(i.image){var img=el('img');img.src=i.image;img.alt=i.title;img.loading='lazy';img.style.cssText='width:100%;aspect-ratio:1/1;object-fit:contain';card.appendChild(img);}
      var b=el('div');b.style.cssText='padding:12px;display:flex;flex-direction:column;gap:8px;flex:1';
      b.appendChild(el('div','',i.title));
      var p=el('strong','',i.price.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €');p.style.fontSize='18px';b.appendChild(p);
      var btn=el('button','',i.inStock?'Test – nicht bestellbar':'Nicht auf Lager');btn.disabled=true;
      btn.style.cssText='margin-top:auto;padding:10px;border-radius:4px;background:#999;color:#fff;cursor:not-allowed';b.appendChild(btn);
      card.appendChild(b);grid.appendChild(card);
    });
    sec.appendChild(grid);
    var ziel=document.getElementById('produkte');if(!ziel)return;ziel.parentNode.insertBefore(sec,ziel);
    var note=document.querySelector('.shop-closed-note');if(note)note.style.display='none';
  }).catch(function(){});
})();
