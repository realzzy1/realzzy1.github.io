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
  ],next:'assembly'},
  assembly:{image:'protein',zh:[
    '两套支架，位置有多重要？',
    '合成虾青素需要多种酶接连完成反应。我借鉴聚酮合酶中相邻模块彼此识别的方式，用蛋白支架把两对关键酶分别组织起来。',
    '有一次，我保留两套支架，只调换它们在通路中的位置，产量就发生了变化。这促使我把复合物结构预测、荧光成像和产物定量放在一起，逐项比较不同组合。',
    '3.14×','在另一组对照中，双支架组每克干菌体积累 12.55 mg 虾青素，无支架对照为 4.00 mg。',
    '成像可以告诉我两种蛋白分布在哪里。至于中间产物是否真的在酶之间直接传递，还要考虑蛋白表达量和稳定性的影响。这是我想继续研究的多酶协作问题。'
  ],en:[
    'Does scaffold placement matter?',
    'A sequence of enzymes makes astaxanthin. Inspired by the way neighboring modules of polyketide synthases recognize each other, I used protein scaffolds to organize two pairs of these enzymes.',
    'When I switched the positions of the same two scaffolds, production changed. I compared predicted structures and fluorescence images alongside the quantities of pigment formed.',
    '3.14×','In a separate comparison, the dual-scaffold strain accumulated 12.55 mg per gram of dry cells versus 4.00 mg in the scaffold-free control.',
    'Fluorescence shows where proteins are located. To establish direct transfer of intermediates, I would also need to account for differences in protein abundance and stability.'
  ],next:'enzyme'},
  enzyme:{image:'pigment',zh:[
    '同一种酶名，不同的产物谱',
    '数据库里，很多蛋白都被标为 β-胡萝卜素羟化酶（CrtZ）。我用 Foldseek 检索相似结构，再结合序列比对和跨膜拓扑预测，选出两种候选酶。',
    '为了单独考察酶来源的影响，我暂时拿掉支架，在相同背景下做同批复验。一种候选酶让每克干菌体的虾青素含量比原酶组提高了 23.09%。',
    '88.97%','全反式虾青素峰面积占比由 75.55% 升至 88.97%，增加 13.42 个百分点。',
    '我还用手性色谱鉴定出主产物为 (3S,3′S)-虾青素。全反式描述的是双键的几何构型，3S 和 3′S 指两个手性中心。两项分析回答的是不同问题。'
  ],en:[
    'One enzyme name, different products',
    'Many proteins share the annotation β-carotene hydroxylase (CrtZ). I used Foldseek, sequence alignments and predicted membrane topology to narrow the list to two candidates.',
    'To isolate the effect of enzyme origin, I compared the candidates with the original enzyme in a matched, scaffold-free background. One candidate increased astaxanthin per gram of dry cells by 23.09%.',
    '88.97%','The all-trans astaxanthin peak area fraction rose from 75.55% to 88.97%, a gain of 13.42 percentage points.',
    'Chiral HPLC identified the main product as (3S,3′S)-astaxanthin. The all-trans designation describes double-bond geometry. The two S descriptors refer to stereocenters. Each analysis answered a different question.'
  ],next:'scale'},
  scale:{image:'tank',zh:[
    '从摇瓶走到发酵罐',
    '为了了解细胞内的物质供应对虾青素积累有多大影响，我比较了六株工程菌的 NAD(P)H 水平，并考察了前体和辅酶供给对产量的影响。',
    '在双支架菌株的基础上，我比较了代谢调控前后每升培养液中的虾青素含量。',
    '+49.44%','强化前体与辅酶供给后，虾青素摇瓶滴度相对双支架单质粒对照的增幅。',
    '进入 5 L、10 L 发酵罐后，我开始跟踪不同批次的生长与产物积累，也追查过菌株传代后产量下降的原因。如今课题推进到 50 L，我尤其关心的是摇瓶里看到的优势能否在更大规模下稳定重现。'
  ],en:[
    'From flasks to bioreactors',
    'I measured NAD(P)H levels in six engineered strains and studied how the supply of precursors and cofactors affected astaxanthin accumulation.',
    'Using the dual-scaffold strain as a starting point, I compared the amount of astaxanthin produced per liter before and after metabolic changes.',
    '+49.44%','Increase in shake-flask titer relative to the single-plasmid dual-scaffold control after changes to precursor and cofactor supply.',
    'In 5 L and 10 L reactors I tracked growth and pigment accumulation across runs. I also investigated a drop in production after serial passaging. As we move to 50 L, I want to know which gains from shake flasks will hold up at scale.'
  ],next:'assembly'}
};
const chart=[
 {values:[12.20,10.07],max:14,zh:['虾青素滴度 · mg/L','按发酵液体积计算，单支架组每升多产 2.13 mg。'],en:['Astaxanthin titer · mg/L','The single-scaffold strain produced 2.13 mg more per liter.']},
 {values:[9.71,12.55],max:14,zh:['单位菌体干重虾青素含量 · mg/g DCW','按菌体干重计算，双支架组每克多积累 2.84 mg。'],en:['Astaxanthin content · mg/g dry cell weight','The dual-scaffold strain accumulated 2.84 mg more per gram.']},
 {values:[3.92,2.51],max:4.5,zh:['菌液光密度 · OD₆₀₀','单支架组菌液的光密度更高，两个组的生物量有差异。'],en:['Optical density · OD₆₀₀','The higher optical density of the single-scaffold culture indicates a difference in biomass.']}
];
const menu=one('#menu'),nav=one('#nav'),detail=one('#detail'),langBtn=one('#language');
const localizable=all('[data-en]').map(el=>[el,el.innerHTML]);
const labels=[
 [one('.prev'),'上一张','Previous image'],[one('.forward'),'下一张','Next image'],
 [one('.dismiss'),'关闭','Close'],[one('.magnify'),'放大','Zoom in'],
 [nav,'主导航','Main navigation'],[menu,'菜单','Menu'],[one('#copy-mail'),'复制邮箱','Copy email address'],
 [one('.close'),'关闭','Close'],[one('.switches'),'切换实验比较指标','Compare measurements'],
 [one('.cover.protein'),'蛋白质结构示意','Protein structure illustration'],
 [one('.cover.pigment'),'类胡萝卜素溶液示意','Carotenoid solutions illustration'],
 [one('.cover.tank'),'发酵罐结构示意','Bioreactor illustration']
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
 document.documentElement.lang=say('zh-CN','en');
 document.title=say('张志宇 Zhiyu Zhang · 合成生物学与代谢工程','Zhiyu Zhang · Synthetic Biology & Metabolic Engineering');
 langBtn.setAttribute('aria-label',say('Switch to English','切换为中文'));
 one('.microbe').alt=say('虾青素细胞工厂概念图，一株橙红色的大肠杆菌','Conceptual illustration of an orange-red E. coli cell');
 all('[data-alt-en]').forEach(e=>{e.dataset.altZh=e.dataset.altZh||e.alt;e.alt=say(e.dataset.altZh,e.dataset.altEn)});
 localizable.forEach(([e,zh])=>e.innerHTML=say(zh,e.dataset.en));
 labels.forEach(([e,zh,en])=>e.setAttribute('aria-label',say(zh,en)));
 all('.cv').forEach(a=>{
   a.href=say('zhiyu-zhang-cn.pdf?v=261226r3','zhiyu-zhang-en.pdf?v=261226r3');
   a.download=say('张志宇-科研简历.pdf','Zhiyu-Zhang-CV.pdf');
 });
 one('.email span').textContent='';
 draw(current);updateNav();
}
function story(key){
 const data=content[key],body=data[lang],stage=one('.stage'),area=one('.story-copy');
 stage.className='stage '+data.image;
 stage.innerHTML='<small>'+say('研究示意图','Illustration')+'</small>';
 area.innerHTML='<h2 id="dialog-title"></h2><p></p><p></p><div class="fact"><strong></strong><span></span></div><p></p><button type="button" class="next"></button>';
 all('h2,p,strong,span',area).forEach((e,i)=>e.textContent=body[i]);
 const next=one('.next',area);
 next.textContent=say('接着读 · ','Next · ')+one('[data-key="'+data.next+'"] .studyname').textContent;
 next.onclick=()=>story(data.next);
 if(!detail.open)detail.showModal();
 detail.scrollTop=0;one('.close').focus({preventScroll:true});
}
const anchors=all('nav a').filter(a=>a.hash!=='#contact').map(a=>[a,one(a.hash)]);
let queued=false;
function updateNav(){
 queued=false;
 let id='#home';
 const y=one('#mast').getBoundingClientRect().bottom+Math.min(innerHeight*.24,180);
 anchors.forEach(([a,section])=>{if(section.getBoundingClientRect().top<=y)id=a.hash});
 anchors.forEach(([a])=>{
   a.classList.toggle('active',a.hash===id);
   if(a.hash===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 });
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateNav)}},{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>805)setMenu(false);updateNav()});
langBtn.onclick=()=>{
 const anchor=anchors.find(([el])=>el.getAttribute('aria-current'));
 const pin=all('section,details,.record,article,.moment,footer').filter(x=>{const r=x.getBoundingClientRect();return r.height>0&&r.top<innerHeight*.35&&r.bottom>innerHeight*.35}).at(-1)||anchor[1];
 const top=pin.getBoundingClientRect().top;
 const en=lang==='zh';translate(en?'en':'zh');
 try{localStorage.setItem('zz-language',lang)}catch{}
 if(scrollY>10)window.scrollBy({top:pin.getBoundingClientRect().top-top,behavior:'instant'});
};
all('[data-metric]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.metric)));
all('[data-key]').forEach(b=>b.onclick=()=>story(b.dataset.key));
one('.close').onclick=()=>detail.close();
detail.addEventListener('click',e=>{if(e.target===detail)detail.close()});
one('#copy-mail').onclick=async()=>{
 const mail=one('.email a').textContent, msg=one('.email span');
 let copied=false;
 try{await navigator.clipboard.writeText(mail);copied=true}catch{
   const field=document.createElement('textarea');
   field.value=mail;field.style.cssText='position:fixed;opacity:0;left:0;top:0';field.readOnly=true;document.body.append(field);
   field.select();field.setSelectionRange(0,mail.length);
   try{copied=document.execCommand('copy')}catch{}
   field.remove();one('#copy-mail').focus({preventScroll:true});
 }
 if(!copied){const range=document.createRange();range.selectNodeContents(one('.email a'));getSelection().removeAllRanges();getSelection().addRange(range)}
 msg.textContent=copied?say('邮箱已复制','Email copied'):say('邮箱已选中，请复制','Email selected. Copy to use it.');
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>msg.textContent='',3200);
};
const viewer=one('#viewer'), mount=one('.mount',viewer), mag=one('.magnify',viewer);
const leaf=one('img',mount),fail=one('.load-error',mount);
let group=[],page=0,zoomed=false,swipe=null;
function zoom(enable){
  zoomed=enable;
  mag.setAttribute('aria-pressed',String(enable));
  mag.setAttribute('aria-label',enable?say('还原','Fit to screen'):say('放大','Zoom in'));
  mount.classList.toggle('enlarged',enable);
  if(enable){
    const wide=leaf.naturalWidth/leaf.naturalHeight>mount.clientWidth/mount.clientHeight;
    const fit=wide?mount.clientWidth:mount.clientHeight*leaf.naturalWidth/leaf.naturalHeight;
    leaf.style.width=Math.ceil(Math.max(1.6*fit,Math.min(leaf.naturalWidth,fit*2.6)))+'px'
  }else leaf.style.removeProperty('width');
  mount.scrollTo(Math.max(0,(mount.scrollWidth-mount.clientWidth)/2),Math.max(0,(mount.scrollHeight-mount.clientHeight)/2))
}
function showImage(idx){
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
  leaf.onload=()=>{mag.disabled=false};
  leaf.onerror=()=>{fail.textContent=say('暂时无法加载这张图片。','This image could not be loaded.');fail.hidden=false;leaf.hidden=true};
  leaf.src=item.getAttribute('href');
}
function openViewer(item){
  group=all('[data-set]').filter(el=>el.dataset.set===item.dataset.set);
  showImage(group.indexOf(item));
  viewer.showModal();
  one('.dismiss',viewer).focus({preventScroll:true});
}
if(typeof viewer.showModal==='function'){
  all('[data-set],.folio').forEach(el=>el.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    openViewer(el.classList.contains('folio')?one('[data-set="awards"]'):el)
  }));
}
one('.prev',viewer).onclick=()=>showImage(page-1);
one('.forward',viewer).onclick=()=>showImage(page+1);
one('.dismiss',viewer).onclick=()=>viewer.close();
mag.onclick=()=>zoom(!zoomed);
leaf.onclick=()=>{if(!mag.disabled)zoom(!zoomed)};
viewer.addEventListener('click',e=>{if(e.target===viewer||e.target===mount&&!zoomed)viewer.close()});
viewer.addEventListener('close',()=>{zoom(false);swipe=null;leaf.removeAttribute('src')});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showImage(page+(e.key==='ArrowLeft'?-1:1))}
});
mount.addEventListener('touchstart',e=>{
 const t=e.touches[0];swipe=e.touches.length===1&&!zoomed?{x:t.clientX,y:t.clientY}:null
},{passive:true});
mount.addEventListener('touchend',e=>{
 if(!swipe)return;
 const t=e.changedTouches[0],dx=t.clientX-swipe.x,dy=t.clientY-swipe.y;
 if(Math.abs(dx)>50&&Math.abs(dx)>1.6*Math.abs(dy))showImage(page+(dx<0?1:-1));
 swipe=null
},{passive:true});
mount.addEventListener('touchcancel',()=>{swipe=null});
window.addEventListener('resize',()=>{if(viewer.open&&zoomed)zoom(false)});

let saved='zh';
try{if(localStorage.getItem('zz-language')==='en')saved='en'}catch{}
translate(saved);
