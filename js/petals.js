/* Cánh hoa sen rơi nhẹ — 14 cánh, ~12x16px, gradient trắng → #F0D9D0, opacity .75,
   rơi 12–24s, trôi ngang ±80px, xoay 540°, tôn trọng prefers-reduced-motion.
   Dùng: Petals.start() / Petals.stop()  (cần <div id="petals"></div> bên trong khung hiển thị) */
(function(){
  var COUNT=14, layer;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){
    layer=document.getElementById('petals'); if(!layer) return false;
    if(layer.children.length) return true;
    var w=layer.clientWidth||390;
    for(var i=0;i<COUNT;i++){
      var p=document.createElement('i'); p.className='petal';
      var dur=rnd(12,24);
      p.style.setProperty('--x',rnd(2,96).toFixed(1)+'%');
      p.style.setProperty('--dur',dur.toFixed(1)+'s');
      p.style.setProperty('--delay',(-rnd(0,dur)).toFixed(1)+'s'); /* đã rơi sẵn giữa chừng khi bật */
      p.style.setProperty('--drift',(rnd(-80,80)).toFixed(0)+'px');
      var s=rnd(.85,1.2); p.style.width=(12*s).toFixed(1)+'px'; p.style.height=(16*s).toFixed(1)+'px';
      layer.appendChild(p);
    }
    return true;
  }
  window.Petals={
    start:function(){
      if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if(build()) layer.style.display='';
    },
    stop:function(){ if(layer) layer.style.display='none'; }
  };
})();
