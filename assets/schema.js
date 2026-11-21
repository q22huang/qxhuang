(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SiteSchema=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const f=(key,label,type='bi',extra={})=>({key,label,type,...extra});
  const sections=[
    {key:'profile',label:'基本资料',single:true,fields:[f('name','姓名','bi',{required:true}),f('title','职务'),f('school','学院'),f('faculty','学部'),f('university','学校'),f('location','所在地'),f('email','邮箱（使用 [at] 显示）','email',{required:true}),f('universityUrl','学校网址','url'),f('source','学校个人主页链接','biurl'),f('orcid','ORCID 链接','url'),f('researchGate','ResearchGate 链接','url',{optional:true}),f('googleScholar','Google Scholar 链接','url',{optional:true})]},
    {key:'about',label:'简介与招生',single:true,fields:[f('introduction','个人简介','bi',{multiline:true,required:true}),f('methods','研究方法','bi',{multiline:true}),f('recruitment','招生说明','bi',{multiline:true})]},
    {key:'interests',label:'研究方向',fields:[f('title','方向名称','bi',{required:true}),f('text','研究说明','bi',{multiline:true})]},
    {key:'appointments',label:'工作经历',fields:[f('date','起止时间'),f('title','职务','bi',{required:true}),f('place','工作单位')]},
    {key:'education',label:'教育经历',fields:[f('date','起止时间'),f('title','学位与专业','bi',{required:true}),f('place','学校与院系')]},
    {key:'publications',label:'论文',fields:[f('title','论文标题','bi',{multiline:true,required:true}),f('authors','作者','bi',{multiline:true,required:true}),f('journal','期刊、卷期及页码','bi',{required:true}),f('year','年份','number',{required:true}),f('role','作者类别','select',{options:[['first','第一／共同第一／通讯作者'],['other','其他合作论文']]}),f('language','原论文语言','select',{options:[['English','英文'],['Chinese','中文']]}),f('doi','DOI（如 10.1038/xxxxx）','text'),f('original','原始引文（可选）','textarea')]},
    {key:'projects',label:'科研项目',fields:[f('title','项目名称','bi',{multiline:true,required:true}),f('date','起止时间'),f('role','承担角色','select',{options:[['pi','主持'],['core','项目骨干'],['participant','参与']]}),f('funder','资助机构与项目类别'),f('grant','项目编号','text')]},
    {key:'books',label:'著作与章节',fields:[f('title','书名或章节标题','bi',{required:true}),f('authors','作者或译者','bi',{multiline:true}),f('publisher','出版社或报告名称'),f('year','年份','number',{required:true}),f('note','参与说明'),f('language','著作语言','select',{options:[['English','英文'],['Chinese','中文']]}),f('doi','DOI（可选）','text'),f('original','原始引文（可选）','textarea')]},
    {key:'courses',label:'教学课程',fields:[f('title','课程名称','bi',{required:true}),f('level','课程层次','select',{options:[['undergraduate','本科生'],['graduate','研究生']]}),f('date','承担时间')]},
    {key:'service',label:'学术服务',fields:[f('organization','学术组织或期刊','bi',{required:true}),f('role','任职或服务角色')]},
    {key:'honors',label:'荣誉奖项',fields:[f('title','奖项名称','bi',{required:true}),f('year','年份','number',{required:true}),f('organization','授奖单位或说明')]},
    {key:'students',label:'学生与校友',help:'博士在读时选择“在读”，英文页面显示 Ph.D. candidate；毕业后可改为“已毕业”。年份为入学年份。',fields:[f('text','姓名与指导说明','bi',{required:true,multiline:true}),f('year','入学年份','number',{required:true}),f('group','培养层次','select',{options:[['doctoral','博士研究生'],['masters','硕士研究生'],['undergraduate','本科生']]}),f('status','在读状态','select',{optional:true,default:'unspecified',options:[['unspecified','未标注'],['current','在读'],['alumni','已毕业']]})]},
    {key:'studentAwards',label:'学生培养成果',fields:[f('title','成果或奖项','bi',{required:true,multiline:true}),f('year','年份','number',{required:true}),f('people','获奖学生')]},
    {key:'intellectualProperty',label:'知识产权',fields:[f('title','成果名称','bi',{required:true}),f('type','类别','select',{options:[['patent','专利'],['software','软件著作权']]}),f('reference','专利／登记号','text'),f('people','发明人或开发者'),f('owner','权利人'),f('date','授权或完成时间')]},

    {key:'fieldTrips',label:'调研行程与地图',help:'每次调研单独建一条记录。同一次行程中的站点依次连线，不同调研互不连线。日期可只填写月份，例如 2026-08。选择“公开展示”后显示在网站上。',fields:[f('visibility','展示状态','select',{options:[['draft','草稿（暂不展示）'],['published','公开展示']]}),f('title','行程标题','bi',{required:true}),f('startDate','开始日期（YYYY-MM 或 YYYY-MM-DD）','partialDate',{required:true}),f('endDate','结束日期（可选）','partialDate'),f('region','所在地区'),f('summary','调研介绍','bi',{multiline:true}),f('participants','参加人员（可选）'),f('stops','行程站点','route',{required:true})]},
    {key:'fieldVideos',label:'调研视频',help:'视频留空时保留为草稿。填写 Bilibili / YouTube 完整观看链接，或可公开访问的 MP4 / WebM 地址；其他平台可选择“外部链接”。视频不会自动播放。',fields:[f('visibility','展示状态','select',{options:[['draft','草稿（暂不展示）'],['published','公开展示']]}),f('title','视频标题','bi',{required:true}),f('tripId','关联调研行程','trip'),f('date','视频日期（可选）','partialDate'),f('description','视频简介','bi',{multiline:true}),f('type','视频来源','select',{options:[['link','外部链接'],['bilibili','Bilibili'],['youtube','YouTube'],['mp4','MP4 / WebM 直链']]}),f('url','视频网址','url',{required:true}),f('linkLabel','观看链接按钮文字（可选）','bi',{optional:true}),f('downloadUrl','高清版本下载链接（可选）','url',{optional:true}),f('downloadLabel','高清下载按钮文字（可选）','bi',{optional:true}),f('poster','封面图片网址（可选）','url')]},
    {key:'datasets',label:'数据资源',help:'填写 DOI 或原始仓库地址，访客可直接访问数据。资源可以是数据集、代码或工具。文件链接、引用、许可等未确定的内容可留空，以原始仓库说明为准。',fields:[f('visibility','展示状态','select',{options:[['draft','草稿（暂不展示）'],['published','公开展示']]}),f('title','资源名称','bi',{required:true}),f('summary','资源介绍','bi',{multiline:true,required:true}),f('year','发布／更新年份','number',{allowBlank:true}),f('type','资源类型','select',{options:[['dataset','数据集'],['code','代码'],['tool','工具']]}),f('authors','作者（可选）'),f('repository','发布平台（例如 GitHub / Zenodo）','text'),f('landingUrl','仓库／数据发布页网址','url',{required:true}),f('downloadUrl','数据文件／下载页网址（可选）','url'),f('doi','数据 DOI（可选，仅填 10.xxxx/xxx）','text'),f('articleUrl','相关论文网址（可选）','url'),f('spatialExtent','空间范围'),f('temporalCoverage','时间范围'),f('format','数据格式（如 Shapefile / GeoTIFF）','text'),f('resolution','空间分辨率'),f('version','数据版本（可选）','text'),f('license','使用许可（可选）'),f('citation','引用信息（可选）','bi',{multiline:true})]},
    {key:'customSections',label:'自定义内容',help:'可在任一页面末尾添加新栏目，例如学术动态、资源链接说明或新的研究介绍。正文使用纯文本，空行会分成段落。',fields:[f('page','放在哪个页面','select',{options:[['index','个人简介'],['research','研究项目'],['publications','论文著作'],['teaching','教学招生'],['service','学术服务'],['group','学生培养'],['fieldwork','调研足迹'],['data','数据资源']]}),f('title','栏目标题','bi',{required:true}),f('body','正文','bi',{multiline:true,required:true})]}
  ];
  const isBi=type=>type==='bi'||type==='biurl';

  const freshStop=()=>({name:{zh:'',en:''},date:'',lat:'',lng:'',note:{zh:'',en:''},approximate:false});
  function fresh(section){const item={id:section.key+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)};for(const f of section.fields)item[f.key]=isBi(f.type)?{zh:'',en:''}:f.type==='route'?[]:f.type==='checkbox'?false:f.type==='number'?new Date().getFullYear():f.type==='select'?f.options[0][0]:'';return item;}
  function prepare(input){const d=JSON.parse(JSON.stringify(input));if(d&&typeof d==='object'&&!Array.isArray(d))for(const key of ['fieldTrips','fieldVideos','datasets'])if(d[key]===undefined)d[key]=[];return d;}
  const isDate=v=>{const m=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(v);if(!m||+m[1]<1000||+m[1]>3000||+m[2]<1||+m[2]>12)return false;return !m[3]||(+m[3]>=1&&+m[3]<=new Date(Date.UTC(+m[1],+m[2],0)).getUTCDate());};
  const isUrl=v=>{try{return ['https:','http:'].includes(new URL(v).protocol);}catch{return false;}};
  const bi=v=>v&&typeof v==='object'&&typeof v.zh==='string'&&typeof v.en==='string';
  function validate(input,mode='publish'){
    const errors=[];if(!input||input.version!==1||input.siteId!=='qingxu-huang-academic')return ['不是本主页的内容备份文件（version / siteId 不匹配）。'];
    const d=prepare(input);
    for(const s of sections){
      const value=d[s.key];if(s.single?(!value||Array.isArray(value)||typeof value!=='object'):!Array.isArray(value)){errors.push(s.label+'：资料格式不正确');continue;}
      const rows=s.single?[value]:value;if(rows.length>3000){errors.push(s.label+'：条目过多');continue;}
      rows.forEach((row,i)=>{
        const prefix=s.label+(s.single?'':'第 '+(i+1)+' 条');if(!row||Array.isArray(row)||typeof row!=='object'){errors.push(prefix+'：条目格式不正确');return;}
        const strict=mode==='publish'&&(!s.fields.some(f=>f.key==='visibility')||row.visibility==='published');
        if(!s.single&&!/^[a-zA-Z0-9_-]+$/.test(row.id||''))errors.push(prefix+'：缺少有效的条目编号');
        for(const f of s.fields){
          const v=row[f.key],fail=msg=>errors.push(prefix+' / '+f.label+'：'+msg);if(f.optional&&v===undefined)continue;
          if(isBi(f.type)){
            if(!bi(v)){fail('须包含中英文字段');continue;}
            if(strict&&f.required&&!v.zh.trim()&&!v.en.trim())fail('至少填写一种语言');
            if(strict&&f.type==='biurl')for(const lang of ['zh','en'])if(v[lang]&&!isUrl(v[lang]))fail('网址须以 https:// 或 http:// 开头');
          }else if(f.type==='route'){
            if(!Array.isArray(v)||v.length>300){fail('须为不超过 300 个站点的列表');continue;}
            if(strict&&f.required&&!v.length)fail('至少添加一个站点');
            v.forEach((p,j)=>{const bad=msg=>fail('站点 '+(j+1)+' '+msg);if(!p||!bi(p.name)||!bi(p.note)||typeof p.date!=='string'||typeof p.approximate!=='boolean'){bad('格式不正确');return;}
              if(strict&&(!p.name.zh.trim()&&!p.name.en.trim()))bad('须填写地点名称');
              if(strict&&(!(typeof p.lat==='number'&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90)||!(typeof p.lng==='number'&&Number.isFinite(p.lng)&&Math.abs(p.lng)<=180)))bad('经纬度无效（纬度 −90 至 90，经度 −180 至 180）');
              if(strict&&p.date&&!isDate(p.date))bad('日期须为 YYYY-MM 或 YYYY-MM-DD');
            });
          }else if(f.type==='number'){
            if(f.allowBlank&&v==='')continue;
            if(strict&&(!Number.isInteger(Number(v))||Number(v)<1000||Number(v)>3000))fail('请填写四位年份');
          }else if(f.type==='select'){
            if(!f.options.some(o=>o[0]===v))fail('选项无效');
          }else if(f.type==='checkbox'){
            if(typeof v!=='boolean')fail('应为是／否');
          }else{
            if(typeof v!=='string'){fail('须为文本');continue;}
            if(strict&&f.required&&!v.trim())fail('不能为空');
            if(strict&&f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim().replace(/\s*\[at\]\s*/gi,'@')))fail('邮箱格式不正确');
            if(strict&&f.type==='url'&&v&&!isUrl(v))fail('网址格式不正确');
            if(strict&&f.type==='partialDate'&&v&&!isDate(v))fail('请填写有效的 YYYY-MM 或 YYYY-MM-DD 日期');
            if(strict&&f.key==='doi'&&v&&!/^10\.\d{4,9}\/\S+$/.test(v))fail('应以 10. 开头，不包含网址前缀或空格');
            if(strict&&f.type==='trip'&&v&&!(Array.isArray(d.fieldTrips)&&d.fieldTrips.some(t=>t.id===v&&t.visibility==='published')))fail('关联行程不存在或尚未公开，请选择有效行程或取消关联');
          }
        }
        if(strict&&s.key==='fieldTrips'&&row.endDate&&row.endDate<row.startDate&&row.endDate.slice(0,7)!==row.startDate.slice(0,7))errors.push(prefix+'：结束日期不能早于开始日期');
        if(strict&&s.key==='fieldTrips'&&row.endDate?.length===10&&row.startDate?.length===10&&row.endDate<row.startDate)errors.push(prefix+'：结束日期不能早于开始日期');
      });
      if(!s.single&&new Set(rows.map(r=>r?.id)).size!==rows.length)errors.push(s.label+'：条目编号重复');
    }
    if(d.photo&&(!['image/jpeg','image/png','image/webp'].includes(d.photo.mime)||typeof d.photo.base64!=='string'||!/^[a-zA-Z0-9+/]*={0,2}$/.test(d.photo.base64)))errors.push('照片数据格式不正确');
    return errors;
  }
  return {sections,isBi,fresh,freshStop,prepare,validate,isDate};
});
