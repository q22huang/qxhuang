window.RouteEditor={mount(host,row,{beforeChange,onChange}){
  const F=window.SiteFeatures,E=F.escape;
  let active=0,map=null,layer=null,pendingUndo=true;
  host.innerHTML='<div class="route-editor"><p class="form-help">按实际访问顺序添加站点。选择一个站点后，可点击地图设置位置，或拖动标记。坐标使用 WGS84 十进制度；只有市、县位置时请勾选“位置示意”。</p><div class="route-editor-map" aria-label="编辑行程站点地图"></div><p class="route-map-status form-help" role="status"></p><div class="route-stops"></div><button type="button" data-route-action="add">＋ 新增站点</button></div>';
  const list=host.querySelector('.route-stops');
  const coords=()=>row.stops.filter(F.validPoint).map(s=>[s.lat,s.lng]);
  function refreshMap(fit=false){if(!map)return;layer.clearLayers();const points=coords();if(points.length>1)L.polyline(points,{color:'#18576b',dashArray:'7 6'}).addTo(layer);
    row.stops.forEach((s,i)=>{if(!F.validPoint(s))return;L.marker([s.lat,s.lng],{draggable:true,title:F.pick(s.name,'zh')||'站点 '+(i+1),icon:L.divIcon({className:'field-marker',html:`<span style="--pin-color:${i===active?'#a45a2b':'#18576b'}">${i+1}</span>`,iconSize:[34,34],iconAnchor:[17,17]})}).on('click',()=>{active=i;draw();}).on('dragend',event=>{beforeChange();const p=event.target.getLatLng();s.lat=+p.lat.toFixed(6);s.lng=+p.lng.toFixed(6);active=i;draw();onChange();}).addTo(layer);});
    if(fit&&points.length){if(points.length===1)map.setView(points[0],10);else map.fitBounds(points,{padding:[32,32],maxZoom:12});}
  }
  const input=(s,i,key,label,lang='')=>`<label>${label}<input data-stop="${i}" data-key="${key}"${lang?` data-stop-lang="${lang}"`:''} ${['lat','lng'].includes(key)?'type="number" step="any"':'type="text"'} value="${E(lang?s[key]?.[lang]:s[key])}"></label>`;
  function draw(){list.innerHTML=row.stops.map((s,i)=>`<fieldset class="route-stop${i===active?' is-active':''}"><legend>站点 ${i+1}</legend><div class="route-stop-toolbar"><button type="button" data-route-action="select" data-index="${i}" aria-pressed="${i===active}">${i===active?'正在定位此站':'选择此站定位'}</button><div><button type="button" data-route-action="up" data-index="${i}"${i===0?' disabled':''}>上移</button><button type="button" data-route-action="down" data-index="${i}"${i===row.stops.length-1?' disabled':''}>下移</button><button type="button" class="danger" data-route-action="remove" data-index="${i}">移除</button></div></div><div class="route-pair">${input(s,i,'name','地点名称 · 中文','zh')}${input(s,i,'name','Place name · English','en')}</div><div class="route-pair">${input(s,i,'lat','纬度 −90 至 90')}${input(s,i,'lng','经度 −180 至 180')}</div>${input(s,i,'date','访问日期（可选，YYYY-MM 或 YYYY-MM-DD）')}<div class="route-pair">${input(s,i,'note','站点说明 · 中文（可选）','zh')}${input(s,i,'note','Note · English (optional)','en')}</div><label class="checkbox-label"><input type="checkbox" data-stop="${i}" data-key="approximate"${s.approximate?' checked':''}>位置示意（非具体采样点）</label><a class="map-search-link" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(F.pick(s.name,'zh'))}" target="_blank" rel="noopener noreferrer">在 OpenStreetMap 中查找此地</a></fieldset>`).join('')||'<p class="form-help">尚未添加站点。点击下面的按钮开始。</p>';refreshMap();}
  host.addEventListener('focusin',event=>{if(event.target.dataset.stop!==undefined)pendingUndo=true;});
  host.addEventListener('input',event=>{const el=event.target;if(el.dataset.stop===undefined)return;const s=row.stops[Number(el.dataset.stop)],key=el.dataset.key;if(!s)return;if(pendingUndo||el.type==='checkbox'){beforeChange();pendingUndo=false;}let value=el.type==='checkbox'?el.checked:el.value;if(['lat','lng'].includes(key)&&value!=='')value=Number(value);if(el.dataset.stopLang)s[key][el.dataset.stopLang]=value;else s[key]=value;active=Number(el.dataset.stop);refreshMap();onChange();});
  host.addEventListener('click',event=>{const button=event.target.closest('[data-route-action]');if(!button)return;const action=button.dataset.routeAction,index=Number(button.dataset.index);
    if(action==='select'){active=index;draw();const s=row.stops[active];if(map&&F.validPoint(s))map.panTo([s.lat,s.lng]);return;}
    beforeChange();
    if(action==='add'){row.stops.push(window.SiteSchema.freshStop());active=row.stops.length-1;}
    if(action==='remove'){row.stops.splice(index,1);active=Math.max(0,Math.min(active,row.stops.length-1));}
    if(action==='up'||action==='down'){const at=index+(action==='up'?-1:1);if(at<0||at>=row.stops.length)return;[row.stops[index],row.stops[at]]=[row.stops[at],row.stops[index]];active=at;}
    draw();onChange();if(action==='add')list.lastElementChild?.querySelector('input')?.focus();
  });
  map=window.SiteMaps?.create(host.querySelector('.route-editor-map'),{status:host.querySelector('.route-map-status')});
  if(map){layer=L.layerGroup().addTo(map);map.on('click',event=>{if(!row.stops.length){beforeChange();row.stops.push(window.SiteSchema.freshStop());active=0;}else beforeChange();const s=row.stops[active];s.lat=+event.latlng.lat.toFixed(6);s.lng=+event.latlng.lng.toFixed(6);draw();onChange();});}
  draw();refreshMap(true);
  return {destroy(){map?.remove();}};
}};
