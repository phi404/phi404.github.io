(() => {
  function apply(){document.querySelectorAll('[data-random-options]').forEach(element=>{try{const values=JSON.parse(element.dataset.randomOptions);if(Array.isArray(values)&&values.length&&values.every(value=>typeof value==='string'))element.textContent=values[Math.floor(Math.random()*values.length)];}catch{}});}
  apply();window.addEventListener('pageshow',event=>{if(event.persisted)apply();});
})();
