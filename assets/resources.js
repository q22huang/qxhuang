document.addEventListener('DOMContentLoaded',()=>{
'use strict';
const F=window.SiteFeatures;if(!F)return;
const field=document.getElementById('fieldwork-content'),resources=document.getElementById('datasets-content');
if(field){
  const {lang,trips,videos}=JSON.parse(field.textContent),w=F.words[lang],T=v=>F.pick(v,lang),E=F.escape,$=id=>document.getElementById(id),year=$('trip-year'),select=$('trip-select'),search=$('trip-search'),map=window.SiteMaps?.create($('field-map'),{lang,status:$('map-status')}),layers=map?L.layerGroup().addTo(map):null;
  const photoLinks=document.querySelectorAll('[data-photo-link]');
  if(photoLinks.length){
    const viewer=document.createElement('dialog');viewer.className='photo-viewer';viewer.setAttribute('aria-label',lang==='zh'?'调研合照大图':'Fieldwork group photo');
    viewer.innerHTML=`<div class="photo-viewer-toolbar"><p class="photo-viewer-caption"></p><button type="button" class="quiet-button">${lang==='zh'?'关闭':'Close'}</button></div><img alt="">`;
    document.body.appendChild(viewer);
    const photo=viewer.querySelector('img'),caption=viewer.querySelector('p');
    viewer.querySelector('button').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('click',event=>{if(event.target!==viewer)return;const rect=viewer.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)viewer.close();});
    viewer.addEventListener('close',()=>photo.removeAttribute('src'));
    photoLinks.forEach(link=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof viewer.showModal!=='function')return;event.preventDefault();const source=link.querySelector('img');photo.src=source.src;photo.alt=source.alt;caption.textContent=source.alt;viewer.showModal();}));
  }
  const colors=F.routeColors;
  let shown=trips;
  const matches=r=>(!year.value||r.startDate.startsWith(year.value))&&(!search.value.trim()||JSON.stringify([r.title,r.region,r.summary,r.stops]).toLowerCase().includes(search.value.trim().toLowerCase()));
  function fit(rows){if(!map)return;const points=rows.flatMap(r=>r.stops.filter(F.validPoint).map(p=>[p.lat,p.lng]));if(points.length===1)map.setView(points[0],10,{animate:false});else if(points.length)map.fitBounds(points,{padding:[42,42],maxZoom:12,animate:false});}
  map?.on('resize',()=>fit(shown));
  function drawMap(fitView=true){if(!map)return;layers.clearLayers();shown.forEach(r=>{
    const color=colors[trips.indexOf(r)%colors.length],points=r.stops.filter(F.validPoint);
    if(points.length>1)L.polyline(points.map(p=>[p.lat,p.lng]),{color,weight:shown.length===1?3:2,opacity:shown.length===1?.85:.5,dashArray:'7 6'}).on('click',()=>choose(r.id)).addTo(layers);
    points.forEach((s,i)=>{const label=T(s.name),marker=L.marker([s.lat,s.lng],{title:label+' · '+r.startDate.slice(0,4),alt:label+' · '+r.startDate.slice(0,4),icon:L.divIcon({className:'field-marker',html:`<span style="--pin-color:${color}">${i+1}</span>`,iconSize:[34,34],iconAnchor:[17,17]})});
      marker.bindTooltip(E(label)+' · '+E(r.startDate.slice(0,4)),{permanent:points.length===1,direction:'top',offset:[0,-18]});
      marker.bindPopup(`<div class="map-popup"><strong>${E(label)}</strong><p>${E(T(r.title))}<br>${E(F.dateRange(r,lang))}</p>${s.approximate?`<p class="location-note">${w.approx}</p>`:''}${T(s.note)?`<p>${E(T(s.note))}</p>`:''}<a href="#trip-${E(r.id)}">${w.itineraries}</a></div>`);marker.addTo(layers);
    });
  });if(fitView)fit(shown);}
  function update(fitView=true){
    shown=trips.filter(r=>matches(r)&&(!select.value||r.id===select.value));
    document.querySelectorAll('[data-trip]').forEach(el=>{el.hidden=!shown.some(r=>r.id===el.dataset.trip);});
    $('trip-empty').hidden=shown.length>0||trips.length===0;$('trip-count').textContent=F.quantity(shown.length,'count',lang);
    const ids=new Set(shown.map(r=>r.id));let visibleVideos=0;
    document.querySelectorAll('[data-video-trip]').forEach(el=>{const id=el.dataset.videoTrip;el.hidden=id?!ids.has(id):!!select.value;if(!el.hidden)visibleVideos++;});$('video-empty').hidden=visibleVideos>0;
    document.querySelectorAll('[data-map-trip]').forEach(button=>{
      const id=button.dataset.mapTrip;
      button.setAttribute('aria-pressed',String(select.value===id));
      button.classList.toggle('is-muted',!shown.some(r=>r.id===id));
    });
    if(shown.length===1){const details=document.getElementById('trip-'+shown[0].id)?.querySelector('.trip-details');if(details)details.open=true;}
    drawMap(fitView);
  }
  function options(){const current=select.value;select.innerHTML=`<option value="">${w.allTrips}</option>`+trips.filter(matches).map(r=>`<option value="${E(r.id)}">${E(T(r.title))}</option>`).join('');if([...select.options].some(o=>o.value===current))select.value=current;}
  function choose(id,scroll=false){if(!trips.some(r=>r.id===id))return;year.value='';search.value='';options();select.value=id;update();if(scroll)$('field-map').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  year.addEventListener('change',()=>{options();update();});search.addEventListener('input',()=>{options();update();});select.addEventListener('change',()=>update());
  $('fit-trips').addEventListener('click',()=>{year.value='';search.value='';select.value='';options();update();});
  document.querySelectorAll('[data-locate]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.locate,true)));
  document.querySelectorAll('[data-map-trip]').forEach(button=>button.addEventListener('click',()=>{
    if(select.value===button.dataset.mapTrip){year.value='';search.value='';select.value='';options();update();}
    else choose(button.dataset.mapTrip);
  }));
  function fromHash(){const id=location.hash.replace(/^#trip-/,'');if(location.hash.startsWith('#trip-'))choose(id);}
  window.addEventListener('hashchange',fromHash);update();fromHash();
  document.querySelectorAll('[data-play]').forEach(button=>button.addEventListener('click',()=>{
    const v=videos.find(r=>r.id===button.dataset.play),embed=v&&F.videoEmbed(v);if(!embed)return;const stage=button.closest('.video-stage'),player=document.createElement(embed.type==='video'?'video':'iframe');
    player.src=embed.url;player.title=T(v.title);
    if(embed.type==='video'){player.controls=true;player.preload='metadata';player.playsInline=true;if(F.url(v.poster))player.poster=v.poster;}
    else{player.allowFullscreen=true;player.allow='fullscreen; picture-in-picture';player.referrerPolicy='strict-origin-when-cross-origin';}
    stage.replaceChildren(player);
  }));
}
if(resources){
  const {lang,rows}=JSON.parse(resources.textContent),w=F.words[lang],search=document.getElementById('data-search'),year=document.getElementById('data-year'),type=document.getElementById('data-type');
  function update(){const q=search.value.trim().toLowerCase(),visible=rows.filter(r=>(!year.value||String(r.year)===year.value)&&(!type.value||r.type===type.value)&&(!q||JSON.stringify(r).toLowerCase().includes(q)));document.querySelectorAll('[data-dataset]').forEach(el=>el.hidden=!visible.some(r=>r.id===el.dataset.dataset));document.getElementById('data-count').textContent=F.quantity(visible.length,'resources',lang);document.getElementById('data-empty').hidden=!!visible.length||!rows.length;}
  for(const el of [search,year,type])el.addEventListener(el===search?'input':'change',update);
  document.querySelectorAll('[data-copy-citation]').forEach(button=>button.addEventListener('click',async()=>{const parent=button.closest('details'),text=parent.querySelector('.citation-text').textContent,status=parent.querySelector('.copy-status');try{await navigator.clipboard.writeText(text);status.textContent=lang==='zh'?'已复制':'Copied';}catch{const range=document.createRange();range.selectNodeContents(parent.querySelector('.citation-text'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent=lang==='zh'?'已选中，请按 Ctrl/Cmd+C 复制':'Selected. Press Ctrl/Cmd+C to copy.';}}));
  update();
}
});
