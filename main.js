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
    'Astaxanthin is a red-orange carotenoid. My master’s work asks how E. coli can accumulate more of this pigment while producing a larger share of the desired form.',
    'I started with enzymes. How close are the proteins that catalyze consecutive steps? How would an enzyme from another source change the mix of products? Working with a fermenter brought a different question into focus.',
    '50 L','Scale-up is underway following multiple runs in 5 L and 10 L bioreactors.',
    'I detected astaxanthin in the liquid left after the cells were collected. Counting only the pigment inside the cells could underestimate the total. How it reached that liquid is an open question.'
  ]},
};
const chart=[
 {values:[12.20,10.07],max:14,zh:['虾青素滴度 · mg/L','按发酵液体积计算，单支架组每升多产 2.13 mg。'],en:['Astaxanthin titer · mg/L','The single-scaffold strain produced 2.13 mg more per liter.']},
 {values:[9.71,12.55],max:14,zh:['单位菌体干重虾青素含量 · mg/g DCW','按菌体干重计算，双支架组每克多积累 2.84 mg。'],en:['Astaxanthin content · mg/g dry cell weight','The dual-scaffold strain accumulated 2.84 mg more per gram.']},
 {values:[3.92,2.51],max:4.5,zh:['菌液光密度 · OD₆₀₀','单支架组菌液的光密度更高，两个组的生物量有差异。'],en:['Optical density · OD₆₀₀','The higher optical density of the single-scaffold culture indicates a difference in biomass.']}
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
function draw(index){
 current=index;
 const selected=chart[index];
 all('[data-metric]').forEach((e,i)=>e.setAttribute('aria-pressed',String(i===index)));
 one('#measure').textContent=selected[lang][0];
 one('#reading').textContent=selected[lang][1];
 all('.pair').forEach((pair,i)=>{
   one('strong',pair).textContent=selected.values[i].toFixed(2);
   one('.track i',pair).style.width=selected.values[i]*100/selected.max+'%';
 });
}
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)
}
function translate(target){
 lang=target;
 updateAddress();
 document.documentElement.lang=say('zh-CN','en');
 all('[data-hint]').forEach(el=>{
   if(lang==='zh')el.title=el.dataset.hint;
   else el.removeAttribute('title')
 });
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 one('.microbe').alt=say('虾青素细胞工厂概念图，一株橙红色的大肠杆菌','Conceptual illustration of an orange-red E. coli cell');
 all('[data-alt-en]').forEach(e=>{e.dataset.altZh=e.dataset.altZh||e.alt;e.alt=say(e.dataset.altZh,e.dataset.altEn)});
 localizable.forEach(([e,zh])=>e.innerHTML=say(zh,e.dataset.en));
 labels.forEach(([e,zh,en])=>e.setAttribute('aria-label',say(zh,en)));
 all('.cv').forEach(a=>{
   a.href=say('zhiyu-zhang-cn.pdf','zhiyu-zhang-en.pdf')+a.search;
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
const anchors=all('nav a').filter(a=>a.hash!=='#contact').map(a=>[a,one(a.hash)]);
let queued=false;
function updateNav(){
 queued=false;
 let id='#home';
 const complete=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));one('.reading').style.transform='scaleX('+complete+')';
 const y=one('#mast').getBoundingClientRect().bottom+Math.min(innerHeight*.24,180);
 anchors.forEach(([a,section])=>{if(section.getBoundingClientRect().top<=y)id=a.hash});
 anchors.forEach(([a])=>{
   a.classList.toggle('active',a.hash===id);
   if(a.hash===id){a.setAttribute('aria-current','location');const line=one('#nav-line');line.style.transform='translateX('+a.offsetLeft+'px)';line.style.width=a.offsetWidth+'px'}else a.removeAttribute('aria-current');
 });
}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
menu.onclick=()=>{
  const opening=!nav.classList.contains('open');
  setMenu(opening);
  if(opening)one('a',nav).focus({preventScroll:true})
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
const subjects=all('.topic');
function highlight(id){
 all('[data-plate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plate===id)));
 all('[data-caption]').forEach(s=>s.hidden=s.dataset.caption!==id);
}
function openTopic(topic,force){
 const opening=force||!topic.open;
 const old=topic.getBoundingClientRect().top;
 subjects.forEach(el=>el.open=el===topic&&opening);
 highlight(topic.id.slice(6));
 const head=one('#mast').getBoundingClientRect().bottom;
 if(opening){
   const top=topic.getBoundingClientRect().top;
   if(innerWidth<=805||top<head||top>innerHeight*.55){
     const remaining=one('.topics').getBoundingClientRect().bottom-head-one('.illustrations').getBoundingClientRect().height-22;
     const dest=scrollY+(innerWidth<=805?top-head-16:Math.min(top-head-16,remaining));
     if(force&&innerWidth>805&&top>=head&&topic.getBoundingClientRect().bottom<=innerHeight)return;
     if(top<head||innerWidth<=805&&Math.abs(top-old)>90)window.scrollTo({top:dest,behavior:'instant'});
     else window.scrollTo({top:dest,behavior:reduceMotion.matches?'instant':'smooth'})
   }
 }
 updateNav();
}
subjects.forEach(el=>one('summary',el).onclick=e=>{e.preventDefault();openTopic(el,false)});
all('[data-plate]').forEach(btn=>btn.onclick=()=>openTopic(one('#topic-'+btn.dataset.plate),true));
all('.timeline details').forEach(el=>el.addEventListener('toggle',updateNav));
const book=one('.folio'),front=one('.papers img:last-child');
let previewTimer;
function preview(el){
 clearTimeout(previewTimer);
 if(!el){front.src=book.href;book.classList.remove('viewing');return}
 previewTimer=setTimeout(()=>{front.src=el.href;book.classList.add('viewing')},95)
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

all('[data-metric]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.metric)));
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
 msg.textContent=copied?say('邮箱已复制','Email copied'):say('邮箱已选中，请复制','Email selected. Copy to use it.');
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>msg.textContent='',3200);
};
const smallLayout=matchMedia('(max-width:805px)');
function orderAlbum(){
  const dinner=one('.album .friends'),job=one('.album .mirror');
  if(smallLayout.matches)job.after(dinner);
  else job.before(dinner);
}
orderAlbum();
function rotateAlbum(){
 const item=viewer.open&&group[page];
 orderAlbum();
 if(item&&item.dataset.set==='photos')openViewer(item,false,returnTo)
}
if(smallLayout.addEventListener)smallLayout.addEventListener('change',rotateAlbum);else smallLayout.addListener(rotateAlbum);
const viewer=one('#viewer'), mount=one('.mount',viewer), mag=one('.magnify',viewer),film=one('.film');
const leaf=one('img',mount),fail=one('.load-error',mount);
let group=[],page=0,zoomed=false,swipe=null,returnTo=null,ignoreUntil=0;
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
 leaf.onload=()=>{mag.disabled=false;mount.setAttribute('aria-busy','false')};
 leaf.onerror=()=>{mount.setAttribute('aria-busy','false');fail.textContent=say('这张图片暂时无法加载。','This image could not be loaded.');fail.hidden=false;leaf.hidden=true};
 leaf.src=item.getAttribute('href');
 all('button',film).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===page)));
 if(record&&location.protocol.startsWith('http'))history.replaceState(history.state,'',photoHash(item))
}
function openViewer(item,remember=true,source=item){
 returnTo=source;
 group=all('[data-set]').filter(el=>el.dataset.set===item.dataset.set);
 film.textContent="";
 group.forEach((el,i)=>{
   const btn=document.createElement('button'),pic=new Image();
   pic.src=el.getAttribute('href');pic.alt='';pic.decoding='async';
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
     if(!history.state?.portfolioViewer)item.closest('section').scrollIntoView({behavior:'instant'});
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
  window.addEventListener('popstate',routeImage)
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
 returnTo=null;updateNav();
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

let saved='zh';
try{if(localStorage.getItem('zz-language')==='en')saved='en'}catch{}
const requested=new URLSearchParams(location.search).get('lang');
translate(requested==='en'||requested==='zh'?requested:saved);

routeImage();

// Open just the scale-up illustration when arriving through its shareable link.
function showFermenter(){
 if(location.hash!=='#fermenter')return;
 const topic=one('#topic-scale');
 subjects.forEach(item=>item.open=item===topic);
 highlight('scale');
 const target=innerWidth<=805?topic:one('.research-body');
 const y=target.getBoundingClientRect().top+scrollY-one('#mast').getBoundingClientRect().bottom;
 window.scrollTo({top:y-20,behavior:'instant'});
 updateNav();
}
window.addEventListener('hashchange',showFermenter);
showFermenter();
