(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  // Cabeçalho sólido ao rolar
  var topo=d.getElementById('topo');
  function rol(){if(topo)topo.classList.toggle('solido',window.scrollY>40)}
  window.addEventListener('scroll',rol,{passive:true});rol();
  // Menu móvel
  var abre=d.getElementById('abre'),menu=d.getElementById('menu');
  if(abre&&menu){
    abre.addEventListener('click',function(){var a=menu.classList.toggle('aberto');abre.setAttribute('aria-expanded',a?'true':'false')});
    menu.addEventListener('click',function(e){if(e.target.closest('a')){menu.classList.remove('aberto');abre.setAttribute('aria-expanded','false')}});
  }
  // Revelação suave
  var itens=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    itens.forEach(function(el){io.observe(el)});
  }else{itens.forEach(function(el){el.classList.add('on')})}
  // Simulador
  var arr=d.getElementById('arr'),ina=d.getElementById('ina');
  if(arr&&ina){
    var fm=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
    var fn=new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
    var o=d.getElementById('ina-o'),rm=d.getElementById('r-mes'),ra=d.getElementById('r-ano');
    function lerValor(){var s=String(arr.value).replace(/[^\d,.-]/g,'');if(s.indexOf(',')>-1){s=s.replace(/\./g,'').replace(',','.')}else if((s.match(/\./g)||[]).length>1||/\.\d{3}$/.test(s)){s=s.replace(/\./g,'')}var v=parseFloat(s);return isFinite(v)&&v>0?v:0}
    function calc(){var v=lerValor(),p=parseFloat(ina.value)||0;o.textContent=String(p).replace('.',',')+'%';var m=v*p/100;rm.textContent=fm.format(m);ra.textContent=fm.format(m*12)}
    arr.addEventListener('input',calc);ina.addEventListener('input',calc);
    arr.addEventListener('blur',function(){var v=lerValor();arr.value=v?fn.format(v):''});
    calc();
  }
})();
