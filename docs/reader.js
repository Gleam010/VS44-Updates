'use strict';
const $=k=>document.getElementById(k),M=window.VS44,P=M.pages,G=M.groups;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let locale=0,key='home',query='',split=55;
const T=(zh,en)=>locale?en:zh,href=(name,lang=locale)=>'#'+(lang?'en':'zh')+'/'+name;
const item=id=>P.find(s=>s.id===id);
const jump=(id,title)=>'<a href="'+href(id)+'">'+(title||esc(item(id).words[locale]))+'</a>';
const ext=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+title+' ↗</a>';

// The player is created only when requested. Ordinary manual visits load no video.
function fileListLink(){
 return '<a class="locationLink" href="'+T('preview-files-zh.html','preview-files-en.html')+'">'+T('查看 35 个技术预览包文件位置对照表','View file locations for all 35 technical previews')+' <span aria-hidden="true">→</span></a>';
}
function installAction(){
 return '<a class="btn pri howPlay" data-howplay href="./vs44-install.mp4" aria-haspopup="dialog"><span aria-hidden="true">▶</span> '+T('看安装视频','Watch installation video')+' <small>7:00</small></a>';
}
function entryPanel(){
 if(!['install','packs'].includes(key))return '';
 const intro=key==='install'
  ? '<div class="entryActions">'+installAction()+'<a class="btn" href="'+esc(M.studio)+'">'+T('下载 Studio','Download Studio')+' ↗</a></div><p>'+T('玩游戏请下载 <b>VS44-Studio.zip</b>。<code>VS44-Source.zip</code> 和 <code>Source code</code> 是源码。','To play, choose <b>VS44-Studio.zip</b>. <code>VS44-Source.zip</code> and <code>Source code</code> contain source files.')+'</p>'
  : '';
 return '<div class="quickStart">'+intro+fileListLink()+'</div>';
}
function previewPolicy(){
 if(!['install','packs'].includes(key))return;
 const p=document.createElement('section');
 p.className='previewRule';
 p.innerHTML='<h2>'+T('技术预览包声明','Technical preview policy')+'</h2><p>'+T("原载具包作者本人或经其认可的其他制作者一旦发布新的适配包或原生支持 VS44 的载具包，我会立即从 GitHub 永久删除该载具对应的技术预览包。今后无论任何情况，我都不会再制作新的技术预览包。","As soon as the original vehicle creator or someone they approve releases a new adapter or a vehicle pack with native VS44 support, I will immediately and permanently remove the corresponding technical preview from GitHub. I will never create another technical preview pack under any circumstances.")+'</p>';
 const article=$('app').querySelector('article');
 const after=article.querySelector('.move');
 if(after)after.before(p);else article.append(p);
}
function openHowTo(event){
 const link=event.target.closest('a[data-howplay]');
 if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!window.HTMLDialogElement)return;
 event.preventDefault();
 const dlg=document.createElement('dialog');
 dlg.id='installationVideo';
 dlg.setAttribute('aria-labelledby','installationTitle');
 const chapters=[["00:00", 0.0, "下载玩家版", "Download Studio"], ["00:48", 48.0, "安装核心", "Install the core"], ["01:21", 81.0, "订阅原车", "Get the vehicle"], ["01:44", 104.0, "技术预览包", "Technical preview"], ["02:36", 156.0, "预览包文件位置", "Preview file locations"], ["02:49", 169.0, "技术预览包声明", "Technical preview policy"], ["03:06", 186.0, "进游戏选车", "Set up a match"], ["04:11", 251.0, "上车与开火", "Aim and fire"], ["04:39", 279.0333, "调整模块", "Edit a module"], ["05:13", 313.0333, "靶场验证", "Test the draft"], ["05:53", 353.0333, "卸载预览包", "Remove preview"], ["06:38", 398.0333, "卸载核心", "Remove the core"]];
 dlg.innerHTML='<div class="howHead"><strong id="installationTitle">'+T('VS44 安装与使用','Installing and using VS44')+'</strong><a href="./vs44-install.mp4">'+T('单独打开视频','Open video file')+' ↗</a><button type="button" aria-label="'+T('关闭','Close')+'">×</button></div><div class="howBody"><video controls playsinline preload="none" aria-label="'+T('中英双语实机教程','Recorded tutorial with Chinese and English captions')+'"></video><div class="howIndex"></div></div>';
 const video=dlg.querySelector('video'),index=dlg.querySelector('.howIndex');
 const play=()=>{video.play().catch(()=>{});};
 const buttons=chapters.map(([stamp,seconds,zh,en])=>{
   const b=document.createElement('button');
   b.type='button'; b.innerHTML='<time>'+stamp+'</time> '+esc(T(zh,en));
   b.onclick=()=>{video.currentTime=seconds;play();};
   index.append(b);return b;
 });
 function update(){
   const now=video.currentTime+0.04;
   buttons.forEach((b,i)=>b.classList.toggle('current',now>=chapters[i][1]&&(!chapters[i+1]||now<chapters[i+1][1])));
 }
 const close=()=>dlg.close();
 dlg.querySelector('.howHead button').onclick=close;
 dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
 window.addEventListener('hashchange',close);
 dlg.addEventListener('close',()=>{
   window.removeEventListener('hashchange',close);
   video.pause();video.removeAttribute('src');video.load();dlg.remove();
 },{once:true});
 video.addEventListener('timeupdate',update);
 document.body.append(dlg);dlg.showModal();video.src=link.href;update();play();
}
$('app').addEventListener('click',openHowTo);

function home(){
 const shortcuts=[['install',T('第一次安装','First installation'),T('安装核心、选载具与步兵配套','Core, vehicles and infantry add-ons')],['zero',T('遇到问题','Troubleshoot'),T('车型为 0、更新停住、找不到车','Missing models, stalled updates and spawns')],['creators',T('载具接入指南','Vehicle integration'),T('装甲、模块、弹药和素材接入','Armor, modules, ammunition and assets')]];
 $('app').innerHTML='<div class="hero"><div><div class="eyebrow">RAVENFIELD &nbsp;/&nbsp; '+T('单机版','SINGLE-PLAYER')+'</div><h1>VS<em>44</em></h1><h2>'+T('载具系统与制作手册','Vehicle system & field guide')+'</h2><p>'+T('第一次安装？从下载 Studio 到进游戏开火，跟着做一遍。','First time? Follow along from downloading Studio to firing your first shot.')+'</p><div class="entryActions">'+installAction()+'<a class="btn" href="'+href('install')+'">'+T('图文安装教程','Step-by-step guide')+' →</a></div><div class="quickRefs">'+fileListLink()+'<a href="#film" id="filmgo">▷ '+T('实机演示','Watch demo')+' · 0:30</a></div><div class="mini">Windows x64　/　VS44 Studio　/　'+P.length+' '+T('篇图文','TOPICS')+'</div></div><div class="model"><div class="compare" id="compare"><img src="media/tiger-modules.png" alt="'+T('虎王内部模块','Tiger II internal modules')+'"><img class="layer" src="media/tiger-armor.png" alt="'+T('虎王装甲分区','Tiger II armor zones')+'"><div class="grip" aria-hidden="true">‹›</div><input type="range" min="0" max="100" id="split" value="'+split+'" aria-label="'+T('拖动对比装甲与模块','Compare armor and modules')+'"></div><div class="compare-bottom"><b>'+T('装甲分区','Armor zones')+'</b><button id="reset">'+T('虎王 · 拖动分界线','Tiger II · Drag to compare')+'</button><b>'+T('内部模块','Modules')+'</b></div></div></div><div class="routes">'+shortcuts.map(([id,n,p],i)=>jump(id,'<span class="num">0'+(i+1)+'</span><i>↗</i><b>'+n+'</b><p>'+p+'</p>')).join('')+'</div><section id="film" class="section media-box"><video id="video" controls playsinline preload="none" poster="media/drive.jpg" src="media/overview.mp4" aria-label="'+T('VS44 单机实战演示，无声','VS44 silent gameplay demo')+'"></video><div><h2>'+T('从弹痕到模块受损','From impact to module damage')+'</h2><p>'+T('观察裙甲脱落、车身弹痕和命中回放，再对照驾驶界面上的模块图标。','Watch side skirts detach, inspect impact marks and follow the replay. Compare the result with the module indicators on the driver’s HUD.')+'</p><div class="action">'+jump('replay')+jump('range')+'</div></div></section>';
 if(item('first-adapter')){
   const entry=document.createElement('a');
   entry.className='start-adapter';entry.href=href('first-adapter');
   entry.textContent=T('没有适配包？自己给载具加配置 →','No adapter? Set up a vehicle yourself →');
   document.querySelector('.hero .row').after(entry);
 }
 const move=()=>{split=Number($('split').value);$('compare').style.setProperty('--split',split+'%');$('split').setAttribute('aria-valuetext',T('装甲覆盖画面 ','Armor covers ')+split+'%')};
 $('split').oninput=move;move();$('reset').onclick=()=>{$('split').value=55;move()};
 $('filmgo').onclick=e=>{e.preventDefault();$('film').scrollIntoView({block:'center'});$('video').play().catch(()=>{$('video').focus()})};
}
function menu(){
 const nav=$('menu'),q=query.trim().toLowerCase(),pos=nav.scrollTop;
 nav.innerHTML=G.map((titles,g)=>{
 const entries=P.filter(p=>p.g===g&&(!q||JSON.stringify([titles,p.words,p.more,p.id,p.steps,p.lessons]).toLowerCase().includes(q)));
 return !entries.length?'':'<details '+(q||g===item(key).g?'open':'')+'><summary>'+esc(titles[locale])+'</summary>'+entries.map(p=>'<a '+(key===p.id?'class="active" aria-current="page"':'')+' href="'+href(p.id)+'">'+esc(p.words[locale])+'</a>').join('')+'</details>'
 }).join('')||'<p>'+T('没有匹配项，试试“模块”或“更新”。','No results. Try “module” or “update”.')+'</p>';
 nav.scrollTop=pos;
 nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{$('rail').classList.remove('opened');$('toggle').setAttribute('aria-expanded','false')});
 const hit=nav.querySelector('a.active');
 if(hit&&!q){const bottom=hit.getBoundingClientRect().bottom-nav.getBoundingClientRect().bottom;if(bottom>0)nav.scrollTop+=bottom+12;const top=hit.getBoundingClientRect().top-nav.getBoundingClientRect().top;if(top<0)nav.scrollTop+=top-12}
}
function topic(p){
 const w=p.words,idx=P.indexOf(p),title=w[locale],note=p.pic[0].includes('game-')?T('游戏内实拍','In-game screenshot'):p.pic[0]==='media/select.png'?T('游戏内队伍设置','In-game team configuration'):p.pic[0].endsWith('.jpg')?T('游戏内画面','Gameplay · Chinese HUD'):T('Studio 实拍 · 部分界面来自较早版本','Studio screenshot · Some images show earlier interfaces');
 const isInstall=key==='install';
 const first=a=>['Before you start','First launch'].includes(a[1]);
 const noteList=items=>items.map(a=>'<section><h3>'+esc(a[locale])+'</h3><p>'+esc(a[locale+2])+'</p></section>').join('');
 const notes=p.more||[];
 const instructions=noteList(isInstall?notes.filter(first):notes);
 const extraNotes=isInstall?noteList(notes.filter(a=>!first(a)).slice().sort((a,b)=>Number(b[1]==='Full installation')-Number(a[1]==='Full installation'))):'';
 let downloads='';
 if(key==='install')downloads=ext(M.release,T('全部发布记录','All releases'));
 if(['updates','changes'].includes(key))downloads=ext(M.studio,T('下载 Studio 正式版','Get the latest stable Studio'))+ext(M.release,T('全部发布记录','All releases'));
 if(['creators','native','assets','reference','changes'].includes(key))downloads+=ext(M.creators,T('下载开发者包','Download creator tools')+' · VS44-Creators.zip')+ext(M.release+'/tag/creators',T('工具发布页','Creator tools release'));
 if(key==='packs'&&M.collection)downloads=ext(M.collection,T('载具与适配包合集','Vehicle collection'));
 if(p.items)downloads=p.items.map(([id,n])=>ext('https://steamcommunity.com/sharedfiles/filedetails/?id='+encodeURIComponent(id),esc(n))).join('');
 if(['install','packs','addons','remove','uninstall','updates','first-adapter'].includes(key)) downloads='<a href="'+T('previews-zh.html','previews-en.html')+'">'+T('技术预览包 · 下载与卸载图解','Technical previews · Download and remove')+' ↗</a>'+downloads;
 if(key==='startup')downloads=ext('https://developer.microsoft.com/microsoft-edge/webview2/','WebView2')+ext('https://dotnet.microsoft.com/download/dotnet-framework/net48','.NET 4.8')+ext('https://github.com/BepInEx/BepInEx/releases/tag/v5.4.23.3','BepInEx 5.4.23.3');
 const prev=P[idx-1],next=P[idx+1];
 $('app').innerHTML='<div class="layout"><aside class="rail" id="rail"><input id="query" type="search" autocomplete="off" aria-label="'+T('搜索','Search')+'" placeholder="'+T('搜索 '+P.length+' 个主题…','Search '+P.length+' topics…')+'"><nav class="toc" id="menu"></nav></aside><article><div class="crumb"><button class="mobile" aria-controls="rail" aria-expanded="false" id="toggle">☰ '+T('目录','Topics')+'</button>'+jump('home','VS44')+'<small>/</small>'+esc(G[p.g][locale])+'<button id="share">'+T('复制链接','Copy link')+'</button></div><h1>'+esc(title)+'</h1>'+entryPanel()+(instructions?'<div class="notes">'+instructions+'</div>':'')+'<p class="lead">'+esc(w[locale+2])+'</p>'+(downloads?'<div class="action">'+downloads+'</div>':'')+(p.altpic?'<div class="alt"><button id="low" class="active">'+T('低倍','Low power')+'</button><button id="high">'+T('高倍','High power')+'</button></div>':'')+'<figure><button id="photo" class="pic '+key+'"><img src="'+esc(p.pic[locale])+'" id="screen" alt="'+esc(title)+'"></button><figcaption><span>'+note+'</span><button id="open">'+T('放大原图','Enlarge')+' ↗</button></figcaption></figure><p class="hint">'+esc(w[locale+4])+'</p>'+(extraNotes?'<div class="notes">'+extraNotes+'</div>':'')+(p.links.length?'<div class="see">'+T('相关主题','Related topics')+'</div><div class="action">'+p.links.map(k=>jump(k)).join('')+'</div>':'')+'<div class="move">'+(prev?jump(prev.id,'<span>← '+T('上一篇','Previous')+'</span>'+esc(prev.words[locale])):'<div></div>')+(next?jump(next.id,'<span>'+T('下一篇','Next')+' →</span>'+esc(next.words[locale])):jump('home',T('返回首页','Home')+' ↑'))+'</div></article></div>';
 $('query').value=query;$('query').oninput=e=>{query=e.target.value;menu()};menu();
 $('toggle').onclick=()=>{const open=$('rail').classList.toggle('opened');$('toggle').setAttribute('aria-expanded',String(open));if(open)$('query').focus()};
 $('share').onclick=async e=>{const t=e.currentTarget,msg=t.textContent;
 const url=location.protocol==='file:'?location.hash:location.href;
 try{await navigator.clipboard.writeText(url);t.textContent=location.protocol==='file:'?T('已复制章节锚点','Anchor copied'):T('已复制','Copied');setTimeout(()=>t.textContent=msg,1900)}catch{window.prompt(msg,url)}};
 if(p.altpic)for(const mode of ['low','high'])$(mode).onclick=()=>{$('screen').src=mode==='low'?p.pic[locale]:p.altpic;for(const name of ['low','high'])$(name).classList.toggle('active',mode===name)};
 const enlarge=(img,title)=>{$('zoomname').textContent=title;$('zoom').src=img.src;$('zoom').alt=title;$('zoom').classList.remove('full');$('actual').textContent='1:1';$('dismiss').setAttribute('aria-label',T('关闭','Close'));$('viewer').showModal();$('zoom').parentElement.scrollTo(0,0)};
 $('open').onclick=$('photo').onclick=()=>enlarge($('screen'),title);
 const hint=document.querySelector('article .hint');
 if(p.steps?.length){
  const strip=document.createElement('div');strip.className='steps';
  p.steps.forEach(([pic,zh,en],i)=>{
   const btn=document.createElement('button');btn.className='pic';const label=T(zh,en);
   const img=new Image();img.src=pic;img.alt=label;btn.append(img);
   btn.onclick=()=>enlarge(img,label);const text=document.createElement('p');text.textContent=(i+1)+'  ·  '+label;
   const fig=document.createElement('figure');fig.append(text,btn);strip.append(fig);
  });hint.before(strip);
 }
 if(p.lessons)walkThrough(p,enlarge,hint);
 if(key==='feedback'){
  const copy=document.createElement('button');copy.className='btn pri';copy.textContent=T('复制模板','Copy template');
  const box=document.createElement('textarea');box.rows=8;box.setAttribute('aria-label',T('反馈模板','Report template'));
  box.value=T('Studio / 核心版本　\n游戏版本　\n原包、适配包 ID　\n车型、座位、弹种　\n复现步骤　\n应有表现　\n实际表现　\n出现频率和附件　','Studio / core build  \nGame version  \nOriginal and adapter IDs  \nVehicle, seat, round  \nSteps  \nExpected  \nObserved  \nFrequency and evidence  ');
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(box.value);copy.textContent=T('已复制','Copied')}catch{box.focus();box.select();copy.textContent=T('按 Ctrl+C','Press Ctrl+C')}};
  hint.before(box,copy);
 }

}

function walkThrough(p, enlarge, hint) {
  const entries=p.lessons;
  const index=lessonIndex(p);
  const current=entries[index], n=index+1;
  const name=a=>a[locale];
  const label=T('步骤','Step');
  const stepLink=i=>href(p.id)+'/'+(i+1);
  const nav=document.createElement('nav');
  nav.className='lesson-nav';
  nav.setAttribute('aria-label',T('给载具加配置的步骤','Vehicle setup steps'));
  nav.innerHTML=entries.map((entry,i)=>'<a href="'+stepLink(i)+'"'+(i===index?' aria-current="step"':'')+'><span>'+String(i+1).padStart(2,'0')+'</span>'+esc(name(entry.title))+'</a>').join('');
  const area=document.createElement('section');
  area.className='lesson';
  const add=(tag,content,cls,parent=area)=>{
    const el=document.createElement(tag);
    if(content)el.textContent=content;
    if(cls)el.className=cls;
    parent.append(el);
    return el;
  };
  const header=add('div',null,'lesson-head');
  add('span',label+' '+n+' / '+entries.length,'',header);
  const progress=add('progress',null,'',header);
  progress.max=entries.length;progress.value=n;
  progress.setAttribute('aria-label',label);
  add('h2',name(current.name));
  for(const [kind,zh,en,captionEn] of current.blocks) {
    const copy=T(zh,en);
    if(kind==='shot') {
      const imageLabel=T(en,captionEn);
      const fig=add('figure',null,'',area);
      const btn=add('button',null,'pic',fig);
      const picture=add('img',null,'',btn);
      picture.alt=imageLabel;
      picture.loading='lazy';
      picture.src=zh.startsWith('_')?'media/'+(locale?'en':'zh')+'-'+zh.slice(1)+'.png':zh.startsWith('media/')?zh:'tiger-'+zh+'.jpg';
      btn.onclick=()=>enlarge(picture,imageLabel);
      const cap=add('figcaption',null,'',fig);
      add('span',imageLabel,'',cap);
      add('button',T('放大','Enlarge')+' ↗','',cap).onclick=btn.onclick;
    } else if(kind==='source') {
      const link=add('a',copy+' ↗','lesson-link');
      link.href='https://steamcommunity.com/sharedfiles/filedetails/?id=3765313618';
      link.rel='noopener noreferrer';link.target='_blank';
    } else if(kind==='path') {
      const box=add('div',null,'lesson-path');
      const inputLabel=add('label',T('输入工坊原包链接或编号','Original Workshop URL or ID'),'',box);
      const input=add('input',null,'',box);
      input.type='text';input.autocomplete='off';input.spellcheck=false;
      input.value='3765313618';input.id='workshop-id';inputLabel.htmlFor=input.id;
      const desc=add('p',copy,'',box);
      const path=add('code',null,'',box);
      const b=add('button',null,'btn',box); b.type='button';
      const message=add('small',null,'',box);message.setAttribute('role','status');
      const refresh=()=>{
        let item=input.value.trim();
        if(!/^[1-9]\d{0,19}$/.test(item)) {
          try {
            const u=new URL(item);
            item=(u.protocol==='https:'&&u.hostname==='steamcommunity.com'&&/^\/(?:sharedfiles|workshop)\/filedetails\/?$/.test(u.pathname))?u.searchParams.get('id'):'';
          }catch{item=''}
        }
        const valid=/^[1-9]\d{0,19}$/.test(item||'');
        input.setAttribute('aria-invalid',String(!valid));
        if(valid)path.textContent='workshop\\content\\636480\\'+item+'\\';
        else path.textContent='';
        path.hidden=desc.hidden=b.hidden=!valid;
        b.textContent=T('复制相对路径','Copy relative path');
        message.textContent=valid?T('请选择 Steam 下载该物品的库。此工具只拼接路径，不读取电脑文件。','Use the Steam library containing the downloaded item. This helper only builds a path. It does not read your files.'):T('请输入数字编号或原包的 Steam 工坊物品链接。','Enter an item number or its Steam Workshop URL.');
      };
      input.oninput=refresh;refresh();
      b.onclick=async()=>{
        try{await navigator.clipboard.writeText(path.textContent);b.textContent=T('已复制','Copied')}
        catch{const r=document.createRange();r.selectNodeContents(path);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);message.textContent=T('已选中路径，按 Ctrl+C 复制。','Path selected. Press Ctrl+C to copy.')}
      };
    } else if(kind==='code')add('code',copy,'lesson-file');
    else add('p',copy,kind==='note'?'lesson-note':'');
  }
  const result=add('div',null,'lesson-result');
  add('b',T('完成标志','Checkpoint'),'',result);
  add('p',name(current.check),'',result);
  const controls=add('div',null,'lesson-advance');
  if(index>0)add('a','← '+name(entries[index-1].title),'btn',controls).href=stepLink(index-1);
  if(n<entries.length)add('a',T('下一步 · ','Next · ')+name(entries[n].title)+' →','btn pri',controls).href=stepLink(n);
  else add('a',T('返回第一步','Back to step 1')+' ↑','btn',controls).href=stepLink(0);
  const figure=document.getElementById('photo').closest('figure');
  figure.replaceWith(nav,area);
  if(index===0)nav.before(hint);else hint.remove();
  const adjacent=document.querySelector('article .move');
  if(adjacent)adjacent.remove();
  document.title=name(current.name)+' · '+p.words[locale]+' · VS44';
}
function lessonIndex(p) {
  const i=Number(location.hash.split('/')[2])-1;
  return Number.isInteger(i)&&i>=0&&i<p.lessons.length?i:0;
}

function draw(){
 let [l,k]=location.hash.slice(1).split('/');if(!['zh','en'].includes(l)){try{l=localStorage.getItem('vs44lang')}catch{}if(!l)l=navigator.language.startsWith('zh')?'zh':'en'}
 locale=l==='en'?1:0;try{localStorage.setItem('vs44lang',l)}catch{}
 key=item(k)?k:'home';if($('viewer').open)$('viewer').close();
 if(key==='home')query='';
 document.documentElement.lang=T('zh-CN','en');
 document.title=(key==='home'?T('载具系统与制作手册','Vehicle system & field guide'):item(key).words[locale])+' · VS44';
 $('brand').href=href('home');$('zh').href=href(key,0);$('en').href=href(key,1);
 if(item(key)?.lessons){
   const suffix='/'+(lessonIndex(item(key))+1);
   $('zh').href+=suffix;$('en').href+=suffix;
 }$('zh').className=T('active','');$('en').className=T('','active');
 const g=key==='home'?-1:item(key).g,idx=g<0?0:g===3?2:g>=4&&g<=7?3:g===8?4:1;
 $('tabs').innerHTML=[['home',T('主页','Home')],['install',T('安装教程','Install')],['zero',T('排错','Help')],['creators',T('制作者','Creators')],['changes',T('版本','Releases')]].map(([k,t],i)=>'<a href="'+href(k)+'" '+(idx===i?'class="active"':'')+'>'+t+'</a>').join('');
 $('tabs').onclick=()=>{query='';if($('query')){$('query').value='';menu();$('rail').classList.remove('opened');$('toggle').setAttribute('aria-expanded','false')}};
 if(key==='home')home();else if(!(key==='creators' && window.renderVS44Integration && window.renderVS44Integration())) topic(item(key));
 previewPolicy();
 const guide=locale?M.enGuide:M.zhGuide;
 const support='<div class="row" style="flex-basis:100%;justify-content:space-between">'+
   '<span>'+T('VS44、制作工具和公开接口都免费。喜欢这个项目，欢迎自愿赞助。','VS44, its creator tools and the public API are free. Tips are entirely optional.')+'</span>'+
   '<div class="action">'+ext('https://ifdian.net/a/Gleam010',T('爱发电','Afdian'))+ext('https://ko-fi.com/gleam010','Ko-fi')+'</div></div>';
 $('foot').innerHTML='<span>VS44 &nbsp; / &nbsp; '+T('Ravenfield 单机版','Ravenfield single-player')+'</span>'+jump('terms')+(guide?ext(guide,T('Steam 指南','Steam guide')):'')+ext(M.release,'GitHub Releases')+ext(M.studio,T('源码 · VS44-Source.zip','Source · VS44-Source.zip'))+support;
 window.scrollTo(0,0)
}
$('dismiss').onclick=()=>$('viewer').close();
$('zoom').onclick=$('actual').onclick=()=>{$('actual').textContent=$('zoom').classList.toggle('full')?T('适应','Fit'):'1:1'};
window.addEventListener('hashchange',draw);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('rail')){$('rail').classList.remove('opened');$('toggle').setAttribute('aria-expanded','false')}});draw();
