(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SiteFeatures=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const escape=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const pick=(v,l)=>v&&typeof v==='object'?(v[l]||v[l==='en'?'zh':'en']||''):String(v??'');
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const published=rows=>(rows||[]).filter(r=>r.visibility==='published');
const validPoint=p=>typeof p.lat==='number'&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90&&typeof p.lng==='number'&&Number.isFinite(p.lng)&&Math.abs(p.lng)<=180;
function url(value){try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}}
function dateLabel(value,lang){if(!value)return '';const m=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value);if(!m)return value;const dt=new Date(Date.UTC(+m[1],+m[2]-1,m[3]?+m[3]:1));return new Intl.DateTimeFormat(lang==='zh'?'zh-CN':'en',{year:'numeric',month:'long',...(m[3]?{day:'numeric'}:{}),timeZone:'UTC'}).format(dt);}
function dateRange(r,l){return dateLabel(r.startDate,l)+(r.endDate&&r.endDate!==r.startDate?' – '+dateLabel(r.endDate,l):'');}
function videoEmbed(r){
  const safe=url(r.url);if(!safe)return null;const u=new URL(safe),host=u.hostname.toLowerCase();
  if(r.type==='mp4')return {type:'video',url:safe};
  if(r.type==='youtube'){
    const id=host==='youtu.be'?u.pathname.slice(1).split('/')[0]:['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(host)?u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]:'';
    if(/^[\w-]{11}$/.test(id||''))return {type:'iframe',url:'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0'};
  }
  if(r.type==='bilibili'&&['bilibili.com','www.bilibili.com','player.bilibili.com'].includes(host)){
    const id=u.pathname.match(/\/(BV[a-zA-Z0-9]+)/)?.[1]||u.searchParams.get('bvid');
    if(/^BV[a-zA-Z0-9]{10}$/.test(id||''))return {type:'iframe',url:'https://player.bilibili.com/player.html?bvid='+id+'&autoplay=0'};
  }
  return null;
}
const routeColors=['#18576b','#a45a2b','#675497','#397964','#9c4571','#576d31','#8d6532','#426bb0','#80636e'];
const words={
  zh:{map:'调研地图',year:'年份',allYears:'全部年份',trip:'调研行程',allTrips:'全部行程',search:'搜索地点或行程',fit:'查看全部站点',mapLoading:'正在加载地图…',mapNote:'虚线按资料列示顺序连接同次调研的地区，不代表实际道路或每日访问顺序。标记为市县或乡镇的示意位置，具体访问点见行程详情。点击下方年份可单独查看路线。',itineraries:'行程记录',stops:'个站点',locate:'在地图上查看',approx:'位置示意',videos:'调研影像',noVideos:'当前所选行程暂无视频。',videoPending:'暂无视频',watch:'打开视频',play:'播放视频',empty:'尚无公开调研记录。',noMatches:'没有符合条件的行程。',count:'次调研',dataSearch:'搜索标题、关键词或数据平台',type:'资源类型',allTypes:'全部类型',dataset:'数据集',code:'代码',tool:'工具',resources:'项资源',access:'访问数据仓库',download:'数据文件',paper:'相关论文',citation:'引用信息',copy:'复制引用',scope:'空间范围',period:'时间范围',format:'数据格式',resolution:'空间分辨率',version:'版本',license:'使用许可',noData:'数据资源将陆续更新。',noDataMatches:'没有符合条件的数据资源。',permalink:'此资源的固定链接',dataNote:'数据说明、下载和引用要求请以原始发布仓库为准。'},
  en:{map:'Fieldwork map',year:'Year',allYears:'All years',trip:'Expedition',allTrips:'All expeditions',search:'Search a place or expedition',fit:'Show all locations',mapLoading:'Loading the map…',mapNote:'Dashed lines follow the supplied list order within each expedition, not road routes or a daily schedule. Markers represent cities, counties or towns; individual sites appear in the expedition details. Select a year below to isolate a route.',itineraries:'Expedition log',stops:'locations',locate:'View on map',approx:'Approximate location',videos:'Field videos',noVideos:'No videos are available for the selected expeditions.',videoPending:'No video available',watch:'Open video',play:'Play video',empty:'No fieldwork records have been published yet.',noMatches:'No expeditions match your filters.',count:'expeditions',dataSearch:'Search titles, keywords or repositories',type:'Resource type',allTypes:'All types',dataset:'Dataset',code:'Code',tool:'Tool',resources:'resources',access:'Visit repository',download:'Data file',paper:'Related paper',citation:'Citation',copy:'Copy citation',scope:'Spatial coverage',period:'Temporal coverage',format:'Format',resolution:'Spatial resolution',version:'Version',license:'License',noData:'Data resources will be added here.',noDataMatches:'No resources match your filters.',permalink:'Permanent link to this resource',dataNote:'See the original repository for data documentation, downloads and citation requirements.'}
};
function quantity(n,key,l){const word=words[l][key];return n+' '+(l==='en'&&n===1?word.replace(/s$/,''):word);}
const photoPath=r=>'assets/fieldwork/'+r.id+'.'+({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[r.photo?.mime]||'jpg');
function groupPhoto(r,l,options={}){
  if(!r.photo)return '';
  const caption=pick(r.photoCaption,l)||(r.startDate.slice(0,4)+(l==='zh'?' 年暑期调研合照':' summer fieldwork group photo'));
  const src=options.inlinePhotos?'data:'+r.photo.mime+';base64,'+r.photo.base64:(options.prefix||'')+photoPath(r);
  const view=l==='zh'?'查看大图':'View larger photo';
  return '<figure class="trip-photo"><a href="'+escape(src)+'" target="_blank" rel="noopener" data-photo-link aria-label="'+escape(view+' — '+caption)+'"><img src="'+escape(src)+'" width="'+r.photo.width+'" height="'+r.photo.height+'" alt="'+escape(caption)+'" loading="lazy" decoding="async"><span class="photo-view-label">'+view+'</span></a><figcaption>'+escape(caption)+'</figcaption></figure>';
}
function renderFieldwork(d,l,options={}){
  const w=words[l],E=escape,T=v=>pick(v,l),trips=published(d.fieldTrips).sort((a,b)=>b.startDate.localeCompare(a.startDate)),videos=published(d.fieldVideos),years=[...new Set(trips.map(r=>r.startDate.slice(0,4)))];
  const cards=trips.map(r=>{
    const sites=(r.stops||[]),linked=videos.find(v=>v.tripId===r.id);
    const list='<ol class="stop-list">'+sites.map((s,i)=>`<li><span class="stop-index" aria-hidden="true">${i+1}</span><div><strong>${E(T(s.name))}</strong>${s.approximate?`<span class="location-note">${w.approx}</span>`:''}${s.date?`<time datetime="${E(s.date)}">${E(dateLabel(s.date,l))}</time>`:''}${T(s.note)?`<p>${E(T(s.note))}</p>`:''}</div></li>`).join('')+'</ol>';
    const detail=sites.length>4?`<details class="trip-details"><summary>${l==='zh'?'查看 '+sites.length+' 个地区与访问点':'View '+sites.length+' mapped areas and survey sites'}</summary>${list}</details>`:list;
    return `<article class="trip-card" id="trip-${E(r.id)}" data-trip="${E(r.id)}"><div class="resource-meta"><time datetime="${E(r.startDate)}">${E(dateRange(r,l))}</time><span>${E(T(r.region))}</span></div><div class="trip-heading"><h3>${E(T(r.title))}</h3><button class="quiet-button enhancement" type="button" data-locate="${E(r.id)}">${w.locate}</button></div>${T(r.summary)?`<p>${E(T(r.summary))}</p>`:''}${groupPhoto(r,l,options)}${detail}${T(r.participants)?`<p class="resource-note">${E(T(r.participants))}</p>`:''}${linked?`<a class="inline-link" href="#video-${E(linked.id)}">${w.videos}</a>`:`<span class="resource-note">${w.videoPending}</span>`}</article>`;
  }).join('');
  const media=videos.map(v=>`<article class="video-card" id="video-${E(v.id)}" data-video-trip="${E(v.tripId)}"><div class="video-stage" data-video-id="${E(v.id)}">${url(v.poster)?`<img src="${E(url(v.poster))}" alt="" loading="lazy">`:''}${videoEmbed(v)?`<button type="button" class="video-play enhancement" data-play="${E(v.id)}"><span aria-hidden="true">▷</span>${w.play}</button>`:''}</div><h3>${E(T(v.title))}</h3>${v.date?`<p class="resource-note">${E(dateLabel(v.date,l))}</p>`:''}${T(v.description)?`<p>${E(T(v.description))}</p>`:''}<div class="resource-actions video-actions"><a class="resource-link" href="${E(url(v.url))}" target="_blank" rel="noopener noreferrer">${E(T(v.linkLabel))||w.watch}</a>${url(v.downloadUrl)?`<a class="resource-link" href="${E(url(v.downloadUrl))}" target="_blank" rel="noopener noreferrer">${E(T(v.downloadLabel))||(l==='zh'?'下载高清版':'Download HD video')}</a>`:''}</div></article>`).join('');
  return `<section class="field-map-section" aria-labelledby="map-title"><div class="section-heading"><h2 id="map-title">${w.map}</h2><span class="resource-note">${quantity(trips.length,'count',l)}</span></div><div class="resource-filters enhancement"><label>${w.year}<select id="trip-year"><option value="">${w.allYears}</option>${years.map(y=>`<option>${E(y)}</option>`).join('')}</select></label><label class="filter-wide">${w.trip}<select id="trip-select"><option value="">${w.allTrips}</option>${trips.map(r=>`<option value="${E(r.id)}">${E(T(r.title))}</option>`).join('')}</select></label><button class="quiet-button" id="fit-trips" type="button">${w.fit}</button></div><div id="field-map" class="field-map" aria-label="${w.map}"><p class="map-placeholder">${w.mapLoading}</p></div><p id="map-status" class="map-status" role="status"></p><p class="resource-note map-explanation">${w.mapNote}</p><div class="map-legend enhancement" aria-label="${l==='zh'?'按年份查看调研路线':'Select an expedition route'}">${trips.map((r,i)=>`<button type="button" class="legend-button" data-map-trip="${E(r.id)}" aria-pressed="false" title="${E(T(r.title))}"><span class="legend-dot" style="--route-color:${routeColors[i%routeColors.length]}" aria-hidden="true"></span>${E(r.startDate.slice(0,4))}<span class="sr-only"> — ${E(T(r.title))}</span></button>`).join('')}</div><noscript><p class="resource-note">${l==='zh'?'开启 JavaScript 可使用交互地图，下面的行程仍可阅读。':'Enable JavaScript to explore the map. The expedition log is available below.'}</p></noscript></section><section aria-labelledby="trips-title"><div class="section-heading"><h2 id="trips-title">${w.itineraries}</h2><span class="resource-note enhancement" id="trip-count" aria-live="polite"></span></div><label class="resource-search enhancement"><span>${w.search}</span><input type="search" id="trip-search" placeholder="${w.search}"></label><div class="trip-list">${cards||`<p class="empty-resource">${w.empty}</p>`}</div><p id="trip-empty" class="empty-resource" hidden>${w.noMatches}</p></section><section id="field-videos" aria-labelledby="videos-title"><div class="section-heading"><h2 id="videos-title">${w.videos}</h2></div><div class="video-grid">${media}</div><p id="video-empty" class="empty-resource"${videos.length?' hidden':''}>${w.noVideos}</p></section><script type="application/json" id="fieldwork-content">${json({lang:l,trips:trips.map(({photo,...trip})=>trip),videos})}</script>`;
}
function renderDatasets(d,l){
  const w=words[l],E=escape,T=v=>pick(v,l),rows=published(d.datasets);
  const years=[...new Set(rows.map(r=>r.year).filter(Boolean))].sort((a,b)=>b-a);
  const labels=l==='zh'?{access:'访问数据',sources:'引用与来源',authors:'数据作者',doi:'数据 DOI',files:'数据文件',missing:'未注明',year:'发布／更新年份',platform:'发布平台',citationMissing:'发布页未提供完整引用，请参见原始发布页的引用要求。'}:{access:'Access data',sources:'Citation & sources',authors:'Data authors',doi:'Data DOI',files:'Data files',missing:'Not specified',year:'Published / updated',platform:'Platform',citationMissing:'A full citation is not provided. Please follow the citation requirements on the original source page.'};
  const value=v=>String(v||'').trim()?E(v):`<span class="metadata-missing">${labels.missing}</span>`;
  const sourceLink=(href,label)=>url(href)?`<a href="${E(url(href))}" target="_blank" rel="noopener noreferrer">${E(label)}<span aria-hidden="true"> ↗</span></a>`:value('');
  const cards=rows.map(r=>{
    const metadata=[['scope',T(r.spatialExtent)],['period',T(r.temporalCoverage)],['format',r.format],['resolution',T(r.resolution)],['version',r.version],['license',T(r.license)]];
    const citation=T(r.citation);
    return `<article class="dataset-card" id="data-${E(r.id)}" data-dataset="${E(r.id)}">
      <div class="resource-meta"><span><span class="sr-only">${labels.year}: </span>${value(r.year)}</span><span>${E(w[r.type]||r.type)}</span><span><span class="sr-only">${labels.platform}: </span>${value(r.repository)}</span></div>
      <h2><a class="resource-title-link" href="#data-${E(r.id)}" aria-label="${E(T(r.title))} — ${w.permalink}">${E(T(r.title))}</a></h2>
      <p class="dataset-summary">${E(T(r.summary))}</p>
      <dl class="dataset-details">${metadata.map(([k,v])=>`<div><dt>${w[k]}</dt><dd>${value(v)}</dd></div>`).join('')}</dl>
      <div class="resource-actions dataset-primary"><a class="resource-link" href="${E(url(r.landingUrl))}" target="_blank" rel="noopener noreferrer">${labels.access}<span aria-hidden="true"> ↗</span><span class="sr-only"> — ${E(T(r.title))}</span></a></div>
      <details class="citation-details"><summary>${labels.sources}</summary>
        <dl class="dataset-source-details">
          <div><dt>${labels.authors}</dt><dd>${value(T(r.authors))}</dd></div>
          <div><dt>${labels.doi}</dt><dd>${r.doi?sourceLink('https://doi.org/'+r.doi,r.doi):value('')}</dd></div>
          <div><dt>${w.paper}</dt><dd>${sourceLink(r.articleUrl,w.paper)}</dd></div>
          <div><dt>${labels.files}</dt><dd>${sourceLink(r.downloadUrl,labels.files)}</dd></div>
        </dl>
        <p class="citation-text${citation?'':' citation-unavailable'}">${E(citation||labels.citationMissing)}</p>
        ${citation?`<button class="quiet-button enhancement" type="button" data-copy-citation>${w.copy}</button><span class="copy-status" role="status"></span>`:''}
      </details>
    </article>`;
  }).join('');
  return `<p class="resource-intro">${l==='zh'?'获取团队公开发布的数据集、研究代码与相关资料。':'Explore datasets, research code and resources shared by our team.'}</p><div class="resource-filters data-filters enhancement"><label class="filter-wide">${w.dataSearch}<input id="data-search" type="search" placeholder="${w.dataSearch}"></label><label>${w.year}<select id="data-year"><option value="">${w.allYears}</option>${years.map(y=>`<option>${E(y)}</option>`).join('')}</select></label><label>${w.type}<select id="data-type"><option value="">${w.allTypes}</option>${['dataset','code','tool'].map(k=>`<option value="${k}">${w[k]}</option>`).join('')}</select></label></div><p class="resource-note enhancement" id="data-count" aria-live="polite">${quantity(rows.length,'resources',l)}</p><div class="dataset-list">${cards||`<p class="empty-resource">${w.noData}</p>`}</div><p class="empty-resource" id="data-empty" hidden>${w.noDataMatches}</p><p class="resource-note data-source-note">${w.dataNote}</p><script type="application/json" id="datasets-content">${json({lang:l,rows})}</script>`;
}
return {photoPath,groupPhoto,routeColors,escape,pick,json,url,published,validPoint,dateLabel,dateRange,videoEmbed,words,quantity,renderFieldwork,renderDatasets};
});
