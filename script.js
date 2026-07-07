(function(){
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layers = Array.prototype.slice.call(document.querySelectorAll('.layer'));
  var zones = Array.prototype.slice.call(document.querySelectorAll('.zone'));
  var depthValueEl = document.getElementById('depth-value');
  var zoneNameEl = document.getElementById('zone-name');
  var railFill = document.getElementById('rail-fill');
  var railMarker = document.getElementById('rail-marker');
  var MAX_DEPTH = 10994;

  function seedDots(container, count, sizeRange, opacityRange){
    if(!container) return;
    var html = '';
    for(var i=0;i<count;i++){
      var size = (Math.random()*(sizeRange[1]-sizeRange[0])+sizeRange[0]).toFixed(1);
      var top = (Math.random()*100).toFixed(1);
      var left = (Math.random()*100).toFixed(1);
      var op = (Math.random()*(opacityRange[1]-opacityRange[0])+opacityRange[0]).toFixed(2);
      html += '<div class="mote" style="width:'+size+'px;height:'+size+'px;top:'+top+'%;left:'+left+'%;opacity:'+op+'"></div>';
    }
    container.innerHTML = html;
  }
  seedDots(document.getElementById('dust-layer-1'), 26, [2,4], [0.3,0.7]);
  seedDots(document.getElementById('dust-layer-2'), 18, [2,3], [0.2,0.5]);

  var fishLayer = document.getElementById('fish-layer');
  if(fishLayer){
    var glyphs = ['🐟','🐠'];
    var html = '';
    for(var i=0;i<10;i++){
      var g = glyphs[i % glyphs.length];
      var top = (10 + Math.random()*70).toFixed(1);
      var left = (Math.random()*100).toFixed(1);
      var size = (1 + Math.random()*0.8).toFixed(2);
      html += '<span class="fish" style="top:'+top+'%; left:'+left+'%; font-size:'+size+'rem;">'+g+'</span>';
    }
    fishLayer.innerHTML = html;
  }

  var ticking = false;

  function update(){
    ticking = false;
    var scrollY = window.scrollY || window.pageYOffset;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var fraction = docHeight > 0 ? Math.min(Math.max(scrollY/docHeight,0),1) : 0;

    if(!reduceMotion){
      layers.forEach(function(layer){
        var speed = parseFloat(layer.getAttribute('data-speed')) || 0.2;
        var offset = scrollY * speed;
        layer.style.transform = 'translate3d(0,' + (-offset) + 'px,0)';
      });
    }

    var viewportCenter = scrollY + window.innerHeight/2;
    var current = zones[0];
    for(var i=0;i<zones.length;i++){
      var rect = zones[i].getBoundingClientRect();
      var top = rect.top + scrollY;
      var bottom = top + rect.height;
      if(viewportCenter >= top && viewportCenter < bottom){ current = zones[i]; break; }
    }
    zoneNameEl.textContent = current.getAttribute('data-zone');

    var depth = Math.round(fraction * MAX_DEPTH);
    depthValueEl.textContent = depth.toLocaleString('en-IN') + ' m';

    railFill.style.height = (fraction*100) + '%';
    railMarker.style.top = (fraction*100) + '%';
  }

  function onScroll(){
    if(!ticking){
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  update();
})();