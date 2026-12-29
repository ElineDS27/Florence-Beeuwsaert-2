(function(){
  var el=document.querySelector('.droomblok .woord');
  if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var w=['discotoilet','wijnkelder','bar','ontbijthoek','dressing','conversation pit','cinemaruimte','open haard'],i=0;
  setInterval(function(){
    el.classList.add('weg');
    setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('weg')},300);
  },2200);
})();
