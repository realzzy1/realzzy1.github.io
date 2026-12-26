(() => {
'use strict';
// The source photograph defines the resting pose and the coordinate system (1672 x 941).
// Reuse its focal planes at native resolution. All movement is drawn at runtime.
function makeSpecimen(image) {
  const sin = Math.sin, cos = Math.cos, pi = Math.PI;
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  function layer(x,y,w,h,outline) {
    const surface = document.createElement('canvas');
    surface.width=w; surface.height=h;
    const brush=surface.getContext('2d');
    brush.save(); brush.translate(-x,-y);
    if (outline) brush.clip(new Path2D(outline));
    brush.drawImage(image,x,y,w,h,x,y,w,h);
    // Matte out the pale photographic background just once, including the
    // out-of-focus edge of each separate plane. Keep highlights inside the shell.
    brush.restore();
    const pixels=brush.getImageData(0,0,w,h), data=pixels.data;
    for(let i=0;i<data.length;i+=4) {
      if (!data[i+3]) continue;
      const tint=data[i]-data[i+2];
      if(tint<42) {
        const alpha=clamp((tint-4)/38,0,1);
        data[i+3]*=alpha*alpha*(3-2*alpha);
      }
    }
    brush.putImageData(pixels,0,0);
    return {surface,x,y,w,h};
  }
  // Cuts meet the flexible filaments at their roots. The short pili stay on the shell.
  const cell=layer(632,20,1002,840,
    'M673 655 L641 621 L675 582 L680 559 L839 425 L972 323 L981 237 L1158 197 L1279 111 L1391 21 L1521 35 L1547 86 L1609 134 L1626 242 L1564 326 L1475 368 L1475 404 L1460 430 L1360 489 L1318 490 L1318 530 L1210 630 L1130 708 L1050 748 L1002 827 L922 848 L793 838 L762 822 L703 807 L673 765 Z');
  const far=layer(961,0,365,192,'M961 0H1326L1260 155L961 192Z');
  const distant=layer(1515,0,157,92,'M1515 0H1672V92L1550 69Z');
  const small=layer(1324,561,222,181,'M1369 561H1546L1532 700L1324 742V648Z');
  const near=layer(1048,622,624,319,'M1048 891L1166 786L1330 758L1438 744L1672 617V941H1048Z');
  function plane(c,p,dx,dy,turn,zoom) {
    c.save();
    c.translate(p.x+p.w/2+dx,p.y+p.h/2+dy);
    c.rotate(turn);
    c.scale(zoom,zoom);
    c.drawImage(p.surface,-p.w/2,-p.h/2);
    c.restore();
  }

  // Each filament follows a curved centreline. A rotating helix in the local
  // normal plane gives lateral motion and changes the width with focal depth.
  function filament(path, radius, period, phase, turns, width, fade) {
    const samples=[], sections=(path.length-2)/6;
    let distance=0, before=null;
    for(let s=0;s<sections;s++) {
      const k=s*6;
      for(let j=s===0?0:1;j<=42;j++) {
        const t=j/42, q=1-t;
        const coord=i=>q*q*q*path[k+i]+3*q*q*t*path[k+i+2]+3*q*t*t*path[k+i+4]+t*t*t*path[k+i+6];
        const x=coord(0),y=coord(1);
        if (before) distance+=Math.hypot(x-before.x,y-before.y);
        before={x,y,distance};
        samples.push(before);
      }
    }
    for(let j=0;j<samples.length;j++) {
      const a=samples[Math.max(j-1,0)],b=samples[Math.min(j+1,samples.length-1)];
      const l=Math.hypot(b.x-a.x,b.y-a.y);
      const p=samples[j],u=p.distance/distance;
      p.nx=(a.y-b.y)/l; p.ny=(b.x-a.x)/l;
      p.amplitude=radius*(1-Math.exp(-u*4.3))*Math.min(1,u*6);
      p.angle=2*pi*turns*u+phase;
      p.thickness=width*(1-u*.38);
    }
    return {samples,omega:2*pi/period,fade};
  }
  const threads=[
    filament([674,669,528,672,567,912,367,852,215,805,127,873,9,970],33,3.85,.2,1.66,7.2,.96),
    filament([674,715,599,929,368,756,259,978],27,3.63,2.1,1.5,4.1,.91),
    filament([674,752,638,763,610,778,588,807],10,3.1,.4,.68,4,.48),
    filament([778,826,722,881,705,924,556,992],21,3.61,1.3,1.05,4.7,.95),
    filament([1317,502,1402,493,1431,591,1560,465,1623,404,1693,386,1781,417],26,3.3,.6,1.33,5.7,.98),
    filament([1474,384,1597,405,1581,281,1731,260],17,2.89,3.5,1.19,4.8,.71)
  ];
  function fiber(c,line,t) {
    const a=line.samples;
    for(const p of a) {
      const theta=p.angle-line.omega*t;
      const wave=p.amplitude*(sin(theta)+.14*sin(theta*1.64+.3));
      p.px=p.x+p.nx*wave; p.py=p.y+p.ny*wave;
      p.r=p.thickness*(.51+.085*cos(theta));
    }
    const b=a[a.length-1];
    const ink=c.createLinearGradient(a[0].x,a[0].y,b.x,b.y);
    ink.addColorStop(0,'#df4406'); ink.addColorStop(.23,'#ed500b');
    ink.addColorStop(.6,'#fa731acc'); ink.addColorStop(1,'#fc872500');
    // A soft translucent edge around a tapered orange core and a narrow reflection.
    function ribbon(k,shift,paint,alpha) {
      c.beginPath();
      for(const p of a) c.lineTo(p.px+p.nx*p.r*k,p.py+p.ny*p.r*k+shift);
      for(let i=a.length-1;i>=0;i--) {
        const p=a[i]; c.lineTo(p.px-p.nx*p.r*k,p.py-p.ny*p.r*k+shift);
      }
      c.closePath(); c.fillStyle=paint; c.globalAlpha=alpha*line.fade;
      c.fill();
    }
    ribbon(1.65,.15,ink,.15);
    ribbon(1,0,ink,.90);
    ribbon(.14,-.77,'rgba(255,230,155,.82)',.72);
    c.globalAlpha=1;
  }

  function sprite(color,stops){
    const p=document.createElement('canvas');p.width=p.height=64;
    const g=p.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
    for(const [d,a] of stops) r.addColorStop(d,'rgba('+color+','+a+')');
    g.fillStyle=r; g.fillRect(0,0,64,64);return p;
  }
  const amber=sprite('249,100,12',[[0,.86],[.29,.72],[.53,.32],[.8,.045],[1,0]]);
  const white=sprite('255,242,178',[[0,1],[.15,.85],[.32,.64],[.44,.22],[.67,.078],[1,0]]);
  const light=sprite('255,174,60',[[0,.94],[.19,.78],[.43,.37],[.72,.10],[1,0]]);
  function spot(c,tex,x,y,r,opacity){
    c.globalAlpha=opacity;
    c.drawImage(tex,x-r,y-r,2*r,2*r);
    c.globalAlpha=1;
  }
  const dust=[
    [851,296,.38,15],[918,343,-.41,9],[649,590,.26,11],[540,420,-.6,8],
    [1040,859,.64,16],[1189,720,.04,6],[1313,638,.1,9],[1343,597,-.48,9],
    [772,397,-.82,5],[944,176,-.24,6],[1636,506,.16,8],[1570,644,-.33,4],
    [905,870,.05,6],[742,311,.72,5],[1125,811,-.57,10],[1411,562,.42,4],
    [830,489,.1,4],[1224,95,.41,5],[1611,299,-.57,12],[980,391,.25,5]
  ];
  function suspension(c,t,px,py,front) {
    dust.forEach(([x,y,z,r],i)=>{
      if((z>.49)!==front)return;
      const u=t*(.44+.033*(i%7))+i*3.31;
      const v=t*.26+i*1.34;
      const xx=x+23*sin(u)+9*cos(v)+px*(z*23-6);
      const yy=y+17*cos(u*.82)+19*sin(v)+py*(z*16-3);
      spot(c,amber,xx,yy,r*(1+.11*sin(v)),.52+.18*cos(u+.9)+.09*z);
    });
  }

  // Project the curved capsule into the original field of view. Rigid motion
  // preserves the membrane texture. Highlights follow the changing surface normal.
  const cx=1134, cy=449, axis=-.64;
  const ca=cos(axis),sa=sin(axis);
  function pose(t,px,py) {
    const travel=16*sin(.91*t)+6*sin(1.53*t);
    const depth=19*sin(.65*t-.42)+7*py;
    const angle=.022*sin(1.04*t)+.009*sin(.56*t)-.009*px;
    const scale=2260/(2260-depth);
    const a=scale*cos(angle), b=scale*sin(angle);
    const tx=cx+travel*ca+5*sin(.47*t)+px*12;
    const ty=cy+travel*sa+10*sin(.68*t+.94)+py*8;
    return {a,b,x:tx-a*cx+b*cy,y:ty-b*cx-a*cy,roll:.12*sin(.79*t)+.06*py};
  }
  function membrane(c,t,p) {
    c.save();
    c.translate(cx,cy); c.rotate(axis);
    // Pinpoints of reflected light at different depths, never a reaction pathway.
    for(let i=0;i<38;i++){
      const s=336*sin(i*17.113)+49*cos(i*3.4);
      const phi=1.26*sin(1.617*i)+p.roll+.036*sin(t*.65+i);
      const z=cos(phi);
      const x=s+5*sin(t*.68+i*3.1), y=119*sin(phi);
      const f=.5+.5*cos(1.48*t+i*7.272+.65*sin(.39*t+i));
      const r=3+3.4*(1+sin(i*1.45));
      spot(c,light,x,y,r*2.35,(.09+.27*f*f)*z);
      spot(c,white,x,y,r,(.12+.72*f*f*f)*z);
    }
    for(let i=0;i<3;i++) {
      const u=.72*t+2.094*i;
      const s=323*sin(u), n=-94+5*cos(u+.2);
      c.save(); c.translate(s,n); c.scale(3.7,.85);
      spot(c,white,0,0,32,.12+.16*cos(u)*cos(u)); c.restore();
    }
    c.restore();
  }
  return function draw(c,t,px,py) {
    const body=pose(t,px,py);
    plane(c,far,43*sin(.39*t+.3)-19*px,-12+11*cos(.5*t)-6*py,.049*sin(.45*t),1.055);
    plane(c,distant,15*cos(.46*t)-9*px,-13+8*sin(.7*t)-4*py,0,1.06);
    plane(c,small,31*sin(.65*t+.6)-12*px,19*cos(.55*t+.1)-9*py,.078*sin(.58*t),1+.038*sin(.73*t));
    suspension(c,t,px,py,false);
    c.save();
    c.transform(body.a,body.b,-body.b,body.a,body.x,body.y);
    c.drawImage(cell.surface,cell.x,cell.y);
    for(const f of threads) fiber(c,f,t);
    membrane(c,t,body); c.restore();
    plane(c,near,21+25*sin(.55*t)+16*px,16+19*cos(.67*t+.7)+10*py,.02*sin(.44*t),1.098);
    suspension(c,t,px,py,true);
    return body;
  };
}

function makePlate(surface) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const noop = () => {};
    noop.resize = noop;
    return noop;
  }
  surface.appendChild(canvas);
  const classes = surface.parentElement.classList;
  let scaleX, scaleY, ox, oy, strength, ready = false;
  function resize() {
    const {width:w, height:h} = surface.getBoundingClientRect();
    ready = w > 0 && h > 0;
    if (!ready) {
      canvas.width = canvas.height = 0;
      return;
    }
    const style = getComputedStyle(surface);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(w*dpr), ch = Math.round(h*dpr);
    if (cw !== canvas.width) canvas.width = cw;
    if (ch !== canvas.height) canvas.height = ch;
    // CSS positions are fractions of the space left after sizing the sprite.
    const imageW = w * parseFloat(style.backgroundSize) / 100;
    const imageH = imageW * 1024 / 1536;
    scaleX = imageW / 1536 * cw / w;
    scaleY = imageH / 1024 * ch / h;
    ox = (w-imageW) * parseFloat(style.backgroundPositionX) / 100 * cw / w;
    oy = (h-imageH) * parseFloat(style.backgroundPositionY) / 100 * ch / h;
  }
  const clamp = x => Math.max(0, Math.min(1,x));
  const bell = x => Math.sin(Math.PI * clamp(x));
  const warm = '#ffedb2', white = '#fffefa';
  function glow(x,y,rx,ry,angle,alpha,tint = white) {
    if (alpha < .002) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(rx,ry);
    const g = ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,tint);
    g.addColorStop(.38,tint+'8c');
    g.addColorStop(1,tint+'00');
    ctx.globalAlpha = strength * alpha;
    ctx.fillStyle = g;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }

  // Reflect light only within the individual metal and amber ribbon faces.
  const facets = classes.contains('protein') ? [
    ['M117 132 C112 52 160 64 194 47 Q216 35 232 7 L225 74 C197 122 153 42 117 132Z',116,118,220,55,0,1.65],
    ['M121 182 L184 178 L180 193 L341 349 L309 362 L148 214 L140 219Z',130,188,332,358,.16,2.1],
    ['M261 152 L318 228 L305 225 L394 368 L414 370 L397 424 L353 375 L362 375 L272 231 L261 235Z',275,195,395,399,.7,2.08],
    ['M126 253 L196 264 L184 275 L318 402 L350 459 L273 433 L283 424 L142 286Z',155,275,328,442,1.22,2.02],
    ['M7 508 C-17 430 112 322 135 446 C68 435 0 540 95 573 C47 575 21 548 7 508Z',0,481,128,413,1.63,1.55],
    ['M107 666 C77 613 121 601 151 513 Q196 516 211 566 C166 621 122 666 162 691Z',178,532,124,661,2.12,1.9],
    ['M237 809 C196 757 277 686 264 640 Q313 646 320 704 C314 733 249 799 277 825Z',291,667,252,799,2.6,1.92],
    ['M337 871 C410 802 415 764 375 736 C415 746 465 735 462 829 C455 896 402 958 337 871Z',418,762,385,902,3,1.8]
  ].map(([path,...args])=>[new Path2D(path),...args]) : [];
  function protein(t) {
    for (const [path,x1,y1,x2,y2,start,duration] of facets) {
      const p = (t-start)/duration;
      if (p <= 0 || p >= 1) continue;
      const a = bell(p), x = x1+(x2-x1)*p, y = y1+(y2-y1)*p;
      const angle = Math.atan2(y2-y1,x2-x1);
      ctx.save();
      ctx.clip(path);
      glow(x,y,83,57,angle,.32*a);
      glow(x,y,17,51,angle-.18,.44*a);
      ctx.restore();
    }
  }

  // Vial centres and the front edge of each meniscus in the source image.
  const vials = [[590,485,630],[768,394,814],[949,306,998]];
  function pigment(t) {
    vials.forEach(([x,y,foot],i) => {
      const p = (t-.8*i)/3.15;
      if (p <= 0 || p >= 1) return;
      const a = bell(p), u = -55+102*p;
      const edge = y - .00185*u*u;
      glow(x+u,edge-9,48,16,0,.38*a,warm);
      glow(x+u,edge,33,3.8,-.0037*u,.89*a);
      glow(x+u,427,15,232,0,.26*a);
      glow(x+u-7,413,3.2,204,0,.21*a);
      glow(x+u*.7,157,32,5,-.03,.49*a);
      glow(x+u*.55,652,38,6,-.08,.46*a);
      const v = bell((p-.1)/.9);
      glow(foot+u*.22,695,28,9,.07,.56*v);
      glow(foot+22+u*.36,735,83,9,.98,.36*v,warm);
      glow(foot+40+u*.5,767,78,5,.17,.23*v,warm);
    });
  }

  // Small, irregular bubble streams stay below the foam, clear of the shaft.
  const bubbles = [
    [1193,3.8,1.42,.20],[1214,5.8,1.85,.70],[1251,3.1,1.68,.47],
    [1178,3.2,2.04,.84],[1234,4.7,1.55,.01],[1395,4.8,1.99,.44],
    [1429,3.3,1.78,.72],[1461,5.5,1.49,.56],[1475,2.9,2.28,.13],
    [1372,3.7,1.67,.89],[1448,3.2,2.26,.36]
  ];
  function tank(t) {
    const p = t/4.8, a = bell(p);
    glow(1110+385*p,521,42,41,0,.36*a);
    glow(1225+99*p,111,12,118,0,.39*a);
    glow(1170+300*p,700,16,86,0,.16*a);
    glow(1150+346*p,786-17*Math.pow(2*p-1,2),38,7,.09,.34*a,warm);
    for (const [base,r,period,offset] of bubbles) {
      const u = (t/period+offset)%1;
      const x = base+6*Math.sin(9*u+base)+4*Math.sin(4*t+offset);
      const y = 981-187*u;
      const opacity = strength * clamp(u*7) * clamp((1-u)*10);
      ctx.globalAlpha = opacity*.58;
      ctx.beginPath();
      ctx.ellipse(x,y,r,r*.9,0,0,Math.PI*2);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#ffbe62';
      ctx.stroke();
      ctx.globalAlpha = opacity*.95;
      ctx.beginPath();
      ctx.arc(x-r*.32,y-r*.44,r*.37,0,Math.PI*2);
      ctx.fillStyle = '#fff5c2';
      ctx.fill();
      glow(x,y+r*.71,r*.96,r*.51,0,.6*opacity,warm);
    }
  }
  const paint = classes.contains('protein') ? protein : classes.contains('pigment') ? pigment : tank;
  function draw(time,intensity) {
    if (!ready) return;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (!(intensity>0)) return;
    strength = clamp(intensity);
    ctx.setTransform(scaleX,0,0,scaleY,ox,oy);
    paint(time);
  }
  draw.resize = resize;
  resize();
  return draw;
}

const hero=document.querySelector('.art'), photo=hero?.querySelector('.microbe');
const control=hero?.querySelector('.motion-switch');
if(!photo || !control || !window.IntersectionObserver || !window.ResizeObserver ||
   !window.Path2D || !window.requestAnimationFrame) return;
const canvas=document.createElement('canvas');
canvas.className='cell-motion';
canvas.setAttribute('aria-hidden','true');
const ctx=canvas.getContext('2d',{alpha:false});
if(!ctx) return;
const line=hero.querySelector('.leader'), pin=line.querySelectorAll('circle');
const pointerLine=line.querySelector('path');
const originalLine=pointerLine.getAttribute('d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const precision=matchMedia('(hover:hover) and (pointer:fine)');
const storageKey='zz-art-motion';
let play=!reduce.matches && !navigator.connection?.saveData;
try { if(localStorage.getItem(storageKey)==='paused') play=false; } catch (_) {}
let render=null, viewport=null, heroOn=false, broken=false;
let timer=0, previous=0, tick=0, seconds=0, px=0, py=0, aimX=0, aimY=0;
const plates=[...document.querySelectorAll('.plates .cover>span,.topic .cover>span')].map(node=>({
  node, frame:node.closest('[data-plate],.topic'), draw:null, visible:false, t:0, active:false
}));
const label=()=>{
  const en=document.documentElement.lang==='en';
  const name=play?(en?'Pause animations':'暂停动效'):(en?'Play animations':'播放动效');
  control.title=name;
  control.setAttribute('aria-label',name);
  control.dataset.state=play?'playing':'paused';
};
function staticHero() {
  hero.classList.remove('in-motion');
  for(const point of pin) point.removeAttribute('transform');
  pointerLine.setAttribute('d',originalLine);
}
function failSafe() {
  broken=true;
  control.hidden=true;
  staticHero();
}
function measure() {
  const box=hero.getBoundingClientRect(), rect=photo.getBoundingClientRect();
  if(!box.width || !box.height || !rect.width) { viewport=null; return; }
  const style=getComputedStyle(photo);
  const [x,y]=style.objectPosition.split(' ').map(s=>parseFloat(s)*.01);
  const fit=style.objectFit==='contain'?Math.min:Math.max;
  const unit=fit(rect.width/1672,rect.height/941);
  const left=rect.left-box.left+(rect.width-1672*unit)*x;
  const top=rect.top-box.top+(rect.height-941*unit)*y;
  const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(1750000/(box.width*box.height)));
  const w=Math.round(box.width*ratio),h=Math.round(box.height*ratio);
  if(w!==canvas.width) canvas.width=w;
  if(h!==canvas.height) canvas.height=h;
  canvas.style.webkitMaskImage=style.webkitMaskImage||style.maskImage;
  canvas.style.maskImage=style.maskImage||style.webkitMaskImage;
  const r=line.getBoundingClientRect(), k=r.width/130;
  let track=null;
  if(k>0){
    const u=(r.left-box.left+7*k-left)/unit;
    const v=(r.top-box.top+7*k-top)/unit;
    const ax=Math.max(832,Math.min(1050,u));
    const middle=449-(ax-1134)*.745;
    const ay=Math.min(middle+96,Math.max(middle-65,v));
    track={u,v,ax,ay,ratio:unit/k};
  }
  let edge=null;
  if(top>1) {
    edge=ctx.createLinearGradient(0,0,0,941);
    edge.addColorStop(.018,'#fff');
    edge.addColorStop(.098,'rgba(255,255,255,0)');
    edge.addColorStop(.90,'rgba(255,255,255,0)');
    edge.addColorStop(.986,'#fff');
  }
  viewport={w,h,unit,left,top,track,edge,dx:w/box.width,dy:h/box.height};
}
function paint() {
  if(!render || !viewport || broken) return;
  const {w,h,unit,left,top,track,edge,dx,dy}=viewport;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h);
  ctx.setTransform(unit*dx,0,0,unit*dy,left*dx,top*dy);
  const matrix=render(ctx,seconds,px,py);
  if(edge) {
    ctx.fillStyle=edge;
    ctx.fillRect(-100,-140,1900,235);
    ctx.fillRect(-100,846,1900,235);
  }
  if(track) {
    const {u,v,ax,ay,ratio}=track;
    const x=(matrix.a*ax-matrix.b*ay+matrix.x-u)*ratio;
    const y=(matrix.b*ax+matrix.a*ay+matrix.y-v)*ratio;
    const length=Math.max(1,Math.hypot(78-x,78-y));
    const sx=7+x+7*(78-x)/length,sy=7+y+7*(78-y)/length;
    for(const point of pin) point.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
    pointerLine.setAttribute('d','M'+sx.toFixed(2)+' '+sy.toFixed(2)+' L85 85 H129');
  }
  if(!hero.classList.contains('in-motion')) hero.classList.add('in-motion');
}
function init() {
  if(render || broken || !photo.complete || !heroOn || !play || document.hidden) return;
  if(photo.naturalWidth!==1672 || photo.naturalHeight!==941) {failSafe();return;}
  try {
    render=makeSpecimen(photo);
    photo.after(canvas);
    measure();
    paint();
  } catch (_) {failSafe();}
}
function running() {
  return play && !document.hidden && !document.documentElement.classList.contains('modal-open') &&
    ((heroOn && render && !broken && viewport) || plates.some(p=>p.active && p.t<4.8));
}
function sync() {
  if(!document.documentElement.classList.contains('modal-open')) init();
  if(running()) {
    if(!timer) { previous=0; tick=0; timer=requestAnimationFrame(frame); }
  } else {
    if(timer) cancelAnimationFrame(timer);
    timer=0; previous=0;
  }
}
function frame(now){
  timer=0;
  if(!running()) return;
  const step=1000/(precision.matches?60:30);
  if(now-tick<step-1.1){timer=requestAnimationFrame(frame);return;}
  tick=now;
  const dt=previous?Math.min(.065,(now-previous)*.001):0;
  previous=now;
  if(heroOn && !broken && render && viewport) {
    const weight=1-Math.exp(-dt*4.2);
    px+=(aimX-px)*weight; py+=(aimY-py)*weight;
    seconds+=dt;
    try {paint();} catch(_) {failSafe();}
  }
  for (const p of plates) {
    if(!p.active || p.t>=4.8) continue;
    p.t=Math.min(4.8,p.t+dt);
    try {p.draw(p.t,Math.min(1,p.t*3.5,(4.8-p.t)*3));}
    catch (_) {p.t=4.8;p.node.querySelector('canvas')?.remove();p.draw=null;}
  }
  if(running()) timer=requestAnimationFrame(frame);
}
function updatePlate(p,replay=false) {
  const on=p.visible && play && (p.frame.open===true || p.frame.getAttribute('aria-pressed')==='true');
  if(on && (!p.active || replay)) {
    if(!p.draw) p.draw=makePlate(p.node);
    p.draw.resize();
    p.t=0;
  } else if(!on && p.active && p.draw) p.draw(0,0);
  p.active=on;
}
function setMotion(on,reset=false) {
  play=on;
  label();
  if(reset && !on) staticHero();
  for (const p of plates) updatePlate(p);
  sync();
}
control.addEventListener('click',()=>{
  setMotion(!play);
  try {localStorage.setItem(storageKey,play?'playing':'paused');} catch (_) {}
});
const preference=()=>setMotion(!reduce.matches && !navigator.connection?.saveData &&
  (()=>{try{return localStorage.getItem(storageKey)!=='paused';}catch(_){return true;}})(),true);
if(reduce.addEventListener) reduce.addEventListener('change',preference);
else reduce.addListener(preference);
const tabs=new MutationObserver(()=>{
  for(const p of plates) updatePlate(p);
  sync();
});
for(const p of plates) {
  tabs.observe(p.frame,{attributes:true,attributeFilter:['aria-pressed','open']});
  p.frame.addEventListener('pointerenter',()=>{
    if(precision.matches && p.active && p.t>=4.8){updatePlate(p,true);sync();}
  });
}
const sizeObserver=new ResizeObserver(entries=>{
  let adjust=false;
  for(const {target} of entries) {
    const panel=plates.find(p=>p.node===target);
    if(panel){if(panel.active && panel.draw) panel.draw.resize();}
    else adjust=true;
  }
  if(adjust && render && !broken) {
    try{measure();if(hero.classList.contains('in-motion'))paint();}catch(_){failSafe();}
  }
  sync();
});
for(const el of [hero,photo,hero.querySelector('.specimen'),...plates.map(p=>p.node)]) sizeObserver.observe(el);
const visibility=new IntersectionObserver(entries=>{
  for(const item of entries) {
    if(item.target===hero) {heroOn=item.isIntersecting;continue;}
    const p=plates.find(panel=>panel.node.parentElement===item.target);
    if(p) {
      p.visible=item.isIntersecting && item.intersectionRatio>=.12;
      updatePlate(p);
    }
  }
  sync();
},{threshold:[0,.12]});
visibility.observe(hero);
for(const p of plates) visibility.observe(p.node.parentElement);
const pageState=new MutationObserver(()=>{label();sync();});
pageState.observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
document.addEventListener('visibilitychange',sync);
window.addEventListener('pageshow',sync);
photo.addEventListener('load',sync);
photo.addEventListener('error',failSafe,{once:true});
hero.addEventListener('pointermove',e=>{
  if(!play || !heroOn || !precision.matches || e.pointerType!=='mouse')return;
  const r=hero.getBoundingClientRect();
  aimX=((e.clientX-r.left)/r.width-.5)*2;
  aimY=((e.clientY-r.top)/r.height-.5)*2;
},{passive:true});
hero.addEventListener('pointerleave',()=>{aimX=0;aimY=0;});
label();
control.hidden=false;

})();
