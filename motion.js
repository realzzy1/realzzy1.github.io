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

// The tank is the right third of the original illustration. Only composite
// inside the glass. All coordinates here are in that 512px-wide crop.
function makeLiquid(surface) {
  const url = getComputedStyle(surface).backgroundImage?.match(/^url\(["']?([^"']+)["']?\)$/);
  if (!url) return null;
  const src = new Image();
  src.src = url[1];
  let render;
  return (ctx,t,intensity,bottom)=>{
    if (!src.complete) return;
    if (src.naturalWidth!==1536 || src.naturalHeight!==1024) throw Error('Unexpected plate dimensions');
    if (!render) render=liquidScene(src);
    render(ctx,t,intensity,bottom);
  };
}
function liquidScene(src) {
  const {sin,cos,sqrt,abs,floor,PI}=Math;
  const TAU=PI*2, W=512, Y=656, H=1024-Y, axis=277;
  const sat=x=>x>1?1:x<0?0:x;
  const smooth=x=>{x=sat(x);return x*x*(3-2*x)};
  const make=(width,height)=>{
    const layer=document.createElement('canvas');
    layer.width=width;layer.height=height;
    return layer.getContext('2d');
  };
  const work=make(W,H);
  work.drawImage(src,1024,Y,W,H,0,0,W,H);
  const photo=work.getImageData(0,0,W,H).data;
  const film=work.createImageData(W,H), dst=film.data;
  const at=(x,y)=>((y-Y)*W+x)*4;
  const ramp=(n,fn)=>Float32Array.from({length:n},(_,j)=>fn(j));

  // Unroll the photographed foam to a straight, seamless strip. Reproject it
  // onto the front arc instead of shifting the entire photograph sideways.
  const edge=[[110,746],[135,751],[171,756],[202,755],[222,756],[248,761],
    [271,765],[307,767],[339,767],[368,765],[407,760],[446,753],[477,749],[511,739]];
  function trace(x){
    for(let i=1;i<edge.length;i++){
      const [a,b]=edge[i-1], [c,d]=edge[i];
      if (x<=c) return b+(d-b)*(x-a)/(c-a);
    }
    return 739;
  }
  function tile(width,height,x0,y0,arc=false) {
    const strip=new Uint8ClampedArray(width*height*4);
    for(let i=0;i<width;i++){
      const x=x0+i, f=smooth((i-width+29)/28);
      const start=Math.round(y0+(arc?trace(x):0));
      const prev=Math.round(y0+(arc?trace(x-width):0));
      for(let j=0;j<height;j++){
        const a=at(x,start+j), b=at(x-width,prev+j);
        for(let k=0;k<3;k++){
          const value=photo[a+k];
          strip[(j*width+i)*4+k]=f?value+(photo[b+k]-value)*f:value;
        }
      }
    }
    return strip;
  }
  const foam=tile(326,56,145,-9,true);
  const wet=tile(108,49,349,702);
  // Filter specular light in the depth direction to avoid aliasing at the
  // shallow viewing angle. The light field wraps around the moving surface.
  const lightMap=ramp(108*49,index=>{
    let sum=0;
    for(let i=-3;i<=3;i++){
      const k=(index+108*49+i)%(108*49);
      sum+=wet[4*k+1]*(4-abs(i))/16;
    }
    return sum-61;
  });
  const arc=ramp(W,x=>277*Math.asin((x-axis)/281));
  const lip=ramp(W,x=>765-.00056*(x-286)*(x-286));
  const back=ramp(W,x=>700+.00046*(x-276)*(x-276));
  const glass=ramp(W,x=>smooth((x-10)/20)*smooth((511-x)/10)*
      (x<90?smooth((71-x)/3):smooth((x-107)/3)));
  const rod=ramp(W,x=>smooth((35-abs(x-axis))/6));
  const reach=ramp(W,x=>sqrt(1-((x-axis)/281)**2));
  const front=new Float32Array(W);
  // Column lighting preserves the red glass and the fixed shaft, without
  // duplicating the old stationary bubbles under the new moving ones.
  const base=new Float32Array(W*3);
  for(let x=0;x<W;x++){
    const rows=[];
    for(let y=803;y<894;y+=2) rows.push(at(x,y));
    rows.sort((a,b)=>(photo[a]+photo[a+1]*2)-(photo[b]+photo[b+1]*2));
    for(let k=0;k<3;k++){
      for(let n=9;n<31;n++)base[x*3+k]+=photo[rows[n]+k]/22;
    }
  }
  const bulk=base.slice();
  for(let x=10;x<W-10;x++){
    if(x<112||x>463||rod[x]>.01) continue;
    for(let k=0;k<3;k++){
      let sum=0;
      for(let i=-9;i<=9;i++)sum+=base[(x+i)*3+k];
      bulk[x*3+k]=base[x*3+k]*.36+sum*(.64/19);
    }
  }
  // A periodic illumination field carried by the return flow under the surface.
  let seed=3917;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const field=new Float32Array(512*256);
  for(const spacing of [64,32,16,8,4]){
    const nx=512/spacing, ny=256/spacing;
    const noise=ramp(nx*ny,()=>rand()-.5);
    for(let y=0;y<256;y++){
      const b=floor(y/spacing), v=smooth(y/spacing-b);
      for(let x=0;x<512;x++){
        const a=floor(x/spacing),u=smooth(x/spacing-a);
        const left=b*nx, right=(b+1)%ny*nx, n=(a+1)%nx;
        const p=noise[left+a]*(1-u)+noise[left+n]*u;
        const q=noise[right+a]*(1-u)+noise[right+n]*u;
        field[y*512+x]+=(p+(q-p)*v)*sqrt(spacing/64);
      }
    }
  }
  const ca=new Float32Array(320), sa=ca.slice(), drop=ca.slice();
  const cross=new Float32Array(H), swirl=cross.slice();
  function fluid(t,bottom) {
    const travel=83*t+5*sin(1.54*t);
    // Project a rotating disk. Faster flow near the shaft, a shallow vortex
    // and travelling waves on the periphery disturb the reflected light.
    for(let j=0;j<320;j++){
      const r=j/280;
      const wake=sin(j*.051-t*4.3);
      const a=t*.44+(1-r)*.84+.13*sin(t*1.7-j*.019)+.024*wake;
      ca[j]=cos(a);sa[j]=sin(a);
      drop[j]=14/(1+7*r*r)-2.1+.82*wake;
    }
    for(let j=0;j<H;j++){
      cross[j]=11*sin(j*.057-t*2.9)+6*cos(j*.109-t*2.3);
      swirl[j]=19*sin(j*.034-t*1.8)+6*sin(j*.09+t*2.15);
    }
    for(let x=10;x<511;x++){
      const wall=glass[x];
      if(!wall) continue;
      const dx=x-axis, span=reach[x], s=arc[x], shaft=rod[x];
      const wave=4.2*sin(s*.029-t*3.22)+2.2*sin(s*.056-t*4.48+.64*sin(1.72*t))+
        1.0*sin(.103*s-7.4*t)+.62*cos(.162*s-8.7*t);
      const crest=lip[x]+wave*(.36+.64*span)+1.8*sin(s*.016+t*2.3);
      const rear=back[x]+span*(3.3*sin(s*.037+3.6*t)+1.6*sin(s*.079+t*5.2));
      const height=crest-rear;
      front[x]=crest;
      const flow=s-travel;
      const fu=flow+5.7*sin(flow*.04+1.8*t)+1.8*cos(.089*s-6.1*t);
      const f=fu-326*floor(fu/326),fx=floor(f),fa=f-fx;
      const grow=1+.105*sin(flow*.043+t*.67)+.066*cos(.085*flow-.6*t);
      const foamH=(.85+.17*span)*grow;
      const shaftY=750+.21*wave-.008*(dx*dx);
      const drift=8.5*sin(x*.029-t*2.54)+4*sin(x*.065-t*5.44)+2*sin(x*.124-t*9.1);
      const curl=13*sin(x*.021-1.94*t)+11*cos(x*.033+2.07*t);
      const skew=span*(1-shaft*.94);
      const start=Math.max(Y,Math.floor(rear-19));
      const lighting=.985+.085*sin(.035*dx-1.4*t)+.08*cos(.074*dx-3.2*t);
      const col=x*3;
      for(let y=start;y<bottom;y++) {
        const j=y-Y, p=at(x,y), d=y-crest;
        let red,green,blue,alpha=wall;
        if (d<-1) {
          // The back half of the disk passes behind the metal drive shaft.
          const amount=smooth((y-rear+19)/33)*(1-shaft*smooth((shaftY-y)/7));
          if(amount===0) {dst[p+3]=0;continue;}
          alpha*=amount;
          const z0=span*280*(2*(y-rear)/height-1);
          const rr0=Math.min(319,floor(sqrt(dx*dx+z0*z0)));
          const z=z0-drop[rr0]*6.8;
          const r=Math.min(319,floor(sqrt(dx*dx+z*z)));
          const u=dx*ca[r]-z*sa[r]+cross[j]*.44;
          const v=dx*sa[r]+z*ca[r];
          const ripples=field[((y*2+drift)&255)*512+((x+travel*.74+cross[j])&511)];
          const ty=Math.min(47.9,Math.max(0,24+v*.054+drift*.47+4.2*ripples));
          const tx=u-108*floor(u/108);
          const k=floor(ty)*108+floor(tx),l=floor(tx)<107?k+1:k-107;
          const a=tx-floor(tx),b=ty-floor(ty);
          const sky=lightMap[k]*(1-a)+lightMap[l]*a;
          const shine=sky+(lightMap[k+108]*(1-a)+lightMap[l+108]*a-sky)*b;
          const broad=sin(dx*.028+z*.027-t*2.7+ripples);
          const flicker=sin(.072*u+.055*v+drift*.27)+.65*cos(.052*v+3.8*t);
          const light=shine*.69+11*broad+12*flicker+27*ripples+9*sat(z*.008);
          const spec=Math.max(0,(light-31)*1.9);
          red=132+light*1.53+spec;
          green=39+light*.85+spec*.92;
          blue=20+light*.69+spec*.87;
          // Preserve the stationary condensation and warm reflections on glass.
          const frost=.34+.41*sat((photo[p+2]-89)/77)+.16*(1-span);
          red+=(photo[p]-red)*frost;
          green+=(photo[p+1]-green)*frost;
          blue+=(photo[p+2]-blue)*frost;
        } else {
          const row=(y+drift+curl*.56+t*27)&255;
          const row2=(y+curl-t*17+swirl[j]*.24)&255;
          const plumes=field[row*512+((x-travel*1.24+cross[j])&511)]
                   +field[row2*512+((x+54*t+swirl[j])&511)]*.65;
          const shine=skew*(plumes*27+Math.max(0,plumes-.38)*32
            +6*sin(.064*y+.041*x-4.1*t));
          const shallow=sat(1-(d-22)/30);
          const light=shine*(1+.4*shallow)-shallow*10;
          red=bulk[col]+light;
          green=bulk[col+1]+light*.58;
          blue=bulk[col+2]+light*.21;
        }
        const fy=d/foamH+9;
        if(fy>1 && fy<51){
          const v=floor(fy),w=fy-v;
          const k=(v*326+fx)*4, l=fx<325?k+4:k-1300;
          const opacity=smooth((fy-1)/7)*smooth((51-fy)/12);
          const a=(1-fa)*(1-w)*lighting, b=fa*(1-w)*lighting;
          const c=(1-fa)*w*lighting, e=fa*w*lighting;
          const fr=foam[k]*a+foam[l]*b+foam[k+1304]*c+foam[l+1304]*e;
          const fg=foam[k+1]*a+foam[l+1]*b+foam[k+1305]*c+foam[l+1305]*e;
          const fb=foam[k+2]*a+foam[l+2]*b+foam[k+1306]*c+foam[l+1306]*e;
          red+=(fr-red)*opacity;green+=(fg-green)*opacity;blue+=(fb-blue)*opacity;
        }
        dst[p]=red;dst[p+1]=green;dst[p+2]=blue;dst[p+3]=255*alpha;
      }
      for(let y=Y;y<start;y++)dst[at(x,y)+3]=0;
    }
    work.putImageData(film,0,0,0,0,W,bottom-Y);
  }
  // A bubble refracts the liquid at the rim. Use two soft reflections and
  // a warm caustic at the base, with a fainter highlight on the far side.
  function lens() {
    const g=make(64,64);
    const r=g.createRadialGradient(32,32,1,32,32,32);
    for(const [k,c] of [[0,'#ea490432'],[.49,'#ff702535'],[.73,'#65080076'],
      [.82,'#580a0072'],[.87,'#ff6c1580'],[.93,'#f8853030'],[1,'#fe710000']])r.addColorStop(k,c);
    g.fillStyle=r;g.fillRect(0,0,64,64);
    function reflection(x,y,w,h,a,hot){
      g.save();g.translate(x,y);g.rotate(a);g.scale(w,h);
      const v=g.createRadialGradient(0,0,0,0,0,1);
      v.addColorStop(0,hot);v.addColorStop(.45,'#ff7210cb');v.addColorStop(1,'#ff802100');
      g.fillStyle=v;g.fillRect(-1,-1,2,2);g.restore();
    }
    reflection(19,19,17,13,-.8,'#ffda80');
    reflection(29,50,24,11,.08,'#ff8623ca');
    reflection(50,28,6,9,-.1,'#ffce839c');
    return g.canvas;
  }
  const bubble=lens(), farBubble=make(11,10);
  farBubble.drawImage(bubble,0,0,11,10);
  const bubbles=Array.from({length:137},(_,i)=>({
    radius:1.7+rand()**3*(i%7===0?10.2:5.7),phase:rand(),
    period:1.1+rand()*1.52,angle:i%3===0?-1.75+rand()*.92:i%3===1?.63+rand()*1.29:-3.11+rand()*TAU,
    radial:68+rand()*137,offset:rand()*TAU
  }));
  const glint=make(48,20);
  const g=glint.createRadialGradient(24,10,0,24,10,10);
  g.addColorStop(0,'#fffee7');g.addColorStop(.27,'#ffdb8bbb');g.addColorStop(1,'#ff9a3700');
  glint.translate(24,10);glint.scale(2.4,1);glint.translate(-24,-10);
  glint.fillStyle=g;glint.fillRect(14,0,20,20);
  function reflections(t) {
    for(let i=0;i<81;i++){
      const theta=i*2.39996+t*(.40+.041*(i%5));
      const r=45+(i*121%209),z=r*cos(theta);
      const x=axis+r*sin(theta), y=731+.119*z+drop[r]+3.8*sin(.089*x-t*4.7+i);
      if((abs(x-axis)<35 && y<749) || y>=front[floor(x)]-2)continue;
      const a=.5+.5*sin(theta*5.5+i*4.53+sin(t*3.45+i)*1.5);
      const w=(4+i%11)*(.42+a),h=w*(.33+.14*cos(i*43.1));
      work.globalAlpha=a*a*sat((front[floor(x)]-y-1)/9)*.74*sat((abs(x-axis)-32)/10+sat((y-748)/5));
      work.drawImage(glint.canvas,x-w,y-Y-h,w*2,h*2);
    }
  }
  const blades=make(156,43);
  function impeller(t) {
    // Project pitched blades at four positions on the rotor. The near pair
    // passes over the hub, while the far pair is occluded by it.
    const angle=3.62*t;
    const c=blades;
    c.clearRect(0,0,156,43);
    c.save();c.scale(.5,.5);c.translate(156,40);
    for(const near of [false,true]){
      if(near){
        c.globalAlpha=.86;
        c.drawImage(src,1261,899,80,53,-40,-22,80,53);
        c.globalAlpha=.92;c.drawImage(glint.canvas,-48,-15,58,12);
      }
      for(let i=0;i<4;i++){
        const u=angle+i*PI*.5;
        const dx=sin(u),dz=cos(u);
        if((dz>0)!==near)continue;
        const x=dx*140,y=dz*17;
        const w=16*dz,h=2.8*dx;
        c.globalAlpha=.45+.17*dz;
        c.beginPath();
        c.moveTo(dx*21-w,-8-h);
        c.lineTo(x-w,-8+y-h);
        c.quadraticCurveTo(x*1.02,-5+y,x+w,y+h+11);
        c.lineTo(dx*21+w,11+h);
        c.closePath();
        const shine=c.createLinearGradient(x,y-11,x,y+12);
        shine.addColorStop(0,'#ff6f08');shine.addColorStop(.35,'#620600');shine.addColorStop(.76,'#550700');shine.addColorStop(1,'#ad2300');
        c.fillStyle=shine;c.fill();
        c.globalAlpha=.43*abs(dx);
        c.drawImage(glint.canvas,x*.85-30,y*.85-12,60,12);
      }
    }
    c.restore();
    work.globalAlpha=.89;
    work.drawImage(c.canvas,axis-156,881-Y,312,86);
  }
  function streams(t) {
    for(const b of bubbles){
      const age=(t/b.period+b.phase)%1;
      const angle=b.angle+age*1.08+.055*sin(4.1*t+b.offset);
      const radius=b.radial+22*sin(PI*age)+4*sin(19*age+b.offset);
      const z=cos(angle), x=axis+radius*sin(angle)+3*sin(age*14+b.offset);
      if(x<111 || x>502)continue;
      const level=front[floor(x)]+24;
      const y=954-(954-(lip[floor(x)]+28))*age+9*z+4*sin(b.offset+age*11);
      const r=b.radius*(1+.34*age)*(.97+.12*z);
      const h=r*(.83+.1*sin(t*10+b.offset));
      const fade=sat((x-112)/16)*sat((505-x)/22)*(z<0?1-rod[floor(x)]:1);
      work.globalAlpha=sat(age*7)*sat((1-age)*16)*sat((y-level)/15)*(.67+.16*z)*fade;
      work.drawImage(z<.63?farBubble.canvas:bubble,x-r,y-h-Y,r*2,h*2);
      if(r>3.8) {
        work.globalAlpha*=.19+.12*sin(b.offset+age*23);
        work.drawImage(glint.canvas,x-2.5*r,y-h*.35-r*1.1-Y,4*r,2.5*r);
      }
    }
  }
  return (ctx,t,weight,bottom=1024)=>{
    bottom=Math.min(1024,Math.ceil(bottom)+2);
    if(bottom<=Y)return;
    fluid(t,bottom);
    work.save();
    work.beginPath();work.rect(109,0,402,H);work.clip();
    reflections(t);
    impeller(t);
    streams(t);
    work.restore();
    ctx.globalAlpha=weight;
    ctx.drawImage(work.canvas,0,0,W,bottom-Y,1024,Y,W,bottom-Y);
    ctx.globalAlpha=1;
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

  const liquid=classes.contains('tank') ? makeLiquid(surface) : null;
  const paint=classes.contains('protein') ? protein : pigment;
  function draw(time,intensity) {
    if (!ready) return;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (!(intensity>0)) return;
    strength = clamp(intensity);
    ctx.setTransform(scaleX,0,0,scaleY,ox,oy);
    if(liquid) liquid(ctx,time,strength,(canvas.height-oy)/scaleY);
    else if(!classes.contains('tank')) paint(time);
    else throw Error('Missing tank artwork');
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
  node, continuous:node.parentElement.classList.contains('tank'), frame:node.closest('[data-plate],.topic'), draw:null, visible:false, t:0, active:false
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
    ((heroOn && render && !broken && viewport) || plates.some(p=>p.active && !p.failed && (p.continuous || p.t<4.8)));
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
  const step=1000/(precision.matches && (heroOn || plates.some(p=>p.active && !p.continuous))?60:30);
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
    if(!p.active || p.failed || (!p.continuous && p.t>=4.8)) continue;
    p.t=p.continuous?p.t+dt:Math.min(4.8,p.t+dt);
    if(p.continuous && now-p.lastPaint<32) continue;
    p.lastPaint=now;
    try {p.draw(p.t,Math.min(1,p.t*3.5,p.continuous?1:(4.8-p.t)*3));}
    catch (_) {p.failed=true;p.node.querySelector('canvas')?.remove();p.draw=null;}
  }
  if(running()) timer=requestAnimationFrame(frame);
}
function updatePlate(p,replay=false) {
  const on=!p.failed && p.visible && play && (p.frame.open===true || p.frame.getAttribute('aria-pressed')==='true');
  if(on && (!p.active || replay)) {
    if(!p.draw) p.draw=makePlate(p.node);
    p.draw.resize();
    p.t=0;p.lastPaint=-Infinity;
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
    if(precision.matches && !p.continuous && p.active && p.t>=4.8){updatePlate(p,true);sync();}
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
