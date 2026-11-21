/* Leaflet is bundled locally; only map tiles need a network connection. */
window.SiteMaps={create(element,{lang='zh',status}={}){
  const zh=lang==='zh',say=text=>{if(status)status.textContent=text;};
  if(!window.L){say(zh?'交互地图未能加载，请查看下方行程。':'The interactive map is unavailable. Please use the expedition log below.');return null;}
  element.replaceChildren();
  const map=L.map(element,{scrollWheelZoom:false,minZoom:2,maxZoom:19,zoomControl:false,zoomAnimation:!matchMedia('(prefers-reduced-motion: reduce)').matches}).setView([37.7,104.7],5);
  L.control.zoom({position:'topright',zoomInTitle:zh?'放大':'Zoom in',zoomOutTitle:zh?'缩小':'Zoom out'}).addTo(map);
  L.control.scale({imperial:false,position:'bottomleft'}).addTo(map);
  const attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  map.attributionControl.addAttribution(attribution);
  const live=/^https?:$/.test(location.protocol)&&location.origin!=='null'&&document.URL!=='about:srcdoc';
  if(live){
    // Keep a visible attribution and the browser's normal Referer and cache behavior.
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19});
    let failed=0;tiles.on('loading',()=>{failed=0;});tiles.on('tileerror',()=>{failed++;say(zh?'部分底图暂时无法加载，站点与行程列表仍可查看。':'Some map tiles could not load. Locations and the expedition log remain available.');});tiles.on('load',()=>{if(!failed)say(zh?'可拖动地图、点击站点，并使用右上角按钮缩放。':'Drag to pan, select a location, or use the zoom controls.');});
    tiles.addTo(map);
  }else say(zh?'本地预览显示站点与连线；在线底图需通过本地服务器或上传网站后查看。':'Local preview shows locations and connecting lines. Serve or upload the site to load the online basemap.');
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(()=>map.invalidateSize({pan:false})):null;observer?.observe(element);
  map.on('unload',()=>observer?.disconnect());
  return map;
}};
