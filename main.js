'use strict';
const one=(s,p=document)=>p.querySelector(s);
const all=(s,p=document)=>[...p.querySelectorAll(s)];
const content={
  cell:{image:'cell',zh:[
    '为什么是虾青素？',
    '虾青素是一种橙红色的类胡萝卜素。我的硕士研究想回答一个问题：能不能让大肠杆菌在合成这种色素时，既积累得多，又得到更高比例的目标产物？',
    '我最初关心的是酶。催化相邻反应的两种酶在细胞里离得有多近？换一种来源的酶，产物组成会怎样变化？到了发酵罐旁，一个意想不到的问题出现了。',
    '50 L','在多轮 5 L 和 10 L 发酵的基础上，课题正在向 50 L 放大。',
    '放大时，我发现上清液里也能检测到虾青素。如果只分析收集到的菌体，就可能少算一部分产物。至于色素通过什么途径进入上清，仍是我在追问的问题。'
  ],en:[
    'Why astaxanthin?',
    'Astaxanthin is a red-orange carotenoid. For my master’s research, I’m asking whether E. coli can accumulate more astaxanthin while producing a higher proportion of the form we want.',
    'I started with the enzymes. How close together are the ones that catalyze consecutive reactions inside the cell? How does switching to an enzyme from a different source change the mix of products? When I moved to a bioreactor, an unexpected question came up.',
    '50 L','After several runs in 5 L and 10 L bioreactors, we’re now scaling up to 50 L.',
    'I also found astaxanthin in the supernatant, the liquid left after I collected the cells. If I measured only the pigment in the cells, I could underestimate the total. I’m still trying to understand how the pigment got there.'
  ]},
};
const chart=[
 {values:[12.20,10.07],max:14,zh:['虾青素滴度 · mg/L','按发酵液体积计算，单支架组每升多产 2.13 mg。'],en:['Astaxanthin titer · mg/L','The single-scaffold strain produced 2.13 mg more per liter.']},
 {values:[9.71,12.55],max:14,zh:['单位菌体干重虾青素含量 · mg/g DCW','按菌体干重计算，双支架组每克多积累 2.84 mg。'],en:['Astaxanthin content · mg/g dry cell weight','The dual-scaffold strain accumulated 2.84 mg more per gram.']},
 {values:[3.92,2.51],max:4.5,zh:['菌液光密度 · OD₆₀₀','单支架组菌液的光密度更高，两个组的生物量有差异。'],en:['Optical density · OD₆₀₀','The single-scaffold culture had a higher optical density, suggesting greater biomass.']}
];
const menu=one('#menu'),nav=one('#nav'),detail=one('#detail');
const localizable=all('[data-en]').map(el=>[el,el.innerHTML]);
const labels=[
 [one('.share-close'),'关闭','Close'],[one('.prev'),'上一张','Previous image'],[one('.forward'),'下一张','Next image'],
 [one('.dismiss'),'关闭','Close'],[one('.magnify'),'放大','Zoom in'],
 [nav,'主导航','Main navigation'],[menu,'菜单','Menu'],[one('#copy-mail'),'复制邮箱','Copy email address'],
 [one('.close'),'关闭','Close'],[one('.switches'),'切换实验比较指标','Compare measurements'],
 [one('.film'),'图像缩略图','Image thumbnails']
];
let lang='zh',current=0,copyTimer;
const say=(zh,en)=>lang==='zh'?zh:en;
function draw(index,animate=false){
 current=index;
 const selected=chart[index];
 all('[data-metric]').forEach((e,i)=>e.setAttribute('aria-pressed',String(i===index)));
 one('#measure').textContent=selected[lang][0];
 one('#reading').textContent=selected[lang][1];
 all('.pair').forEach((pair,i)=>{
   const value=one('.value',pair);
   const exact=selected.values[i].toFixed(2);
   interpolate(value,animate?Number(value.textContent):Number(exact),selected.values[i],2);
   one('.for-reader',pair).textContent=exact;
   pair.title=one('span',pair).textContent+' · '+selected[lang][0]+' · '+exact;
   pair.tabIndex=0;
   one('.track i',pair).style.width=selected.values[i]*100/selected.max+'%';
 });
}
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)
}
const titleZh=document.title,description=one('meta[name="description"]'),descZh=description.content;
function translate(target){
 lang=target;
 updateAddress();
 document.documentElement.lang=say('zh-CN','en');
 document.title=say(titleZh,'Zhiyu Zhang · Synthetic Biology and Metabolic Engineering | UCAS');
 description.content=say(descZh,'Zhiyu Zhang is a master’s student at the University of Chinese Academy of Sciences. His research focuses on astaxanthin production in E. coli, enzyme assembly and fermentation scale-up.');
 one('link[rel=canonical]').href=publicURL;
 one('meta[property="og:url"]').content=publicURL;
 one('meta[property="og:locale"]').content=say('zh_CN','en_US');
 one('meta[property="og:locale:alternate"]').content=say('en_US','zh_CN');
 one('meta[property="og:image:alt"]').content=say('张志宇 Zhiyu Zhang · 个人主页','Zhiyu Zhang’s profile card with QR code');
 one('.cardlink[download]').href=say('zhiyu-zhang.vcf?v='+document.documentElement.dataset.build,'zhiyu-zhang-en.vcf?v='+document.documentElement.dataset.build);
 const imageUrl=say('profile.jpg?v='+document.documentElement.dataset.build,'profile-en.jpg?v='+document.documentElement.dataset.build);
 one('#share-pane img').dataset.src=imageUrl;
 one('meta[property="og:image"]').content=new URL(imageUrl,baseURL).href;
 one('#share-pane [download]').href=imageUrl;
 one('#share-pane [download]').download=say('Zhiyu-Zhang.jpg','Zhiyu-Zhang-EN.jpg');
 all('[data-hint]').forEach(el=>{
   if(lang==='zh')el.title=el.dataset.hint;
   else el.removeAttribute('title')
 });
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 one('.microbe').alt=say('虾青素细胞工厂概念图，一株橙红色的大肠杆菌','An orange-red E. coli cell illustrating microbial astaxanthin production');
 all('[data-alt-en]').forEach(e=>{e.dataset.altZh=e.dataset.altZh||e.alt;e.alt=say(e.dataset.altZh,e.dataset.altEn)});
 localizable.forEach(([e,zh])=>e.innerHTML=say(zh,e.dataset.en));
 labels.forEach(([e,zh,en])=>e.setAttribute('aria-label',say(zh,en)));
 all('.cv').forEach(a=>{
   a.href=say('zhiyu-zhang-cn.pdf?v='+document.documentElement.dataset.build,'zhiyu-zhang-en.pdf?v='+document.documentElement.dataset.build);
   a.download=say('张志宇-科研简历.pdf','Zhiyu-Zhang-CV.pdf');
 });
 one('.email span').textContent='';one('.share-status').textContent='';
 draw(current);updateNav();
}
function showPanel(panel,opener){
 if(typeof panel.showModal==='function'){
   panel.showModal()
 }else{
   panel.classList.add('legacy');
   panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
   panel.setAttribute('open','');
   panel.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();hidePanel(panel);return}
    if(e.key!=='Tab')return;
    const links=all('a[href],button:not([disabled]),input',panel).filter(el=>el.getClientRects().length);
    const first=links[0],last=links[links.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   }
 }
 panel.scrollTop=0;
 document.documentElement.classList.add('modal-open');
 panel.onclose=()=>{
   document.documentElement.classList.remove('modal-open');
   if(opener)opener.focus({preventScroll:true})
 }
}
function hidePanel(panel){
 if(panel.close)panel.close();
 else{panel.removeAttribute('open');panel.onclose()}
}

function story(key){
 const data=content[key],body=data[lang],stage=one('.stage'),area=one('.story-copy');
 stage.className='stage '+data.image;
 stage.innerHTML='<small>'+say('研究示意图','Illustration')+'</small>';
 area.innerHTML='<h2 id="dialog-title"></h2><p></p><p></p><div class="fact"><strong></strong><span></span></div><p></p><button type="button" class="next"></button>';
 all('h2,p,strong,span',area).forEach((e,i)=>e.textContent=body[i]);
 const next=one('.next',area);
 next.textContent=say('查看研究工作','Explore the research');
 next.onclick=()=>{closeStory();location.hash='research';one('#research').scrollIntoView({block:'start'})};
 if(!detail.open)showPanel(detail,one('[data-key]'))
 detail.scrollTop=0;one('.close').focus({preventScroll:true});
}
const anchors=all('nav a').map(a=>[a,one(a.hash)]);
let queued=false;
function updateNav(){
 queued=false;
 let id='#home';
 const complete=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));one('.reading').style.transform='scaleX('+complete+')';
 const y=one('#mast').getBoundingClientRect().bottom+Math.min(innerHeight*.24,180);
 anchors.forEach(([a,section])=>{if(section.getBoundingClientRect().top<=y)id=a.hash});
 if(complete>.999)id='#contact';
 const mail=one('.actions .mail');
 if(id==='#contact')mail.setAttribute('aria-current','location');else mail.removeAttribute('aria-current');
 one('#nav-line').hidden=id==='#contact';
 const timeline=one('.timeline');
 const bounds=timeline.getBoundingClientRect();
 if(bounds.height)timeline.style.setProperty('--progress',Math.max(0,Math.min(1,(innerHeight*.76-bounds.top)/bounds.height)));
 anchors.forEach(([a])=>{
   a.classList.toggle('active',a.hash===id);
   if(a.hash===id){a.setAttribute('aria-current','location');const line=one('#nav-line');line.style.transform='translateX('+a.offsetLeft+'px)';line.style.width=a.offsetWidth+'px'}else a.removeAttribute('aria-current');
 });
}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
menu.onclick=()=>{
  const opening=!nav.classList.contains('open');
  setMenu(opening);
  if(opening)one('a[aria-current]',nav)?.focus({preventScroll:true})
};
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))setMenu(false)});
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateNav)}},{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>805)setMenu(false);updateNav()});
function changeLanguage(next){
 if(next===lang)return;
 const offset=one('#mast').getBoundingClientRect().bottom;
 const header=all('section,footer').find(x=>Math.abs(x.getBoundingClientRect().top-offset)<42);
 const nearby=all('section,footer,.note-text,.topic,details,.record,.register li,.moment,.life-intro,p,summary,.data-view').filter(el=>{
  const r=el.getBoundingClientRect();return r.width&&r.top<=offset+80&&r.bottom>=offset+80;
 });
 const pin=header||nearby[nearby.length-1]||anchors.find(([el])=>el.getAttribute('aria-current'))?.[1]||one('#home');
 const top=pin.getBoundingClientRect().top;
 const begin=scrollY<10;
 translate(next);
 if(location.protocol.startsWith('http')){
   const here=new URL(location.href);
   if(next==='en')here.searchParams.set('lang','en');
   else here.searchParams.delete('lang');
   history.replaceState(history.state,'',here.href)
 }
 try{localStorage.setItem('zz-language',lang)}catch{}
 const move=()=>{
  const target=scrollY+pin.getBoundingClientRect().top-top;
  window.scrollTo({top:begin?0:target,behavior:'instant'});updateNav()
 };
 move();requestAnimationFrame(move)
}
all('[data-lang]').forEach(b=>b.onclick=()=>changeLanguage(b.dataset.lang));
/* Study links and motion. */
const smallLayout=matchMedia('(max-width:805px)');
const subjects=all('.topic'),illustrations=one('.illustrations');
const slugs={assembly:'assembly',enzyme:'enzyme',scale:'fermenter'};
const findTopic=hash=>subjects.find(t=>{
 const key=t.id.slice(6);
 return ['#'+slugs[key],'#'+t.id,'#data-'+key].includes(hash)
});
const smooth=()=>reduceMotion.matches||document.documentElement.dataset.motion==='paused'?'instant':'smooth';
function highlight(key){
 illustrations.dataset.selection=key;
 all('[data-plate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plate===key)));
 all('[data-caption]').forEach(s=>s.hidden=s.dataset.caption!==key);
}
function selectTopic(topic){
 subjects.forEach(t=>t.open=t===topic);
 highlight(topic?topic.id.slice(6):'');
}
function placeTopic(topic,behavior){
 const head=one('#mast').getBoundingClientRect().bottom;
 const top=topic.getBoundingClientRect().top;
 const first=one('.research-body').getBoundingClientRect().top;
 const pos=smallLayout.matches?top:Math.max(first,top-30);
 window.scrollTo({top:scrollY+pos-head-15,behavior});
 updateNav()
}
function chooseTopic(topic,jump=false){
 const was=one('.topic[open]');
 const next=jump||was!==topic?topic:null;
 const old=topic.getBoundingClientRect().top;
 selectTopic(next);
 const hash=next?'#'+slugs[next.id.slice(6)]:'#research';
 if(hash!==location.hash)history.pushState({selected:next?.id||''},'',hash);
 const top=topic.getBoundingClientRect().top;
 if(next){
  if(jump||smallLayout.matches||top<one('#mast').offsetHeight||top>innerHeight*.55){
   placeTopic(topic,Math.abs(old-top)>90?'instant':smooth())
  }
  }else if(smallLayout.matches){
  const head=one('#mast').getBoundingClientRect().bottom;
  window.scrollTo({top:scrollY+one('#research').getBoundingClientRect().top-head,behavior:smooth()});
 }else if(top<one('#mast').offsetHeight)placeTopic(topic,'instant');
 updateNav()
}
subjects.forEach(t=>one('summary',t).onclick=e=>{e.preventDefault();chooseTopic(t)});
all('[data-plate]').forEach(b=>b.onclick=()=>chooseTopic(one('#topic-'+b.dataset.plate),true));
all('[data-jump]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const t=findTopic(a.hash);
 chooseTopic(t,true);one('summary',t).focus({preventScroll:true})
});
all('[data-evidence]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const data=one(a.hash);
 if(location.hash!==a.hash)history.pushState({},'',a.hash);
 data.focus({preventScroll:true});
 data.scrollIntoView({block:smallLayout.matches?'start':'center',behavior:smooth()});
});
all('.copy-topic').forEach(b=>b.onclick=async()=>{
 const url=publicURL+'#'+slugs[b.dataset.topic],r=b.nextElementSibling;
 clearTimeout(b.timer);
 try{await navigator.clipboard.writeText(url);r.textContent=say('已复制','Copied')}
 catch{
  const field=document.createElement('input');field.value=url;field.readOnly=true;
  field.setAttribute('aria-label',say('研究链接','Study link'));
  r.replaceChildren(field);field.focus();field.select();field.setSelectionRange(0,url.length);
  try{if(document.execCommand('copy')){r.textContent=say('已复制','Copied');b.focus({preventScroll:true})}else return}catch{return}
 }
 b.timer=setTimeout(()=>r.textContent='',3000)
});
function followHash(e){
 // Back from an image must reveal the thumbnail, even when the underlying URL is a research link.
 if(e&&/^#(?:life|recognition)\//.test(new URL(e.oldURL).hash))return;
 const target=findTopic(location.hash);
 if(target){
  selectTopic(target);
  if(location.hash.startsWith('#data-'))one(location.hash).scrollIntoView({block:smallLayout.matches?'start':'center',behavior:'instant'});
  else placeTopic(target,'instant')
 }else if(location.hash==='#research'||!location.hash||location.hash==='#home'){
  selectTopic(smallLayout.matches||history.state?.selected===''?null:subjects[0])
 }else if(!e&&smallLayout.matches)selectTopic(null);
 updateNav()
}
window.addEventListener('hashchange',followHash);
function initRoute(){
 const arrival=document.documentElement.dataset.arrival;
 let state;
 if(arrival)try{
  state=JSON.parse(sessionStorage.getItem('zz-return'));
  sessionStorage.removeItem('zz-return')
 }catch{}
 if(state&&state.marker===arrival&&state.hash===location.hash&&state.timeline?.length){
  selectTopic(subjects.find(t=>t.id===state.topic));
  all('.timeline details').forEach((d,i)=>d.open=state.timeline[i]??d.open);
  draw(Number(state.metric)||0);
  window.scrollTo({top:state.y,behavior:'instant'});
  updateNav()
 }else followHash();
 routeImage()
}
all('.timeline details').forEach(el=>el.addEventListener('toggle',updateNav));
const book=one('.folio'),front=one('.papers img:last-child');
let previewTimer;
function preview(el){
 clearTimeout(previewTimer);
 if(!el){front.src=book.href;book.classList.remove('viewing');return}
 previewTimer=setTimeout(()=>{front.src=el.dataset.thumb;book.classList.add('viewing')},95)
}
all('[data-set="awards"]').forEach(el=>{
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview(el)});
 el.addEventListener('focus',()=>preview(el));
 el.addEventListener('blur',()=>preview(null));
 el.addEventListener('pointerleave',()=>preview(null))
});
const shareButton=one('.share'),card=one('#share-pane'),permalink=one('.permalink'),systemShare=one('.send-card');
const baseURL=location.protocol==='https:'?location.origin+'/':'https://realzzy1.github.io/';
let publicURL=baseURL;
function updateAddress(){
 publicURL=baseURL+(lang==='en'?'?lang=en':'');
 permalink.href=publicURL;
 permalink.textContent=publicURL.replace('https://','').replace(/\/$/,'');
}
const message=one('.copied',card);

shareButton.hidden=false;
systemShare.hidden=typeof navigator.share!=='function';
function closeCard(){
 hidePanel(card)
}
shareButton.onclick=()=>{
 message.textContent='';
 const image=one('img',card);image.src=image.dataset.src;
 showPanel(card,shareButton);
 one('.share-close').focus({preventScroll:true})
};
one('.share-close').onclick=closeCard;
card.addEventListener('click',e=>{if(e.target!==card)return;
 const r=card.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCard()});
one('.copy-url').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(publicURL);
  message.textContent=say('主页链接已复制','Profile link copied')
 }catch{
  const field=document.createElement('input');
  field.readOnly=true;field.value=publicURL;field.className='copy-field';
  field.setAttribute('aria-label',say('完整主页链接','Full website address'));
  message.textContent='';message.appendChild(field);field.focus({preventScroll:true});
  field.select();field.setSelectionRange(0,field.value.length);
  try{if(document.execCommand('copy')){message.textContent=say('主页链接已复制','Profile link copied');one('.copy-url').focus({preventScroll:true});return}}catch{}
  message.append(say('已选中网址，请手动复制。','Copy the selected link.'))
 }
};
systemShare.onclick=async()=>{
 try{await navigator.share({title:document.title,url:publicURL})}
 catch(e){if(e.name!=='AbortError')message.textContent=say('可复制链接或保存名片。','Copy the link or save the card.')}
};

all('[data-metric]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.metric),true));
all('[data-key]').forEach(b=>b.onclick=()=>story(b.dataset.key));
function closeStory(){hidePanel(detail)}
one('.close').onclick=closeStory;
detail.addEventListener('click',e=>{if(e.target===detail)closeStory()});
one('#copy-mail').onclick=async()=>{
 const mail=one('.email a').textContent, msg=one('.email span');
 let copied=false;
 try{await navigator.clipboard.writeText(mail);copied=true}catch{
   const field=document.createElement('textarea');
   field.value=mail;field.style.cssText='position:fixed;opacity:0;left:0;top:0;font-size:16px';field.readOnly=true;document.body.append(field);
   field.select();field.setSelectionRange(0,mail.length);
   try{copied=document.execCommand('copy')}catch{}
   field.remove();one('#copy-mail').focus({preventScroll:true});
 }
 if(!copied){const range=document.createRange();range.selectNodeContents(one('.email a'));getSelection().removeAllRanges();getSelection().addRange(range)}
 msg.textContent=copied?say('邮箱已复制','Email address copied'):say('邮箱已选中，请复制','Copy the selected email address.');
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>msg.textContent='',3200);
};
const viewer=one('#viewer'), mount=one('.mount',viewer), mag=one('.magnify',viewer),film=one('.film');
const leaf=one('img',mount),fail=one('.load-error',mount);
let returnScroll=null,group=[],page=0,zoomed=false,swipe=null,returnTo=null,ignoreUntil=0;
function zoom(enable){
  zoomed=enable;
  mag.setAttribute('aria-pressed',String(enable));
  mag.setAttribute('aria-label',enable?say('还原','Fit to screen'):say('放大','Zoom in'));
  mount.classList.toggle('enlarged',enable);
  if(enable){
    const fit=Math.min(mount.clientWidth,mount.clientHeight*leaf.naturalWidth/leaf.naturalHeight);
    leaf.style.width=Math.ceil(Math.max(1.55*fit,Math.min(leaf.naturalWidth,fit*2.5)))+'px'
  }else leaf.style.removeProperty('width');
  mount.scrollLeft=Math.max(0,(mount.scrollWidth-mount.clientWidth)/2);mount.scrollTop=Math.max(0,(mount.scrollHeight-mount.clientHeight)/2)
}
function photoHash(item){
 return '#'+(item.dataset.set==='awards'?'recognition':'life')+'/'+item.dataset.slug
}
all('[data-set]').forEach((a,i)=>{if(!a.dataset.slug)a.dataset.slug='view-'+i});
function showImage(idx,record=true){
 page=(idx+group.length)%group.length;
 const item=group[page],certificate=item.dataset.set==='awards';
 const title=one('b',item).textContent;
 const line=certificate?[one('.year',item).textContent,one('small',item)?.textContent].filter(Boolean).join(' · '):one('.under span',item).textContent;
 one('#image-title').textContent=title;
 one('#image-note').textContent=line;
 one('.count',viewer).textContent=(certificate?say('证书','Certificates'):say('生活相册','Photo album'))+'　'+String(page+1).padStart(2,'0')+' / '+String(group.length).padStart(2,'0');
 leaf.alt=certificate?title+' · '+line:one('img',item).alt;
 mag.disabled=true;fail.hidden=true;leaf.hidden=false;
 zoom(false);
 mount.setAttribute('aria-busy','true');
 leaf.onload=()=>{
   mag.disabled=false;mount.setAttribute('aria-busy','false');
   if(!navigator.connection?.saveData&&viewer.open){
    for(const delta of [-1,1]){
     const img=new Image();img.fetchPriority='low';img.src=group[(page+delta+group.length)%group.length].href;
    }
   }
   if(leaf.animate&&smooth()!=='instant'&&viewer.open){
    leaf.getAnimations().forEach(a=>a.cancel());
    const thumb=returnTo?.querySelector('img')?.getBoundingClientRect(),big=leaf.getBoundingClientRect();
    const fromSource=!record&&thumb&&thumb.bottom>0&&thumb.top<innerHeight&&big.width;
    const transform=fromSource?'translate('+(thumb.x+thumb.width/2-big.x-big.width/2)+'px,'+(thumb.y+thumb.height/2-big.y-big.height/2)+'px) scale('+Math.max(.24,Math.min(1,thumb.width/big.width))+')':
     certificate?'perspective(1200px) rotateY(-19deg) scale(.98)':'translateY(5px) scale(.992)';
    leaf.animate([{opacity:.18,transform},{opacity:1,transform:'none'}],{duration:fromSource?335:265,easing:'cubic-bezier(.2,.7,.3,1)'})
   }
 };
 leaf.onerror=()=>{mount.setAttribute('aria-busy','false');fail.textContent=say('这张图片暂时无法加载。','This image could not be loaded.');fail.hidden=false;leaf.hidden=true};
 leaf.src=item.getAttribute('href');
 all('button',film).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===page)));
 if(record&&location.protocol.startsWith('http'))history.replaceState(history.state,'',photoHash(item))
}
function openViewer(item,remember=true,source=item){
 if(!viewer.open)returnScroll=scrollY;
 returnTo=source;
 group=all('[data-set]').filter(el=>el.dataset.set===item.dataset.set);
 film.textContent="";
 group.forEach((el,i)=>{
   const btn=document.createElement('button'),pic=new Image();
   pic.src=el.dataset.thumb;pic.alt='';pic.decoding='async';
   const label=[one('.year',el)?.textContent,one('b',el).textContent].filter(Boolean).join(' ');
   btn.setAttribute('aria-label',(i+1)+' · '+label);
   btn.title=label;btn.append(pic);btn.onclick=()=>showImage(i);film.append(btn)
 });
 showImage(group.indexOf(item),false);
 if(remember&&location.protocol.startsWith('http'))history.pushState({portfolioViewer:true},'',photoHash(item));
 if(!viewer.open){viewer.showModal();document.documentElement.classList.add('modal-open')}
 one('.dismiss',viewer).focus({preventScroll:true})
}
function routeImage(){
 if(!viewer.showModal)return;
 const item=all('[data-set]').find(el=>photoHash(el)===location.hash);
 if(item){
   if(!viewer.open){
     if(!history.state?.portfolioViewer)item.scrollIntoView({block:'center',behavior:'instant'});
     openViewer(item,false);
   }else if(group.includes(item)){showImage(group.indexOf(item),false)}
   else openViewer(item,false)
 }else if(viewer.open)viewer.close()
}
function dismiss(){
 if(!viewer.open)return;
 if(history.state?.portfolioViewer){history.back();return}
 if(location.protocol.startsWith('http'))history.replaceState(null,'',location.hash.split('/')[0]);
 viewer.close();
}
if(typeof viewer.showModal==='function'){
  all('[data-set],.folio').forEach(el=>el.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    openViewer(el.classList.contains('folio')?one('[data-set="awards"]'):el,true,el)
  }));
  window.addEventListener('popstate',()=>{
   const requested=new URLSearchParams(location.search).get('lang');
   const target=requested==='en'?'en':'zh';
   if(lang!==target&&!viewer.open&&!history.state?.proteinViewer)translate(target);
   routeImage()
  })
}
one('.prev',viewer).onclick=()=>showImage(page-1);
one('.forward',viewer).onclick=()=>showImage(page+1);
one('.dismiss',viewer).onclick=dismiss;
mag.onclick=()=>zoom(!zoomed);
leaf.onclick=()=>{if(!mag.disabled&&Date.now()>ignoreUntil)zoom(!zoomed)};
viewer.addEventListener('click',e=>{if(e.target===viewer||e.target===mount&&!zoomed)dismiss()});
viewer.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
viewer.addEventListener('close',()=>{
 document.documentElement.classList.remove('modal-open');
 zoom(false);swipe=null;leaf.removeAttribute('src');
 film.textContent="";if(returnTo)returnTo.focus({preventScroll:true});
 if(returnScroll!==null&&!/^#(?:life|recognition)\//.test(location.hash)){
  const target=returnScroll;
  window.scrollTo({top:target,behavior:'instant'});
  requestAnimationFrame(()=>window.scrollTo({top:target,behavior:'instant'}))
 }
 returnScroll=null;returnTo=null;updateNav();
});
viewer.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 if(zoomed){
   const delta={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowUp:[0,-100],ArrowDown:[0,100]}[e.key];
   if(delta){e.preventDefault();mount.scrollBy(...delta)}
 }else if(!['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();showImage(e.key==='Home'?0:e.key==='End'?group.length-1:page+(e.key==='ArrowLeft'?-1:1));
   if(film.contains(document.activeElement))film.children[page].focus({preventScroll:true})
 }
});
mount.addEventListener('touchstart',e=>{
 const t=e.touches[0];swipe=e.touches.length===1&&!zoomed?{x:t.clientX,y:t.clientY}:null
},{passive:true});
mount.addEventListener('touchend',e=>{
 if(!swipe)return;
 const t=e.changedTouches[0],dx=t.clientX-swipe.x,dy=t.clientY-swipe.y;
 if(Math.abs(dx)>50&&Math.abs(dx)>1.6*Math.abs(dy)){showImage(page+(dx<0?1:-1));ignoreUntil=Date.now()+350}
 swipe=null
},{passive:true});
mount.addEventListener('touchcancel',()=>{swipe=null});
window.addEventListener('resize',()=>{if(viewer.open&&zoomed)zoom(false)});

const countFrames=new WeakMap();
function interpolate(el,from,to,digits,duration=440){
 cancelAnimationFrame(countFrames.get(el));
 if(from===to||smooth()==='instant'){el.textContent=to.toFixed(digits);return}
 const start=performance.now();
 function tick(now){
  const x=Math.min(1,Math.max(0,(now-start)/duration));
  el.textContent=(to+(from-to)*(1-x)**3).toFixed(digits);
  if(x<1)countFrames.set(el,requestAnimationFrame(tick))
 }
 countFrames.set(el,requestAnimationFrame(tick))
}
function polish(){
 all('[data-count]').forEach(el=>{
  const final=el.textContent;
  el.setAttribute('aria-hidden','true');
  const hint=document.createElement('span');hint.className='for-reader';hint.textContent=final;el.after(hint);
  if(scrollY<100)interpolate(el,0,Number(final),final.includes('.')?2:0,690)
 });
 if(!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const item=entry.target;observer.unobserve(item);
   item.classList.add('revealed');
   if(smooth()!=='instant'&&item.animate&&entry.boundingClientRect.top>60)
    item.animate([{opacity:.52,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.18,.66,.25,1)'})
  }
 },{rootMargin:'0px 0px -4% 0px'});
 all('.sectionhead,.timeline details,.techniques,.moment,.comparison,.note-text').forEach(n=>observer.observe(n))
}
let saved='zh';
try{if(localStorage.getItem('zz-language')==='en')saved='en'}catch{}
const requested=new URLSearchParams(location.search).get('lang');
translate(requested==='en'||requested==='zh'?requested:saved);
if(!requested&&lang==='en'&&location.protocol==='https:'){
 const url=new URL(location.href);url.searchParams.set('lang','en');history.replaceState(history.state,'',url.href)
}

initRoute();
requestAnimationFrame(polish);
