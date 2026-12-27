(() => {
'use strict';
// The source photograph defines the resting pose and the coordinate system (1672 x 941).
// Reuse its focal planes at native resolution. All movement is drawn at runtime.
function makeSpecimen(image, overlay=false) {
  const sin = Math.sin, cos = Math.cos, pi = Math.PI;
  const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
  function layer(x,y,w,h,outline) {
    // The native-image renderer needs no photographic textures or pixel reads.
    if (overlay) return null;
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
      p.amplitude=radius*(1-Math.exp(-u*3.85))*Math.min(1,u*5.2);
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
    const beat=line.omega*(.79*t+.093*sin(.82*t+line.omega)+.06*cos(.47*t));
    const envelope=.89+.074*sin(.62*t+a[0].y*.015)+.03*cos(.92*t);
    for(const p of a) {
      const theta=p.angle-beat;
      const wave=envelope*p.amplitude*(sin(theta)+.112*sin(theta*1.52+.3));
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
      const u=t*(.345+.03*(i%7)+.094*z)+i*3.31;
      const v=t*.26+i*1.34;
      const xx=x+19*sin(u)+8*cos(v)+px*(z*29-6);
      const yy=y+15*cos(u*.82)+16*sin(v)+py*(z*20-3);
      spot(c,amber,xx,yy,r*(1+.11*sin(v)),.52+.18*cos(u+.9)+.09*z);
    });
  }

  // Project the curved capsule into the original field of view. Rigid motion
  // preserves the membrane texture. Highlights follow the changing surface normal.
  const cx=1134, cy=449, axis=-.64;
  const ca=cos(axis),sa=sin(axis);
  // A pitched long axis and its perpendicular project onto the focal plane.
  // All roots and the specimen pin use the same basis as the shell.
  function pose(t,px,py) {
    const phase=.69*t+.28*sin(.41*t)+.13*cos(.22*t+.61);
    const travel=14.1*sin(phase)+4.1*sin(1.13*t+.34);
    const depth=22*sin(.49*t-.42)+8*py;
    const angle=.019*sin(phase+.16)+.011*sin(.43*t)-.009*px;
    const pitch=.12*sin(.52*t+.24)+.038*sin(1.15*t)+.039*px;
    const roll=.14*sin(.68*t)+.025*sin(1.23*t)+.06*py;
    const scale=2320/(2320-depth);
    const dx=cos(axis+angle),dy=sin(axis+angle),along=scale*cos(pitch);
    const a=along*dx*ca+scale*dy*sa,b=along*dy*ca-scale*dx*sa;
    const c=along*dx*sa-scale*dy*ca,d=along*dy*sa+scale*dx*ca;
    const tx=cx+travel*ca+4.8*sin(.41*t)+px*12.5;
    const ty=cy+travel*sa+8.7*sin(.56*t+.94)+py*8;
    return {a,b,c,d,x:tx-a*cx-c*cy,y:ty-b*cx-d*cy,roll,pitch};
  }
  const glints=Array.from({length:34},(_,i)=>({
    s:336*sin(i*17.113)+49*cos(i*3.4),
    phi:1.26*sin(1.617*i),radius:3+3.4*(1+sin(i*1.45))
  }));
  function membrane(c,t,p) {
    c.save();
    c.translate(cx,cy); c.rotate(axis);
    // Pinpoints of reflected light at different depths, never a reaction pathway.
    for(let i=0;i<glints.length;i++){
      const {s,phi:base,radius:r}=glints[i];
      const phi=base+p.roll+.03*sin(t*.65+i);
      const z=cos(phi);
      const x=s-118*z*Math.tan(p.pitch)+3.7*sin(t*.59+i*3.1), y=118*sin(phi);
      const f=.5+.5*cos(1.17*t+i*7.272+.65*sin(.39*t+i));
      spot(c,light,x,y,r*2.35,(.09+.27*f*f)*z);
      spot(c,white,x,y,r,(.12+.59*f*f*f)*z);
    }
    for(let i=0;i<3;i++) {
      const u=.48*t+2.094*i;
      const s=323*sin(u)-61*Math.tan(p.pitch), n=120*sin(-.91+p.roll*.58+.056*cos(u+.2));
      c.save(); c.translate(s,n); c.scale(3.8,.73);
      spot(c,white,0,0,32,.12+.18*cos(u)*cos(u)); c.restore();
    }
    c.restore();
  }
  // Only cover the printed filaments, out in the white margin of the image.
  // Their moving counterparts attach at the same roots. The central part of
  // this canvas stays transparent even if the browser drops every texture.
  function margins(c) {
    c.beginPath();
    c.moveTo(-50,632); c.lineTo(673,632); c.lineTo(673,765);
    c.lineTo(703,807); c.lineTo(762,822); c.lineTo(793,838);
    c.lineTo(816,985); c.lineTo(-50,985); c.closePath();
    c.moveTo(1318,490); c.lineTo(1360,489); c.lineTo(1460,430);
    c.lineTo(1475,404); c.lineTo(1475,368); c.lineTo(1564,326);
    c.lineTo(1626,242); c.lineTo(1720,242); c.lineTo(1720,552);
    c.lineTo(1318,552); c.closePath();
    c.fillStyle='#fff'; c.fill();
  }
  return function draw(c,t,px,py) {
    const body=pose(t,px,py);
    if (overlay) {
      // Small overscan keeps the photo edges outside the crop as it turns.
      const k=.64, zoom=1.055;
      body.a=zoom+(body.a-1)*k; body.b*=k;
      body.c*=k; body.d=zoom+(body.d-1)*k;
      body.x=k*body.x+(1-zoom)*cx;
      body.y=k*body.y+(1-zoom)*cy;
      c.save();
      c.transform(body.a,body.b,body.c,body.d,body.x,body.y);
      margins(c);
      for(const f of threads) fiber(c,f,t);
      membrane(c,t,body);
      c.restore();
      suspension(c,t,px,py,false);
      suspension(c,t,px,py,true);
      return body;
    }
    plane(c,far,34*sin(.31*t+.3)-22*px,-14+10*cos(.46*t)-7*py,.049*sin(.45*t),1.055);
    plane(c,distant,15*cos(.46*t)-9*px,-13+8*sin(.7*t)-4*py,0,1.06);
    plane(c,small,26*sin(.55*t+.6)-12*px,19*cos(.55*t+.1)-9*py,.078*sin(.58*t),1+.038*sin(.73*t));
    suspension(c,t,px,py,false);
    c.save();
    c.transform(body.a,body.b,body.c,body.d,body.x,body.y);
    c.drawImage(cell.surface,cell.x,cell.y);
    for(const f of threads) fiber(c,f,t);
    membrane(c,t,body); c.restore();
    plane(c,near,28+19*sin(.46*t)+21*px,21+17*cos(.64*t+.7)+13*py,.02*sin(.44*t),1.098);
    suspension(c,t,px,py,true);
    return body;
  };
}

// Use the same decoded sprite as CSS. Never replace a new asset with old
// frame coordinates when its intrinsic geometry no longer matches.
function plateSource(surface) {
  const value=getComputedStyle(surface).backgroundImage;
  return value?.match(/^url\(["']?([^"']+)["']?\)$/)?.[1];
}

// Each vial has a pinned, curved contact line. A damped pair of slosh
// modes redistributes the surface symmetrically, preserving the fill level.
// Only a narrow band of the liquid is resampled. Glass and labels stay fixed.
function makeVials(image){
  if(!image)return null;
  let layers;
  const {sin,cos,floor,PI,exp}=Math;
  const smooth=n=>n<0?0:n>1?1:n*n*(3-2*n);
  function layer(cx,y,r) {
    const w=r*2,h=82,x0=cx-r,y0=y-60;
    const sheet=document.createElement('canvas');
    sheet.width=w;sheet.height=h;
    const c=sheet.getContext('2d');
    c.drawImage(image,x0,y0,w,h,0,0,w,h);
    const source=c.getImageData(0,0,w,h).data;
    const result=c.createImageData(w,h),data=result.data;
    const columns=Array.from({length:w},(_,i)=>{
      const x=(i+.5-r)/r;
      const pin=smooth((1-Math.abs(x))/.13);
      const rim=60-9.6*(1-Math.sqrt(1-.9*x*x));
      const mode=sin(PI*.5*x),harmonic=sin(PI*x*1.5);
      return {pin,rim,mode,harmonic,glass:smooth((.86-Math.abs(x))/.18)};
    });
    const vertical=Float32Array.from({length:h},(_,j)=>smooth((j-3)/12)*smooth((h-j-4)/14));
    return (ctx,phase,amount,alpha)=>{
      const tilt=sin(phase)*amount;
      const ripple=sin(phase*1.61+.35)*amount;
      const ray=cos(phase-.12)*amount;
      for(let i=0;i<w;i++){
        const {pin,rim,mode,harmonic,glass}=columns[i];
        const rise=pin*(5.4*mode*tilt+1.2*harmonic*ripple);
        const refraction=glass*ray*1.12;
        for(let j=4;j<h-4;j++){
          const p=(j*w+i)*4;
          // Outside the meniscus, liquid and glass blend back into the still.
          const mix=vertical[j]*pin;
          const u=i+refraction*vertical[j]*Math.min(1,(rim-j)*.046);
          const v=j-rise*vertical[j];
          const left=floor(u),top=floor(v),a=u-left,b=v-top;
          const k=(top*w+left)*4,l=k+w*4;
          const aa=(1-a)*(1-b),ab=a*(1-b),ba=(1-a)*b,bb=a*b;
          const light=1+mix*(.028*mode*ray+.019*harmonic*tilt);
          for(let ch=0;ch<3;ch++)
            data[p+ch]=light*(source[k+ch]*aa+source[k+4+ch]*ab+source[l+ch]*ba+source[l+4+ch]*bb);
          data[p+3]=255*mix;
        }
      }
      c.putImageData(result,0,0);
      ctx.globalAlpha=alpha;
      ctx.drawImage(sheet,x0,y0);
      ctx.globalAlpha=1;
      return {tilt,ripple,ray};
    };
  }
  return (ctx,index,phase,amount,alpha)=>{
    if(!image.complete || image.naturalWidth!==1536 || image.naturalHeight!==1024)return;
    layers??=[layer(591,484,81),layer(767,393,85),layer(950,307,85)];
    return layers[index](ctx,phase,amount,alpha);
  };
}

// The tank is the right third of the original illustration. Only composite
// inside the glass. All coordinates here are in that 512px-wide crop.
function makeLiquid(src) {
  if(!src)return null;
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
  const cross=new Float32Array(H),swirl=cross.slice();
  const waveA=ramp(H,j=>sin(.064*(j+Y))),waveB=ramp(H,j=>cos(.064*(j+Y)));
  const pulse=ramp(320,j=>1/(1+7*(j/280)**2));
  const shear=ramp(W,x=>sin(arc[x]*.021));
  function fluid(t,bottom) {
    const travel=75*t+4.7*sin(1.31*t)+3.6*sin(.47*t+.85);
    const current=1+.114*sin(1.02*t+.36)+.076*sin(.71*t);
    const dip=17.7+1.9*sin(.78*t)+.85*cos(2.17*t);
    const orbitalPhase=t*.46+.054*sin(.73*t);
    const wind=.72*sin(1.55*t),direction=sin(2.21*t);
    const swell=sin(.63*t),slide=.67*sin(1.72*t);
    // Project a rotating disk. Faster flow near the shaft, a shallow vortex
    // and travelling waves on the periphery disturb the reflected light.
    for(let j=0;j<320;j++){
      const r=j/280;
      const wake=sin(j*.051-t*4.3);
      const a=orbitalPhase+(1-r)*1.14+.10*sin(t*1.6-j*.019)+.017*wake;
      ca[j]=cos(a);sa[j]=sin(a);
      drop[j]=dip*pulse[j]-2.50+.92*wake;
    }
    for(let j=0;j<H;j++){
      cross[j]=11*sin(j*.057-t*2.9)+6*cos(j*.109-t*2.3);
      swirl[j]=19*sin(j*.034-t*1.8)+6*sin(j*.09+t*2.15);
    }
    for(let x=10;x<511;x++){
      const wall=glass[x];
      if(!wall) continue;
      const dx=x-axis, span=reach[x], s=arc[x], shaft=rod[x];
      const wave=current*4.05*sin(s*.029-t*2.91+.26*swell)+2.06*sin(s*.056-t*4.13+slide)+
        1.0*sin(.103*s-7.4*t)+.62*cos(.162*s-8.7*t);
      const crest=lip[x]+wave*(.34+.66*span)+1.46*sin(s*.016+t*1.86)+wind*shear[x];
      const rear=back[x]+span*(3.3*sin(s*.037+3.6*t)+1.6*sin(s*.079+t*5.2));
      const height=crest-rear;
      front[x]=crest;
      const flow=s-travel+2.31*sin(s*.032-t*2.14);
      const fu=flow+5.7*sin(flow*.04+1.8*t)+1.8*cos(.089*s-6.1*t);
      const f=fu-326*floor(fu/326),fx=floor(f),fa=f-fx;
      const grow=1+.095*sin(flow*.043+t*.67)+.064*cos(.085*flow-.6*t)+.041*sin(.018*s+1.26*t+.27*direction);
      const foamH=(.85+.17*span)*grow;
      const shaftY=749.5+.19*wave-.008*(dx*dx)+.54*(dip-15.2);
      const drift=8.5*sin(x*.029-t*2.54)+4*sin(x*.065-t*5.44)+2*sin(x*.124-t*9.1);
      const curl=13*sin(x*.021-1.94*t)+11*cos(x*.033+2.07*t);
      const skew=span*(1-shaft*.94);
      const start=Math.max(Y,Math.floor(rear-19));
      const lighting=.978+.072*sin(.035*dx-1.37*t)+.066*cos(.074*dx-3.13*t)+.032*sin(.078*flow+1.43*t);
      const col=x*3;
      const local=.041*x-3.78*t;
      const plumeS=sin(local),plumeC=cos(local);
      const vstep=span*560/height;
      const nearShift=x-travel*1.19,farShift=x+47*t;
      for(let y=start;y<bottom;y++) {
        const j=y-Y, p=at(x,y), d=y-crest;
        let red,green,blue,alpha=wall;
        if (d<-1) {
          // The back half of the disk passes behind the metal drive shaft.
          const amount=smooth((y-rear+19)/33)*(1-shaft*smooth((shaftY-y)/7));
          if(amount===0) {dst[p+3]=0;continue;}
          alpha*=amount;
          const z0=vstep*(y-rear)-span*280;
          const rr0=Math.min(319,floor(sqrt(dx*dx+z0*z0)));
          const z=z0-drop[rr0]*6.8;
          const r=Math.min(319,floor(sqrt(dx*dx+z*z)));
          const u=dx*ca[r]-z*sa[r]+cross[j]*.42;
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
          // Two broad, curving streaks of reflected light follow the
          // sloping surface of the vortex. No distortion of the steel.
          const sweep=(u*v*2)/(r*r+450);
          const light=shine*.66+10*broad+11*flicker+24*ripples+9*sat(z*.008)
            +(19*sweep-8)*pulse[r]*sat((r-30)/35);
          const spec=Math.max(0,(light-30)*1.8);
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
          const plumes=field[row*512+((nearShift+cross[j])&511)]
                   +field[row2*512+((farShift+swirl[j])&511)]*.67;
          const shine=skew*(plumes*29+Math.max(0,plumes-.38)*37
            +6*(waveA[j]*plumeC+waveB[j]*plumeS));
          const shallow=sat(1-(d-22)/30);
          const light=shine*(1+.38*shallow)-shallow*10;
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
  const bubbles=Array.from({length:133},(_,i)=>({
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
      if(x<109 || x>=511 || (abs(x-axis)<35 && y<749) || y>=front[floor(x)]-2)continue;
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
    const angle=3.54*t+.14*sin(.86*t);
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
      const age=(t*(.84+.043*b.radius)/b.period+b.phase)%1;
      // The radial flow carries bubbles out from the hub, then back
      // toward the shaft higher up. Their wake drifts around the vessel.
      const angle=b.angle+age*(1.29-.0017*b.radial)+.066*sin(3.7*t+b.offset)+.16*sin(.58*t+.2*b.offset);
      const radius=b.radial+24*sin(PI*age)-7*age*age+4*sin(17*age+b.offset);
      const z=cos(angle), x=axis+radius*sin(angle)+3*sin(age*14+b.offset);
      if(x<111 || x>502)continue;
      const level=front[floor(x)]+24;
      const y=954-(954-(lip[floor(x)]+24))*(.89*age+.11*age*age)+9*z+3.6*sin(b.offset+age*11);
      const r=b.radius*(1+.34*age)*(.97+.12*z);
      const flatten=sat((40-y+level)/40);
      const h=r*(.86+.082*sin(t*7+b.offset)-.19*flatten);
      const fade=sat((x-112)/16)*sat((505-x)/22)*(z<0?1-rod[floor(x)]:1);
      work.globalAlpha=smooth(age*7)*smooth((1-age)*13)*smooth((y-level)/17)*(.64+.16*z)*fade;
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
    if(bottom>882)impeller(t);
    if(bottom>745)streams(t);
    work.restore();
    ctx.globalAlpha=weight;
    ctx.drawImage(work.canvas,0,0,W,bottom-Y,1024,Y,W,bottom-Y);
    ctx.globalAlpha=1;
  };
}

function makePlate(surface,image) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const ctx = canvas.getContext('2d');
  if (!ctx) throw Error('Canvas unavailable');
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(980000/(w*h)));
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
  const vials = [[591,484,630],[767,393,814],[950,307,998]];
  const slosh=classes.contains('pigment')?makeVials(image):null;
  function pigment(t) {
    vials.forEach(([x,y,foot],i)=>{
      const time=t-i*.24, p=time/(4.8-i*.24);
      if(p<=0||p>=1)return;
      const phase=time*(5.42-.39*i)+i*.42;
      const op=clamp(time*3.8)*clamp((1-p)*6);
      const amount=op*Math.exp(-.44*time);
      const optics=slosh?.(ctx,i,phase,amount,strength*op);
      const {tilt=0,ray=0}=optics||{};
      const a=bell(p), u=-51+107*p+8*ray;
      const edge=y-.00185*u*u+tilt*5.3*Math.sin(u*.019);
      glow(x+u,edge-9,43,14,0,.28*a,warm);
      glow(x+u,edge,29,3.4,-.0037*u+.07*tilt,.84*a);
      glow(x+u,427,13,226,0,.19*a);
      glow(x+u-6,413,3,197,0,.16*a);
      glow(x+u*.7,157,32,5,-.03,.40*a);
      // Reflected rays are displaced by surface slope and focus on the table.
      const v=bell((p-.06)/.93);
      const focus=foot+u*.16+10*ray;
      glow(focus,652,25,5,-.05,.48*v);
      glow(focus,695,29,8,.055+.13*tilt,.51*v,warm);
      glow(focus+22+6*ray,734,75,9,.97-.14*tilt,.31*v,warm);
      glow(focus+49,761+6*tilt,78,5,.15+.12*tilt,.22*v,warm);
    });
  }

  const liquid=classes.contains('tank') ? makeLiquid(image) : null;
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

// One clock, separate in-page transport controls. Only the device preference
// informs the rest of the site. A paused drawing never disables another view.
const root=document.documentElement;
const hero=document.querySelector('.art'), photo=hero?.querySelector('.microbe');
const control=hero?.querySelector('.motion-switch');
const controls=[...new Set([control,...document.querySelectorAll('[data-motion-toggle]')].filter(Boolean))];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const precision=matchMedia('(hover:hover) and (pointer:fine)');
const preference=()=> !reduce.matches && !navigator.connection?.saveData;
let play=preference(),heroPlay=play,tankPlay=play;
function announce(){
  root.dataset.motion=play?'playing':'paused';
  document.dispatchEvent(new CustomEvent('portfolio-motion',{detail:play}));
}
// On phones and in embedded browsers keep the decoded <img> as the subject.
// Only the highlights and moving filaments belong to the transparent canvas.
const ua=navigator.userAgent||'';
const overlay=/MicroMessenger|WeChat|wxwork|iPhone|iPad|iPod|Android/i.test(ua) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) || window.innerWidth<=805;
if(overlay && hero)hero.classList.add('photo-motion');
if(!window.IntersectionObserver || !window.ResizeObserver ||
   !window.requestAnimationFrame) {play=false;announce();return;}
const canvas=document.createElement('canvas');
canvas.className='cell-motion';
canvas.setAttribute('aria-hidden','true');
let ctx=null;
try{ctx=canvas.getContext('2d',{alpha:overlay});}catch(_){}
let probe=true, nextProbe=0;
const line=hero?.querySelector('.leader'),pin=line?.querySelectorAll('circle')||[];
const pointerLine=line?.querySelector('path');
const originalLine=pointerLine?.getAttribute('d');
let render=null, viewport=null, heroOn=false, broken=!photo||!control;
let timer=0, previous=0, tick=0, seconds=0, px=0, py=0, aimX=0, aimY=0;
let cost=0,frames=0,load=0,slow=0,fast=0;
const plates=[...document.querySelectorAll('.plates .cover>span,.topic .cover>span')].map(node=>{
  const frame=node.closest('[data-plate],.topic');
  const topic=frame.classList.contains('topic')?frame:
    document.getElementById(frame.getAttribute('aria-controls') || 'topic-'+frame.dataset.plate);
  return {node,frame,topic,continuous:node.parentElement.classList.contains('tank'),
    draw:null,visible:false,t:0,active:false,failed:false,selected:false,lastPaint:-Infinity};
});
const label=()=>{
  const en=root.lang==='en';
  for(const button of controls) {
    const cell=button===control, running=cell?heroPlay:tankPlay;
    const name=en ? (running?'Pause ':'Play ')+(cell?'cell':'bioreactor')+' animation'
      : (running?'暂停':'播放')+(cell?'细胞':'发酵罐')+'动效';
    button.title=name;
    button.setAttribute('aria-label',name);
    button.dataset.state=running?'playing':'paused';
  }
};
function staticHero() {
  hero?.classList.remove('in-motion');
  if(photo?.style)photo.style.transform='';
  hero?.classList.remove('gentle-motion');
  for(const point of pin) point.removeAttribute('transform');
  if(pointerLine)pointerLine.setAttribute('d',originalLine);
}
function failSafe() {
  broken=true;
  staticHero();
  render=null;
  viewport=null;
  canvas.remove?.();
  drift();
}
function drift(){
  if(!broken || !photo || !hero)return;
  if(heroPlay && photo.naturalWidth)hero.classList.add('gentle-motion');
  if(hero.style)hero.style.animationPlayState=unobscured() && heroPlay && heroOn?'running':'paused';
}
function measure() {
  probe=true;
  // Read the original layout, never the box of a rotated previous frame.
  const old=overlay && photo.style.transform;
  if(old)photo.style.transform='';
  const box=hero.getBoundingClientRect(), rect=photo.getBoundingClientRect();
  if(old)photo.style.transform=old;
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
  const r=line?.getBoundingClientRect(), k=r?.width/130;
  let track=null;
  if(k>0 && pointerLine){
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
  const ox=left-(rect.left-box.left), oy=top-(rect.top-box.top);
  viewport={w,h,unit,left,top,track,edge,ox,oy,dx:w/box.width,dy:h/box.height};
}
// Some WebViews silently discard a canvas backing store on backgrounding.
// On the full renderer check the actual output before revealing the canvas,
// on re-entry, and at long intervals. Never read the mobile frame back.
function subjectVisible(x,y) {
  const p=ctx.getImageData(Math.round(x)-6,Math.round(y)-6,12,12).data;
  let n=0;
  for(let i=0;i<p.length;i+=4)if(p[i+3]>128 && p[i]-p[i+2]>70)n++;
  return n>28;
}
function paint() {
  if(!render || !viewport || broken) return;
  const {w,h,unit,left,top,track,edge,dx,dy}=viewport;
  ctx.setTransform(1,0,0,1,0,0);
  if(ctx.isContextLost?.()){failSafe();return;}
  if(overlay) ctx.clearRect(0,0,w,h);
  else {ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h);}
  ctx.setTransform(unit*dx,0,0,unit*dy,left*dx,top*dy);
  const matrix=render(ctx,seconds,px,py);
  if(overlay){
    const {ox,oy}=viewport;
    const {a,b,c,d,x,y}=matrix;
    // Express the specimen pose in the element's CSS pixel coordinates,
    // including the crop from object-fit and object-position.
    const tx=unit*x+(1-a)*ox-c*oy;
    const ty=unit*y-b*ox+(1-d)*oy;
    photo.style.transform='matrix('+[a,b,c,d,tx,ty].join(',')+')';
  }else if(probe || seconds>=nextProbe){
    if(!subjectVisible((left+1134*unit)*dx,(top+449*unit)*dy)){failSafe();return;}
    probe=false;nextProbe=seconds+2;
  }
  if(edge) {
    ctx.fillStyle=edge;
    ctx.fillRect(-100,-140,1900,235);
    ctx.fillRect(-100,846,1900,235);
  }
  if(track) {
    const {u,v,ax,ay,ratio}=track;
    const x=(matrix.a*ax+matrix.c*ay+matrix.x-u)*ratio;
    const y=(matrix.b*ax+matrix.d*ay+matrix.y-v)*ratio;
    const length=Math.max(1,Math.hypot(78-x,78-y));
    const sx=7+x+7*(78-x)/length,sy=7+y+7*(78-y)/length;
    for(const point of pin) point.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
    pointerLine.setAttribute('d','M'+sx.toFixed(2)+' '+sy.toFixed(2)+' L85 85 H129');
  }
  if(!hero.classList.contains('in-motion')) hero.classList.add('in-motion');
}
const unobscured=()=>!document.hidden && !root.classList.contains('modal-open');
function init(){
  if(render || broken || !photo.complete || !heroPlay || !heroOn || !unobscured()) return;
  if(!photo.naturalWidth)return;
  if(!ctx || photo.naturalWidth!==1672 || photo.naturalHeight!==941){failSafe();return;}
  try {
    render=makeSpecimen(photo,overlay);
    photo.after(canvas);
    measure();
    paint();
  }catch(_){failSafe();}
}
const liveHero=()=>heroPlay && heroOn && render && !broken && viewport;
const animating=p=>p.active && !p.failed && (p.continuous || p.t<4.8);
const running=()=>unobscured() && (liveHero() || plates.some(animating));
function sync(){
  init();
  drift();
  if(running()){
    if(!timer){previous=0;tick=0;timer=requestAnimationFrame(frame);}
  } else {
    if(timer)cancelAnimationFrame(timer);
    timer=0;previous=0;
  }
}
// Use a rolling cost with hysteresis. A single expensive decode or a resize
// does not permanently reduce the frame rate. Do not allocate a second clock.
function adapt(elapsed) {
  if(elapsed<=0 || elapsed>250)return;
  cost=frames?cost*.89+elapsed*.11:Math.min(12,elapsed);
  frames++;
  if(frames<15)return;
  slow=cost>(load?17:10)?slow+1:0;
  fast=cost<(load===2?12:7)?fast+1:0;
  if(slow>9){load=Math.min(2,load+1);slow=0;}
  if(fast>60){load=Math.max(0,load-1);fast=0;}
}
function failure(p){
  p.failed=true;p.active=false;
  p.node.querySelector('canvas')?.remove();p.draw=null;
}
function frame(now){
  timer=0;
  if(!running())return;
  const high=precision.matches && liveHero();
  const fps=load===2?15:load===1?(high?30:20):high?60:30;
  const step=1000/fps;
  if(now-tick<step-1.1){timer=requestAnimationFrame(frame);return;}
  const start=performance.now();
  tick=now;
  const dt=previous?Math.min(.09,(now-previous)*.001):0;
  previous=now;
  if(liveHero()){
    const weight=1-Math.exp(-dt*4.7);
    px+=(aimX-px)*weight;py+=(aimY-py)*weight;
    seconds+=dt;
    try {paint();}catch(_){failSafe();}
  }
  for(const p of plates) {
    if(!animating(p))continue;
    p.t=p.continuous?p.t+dt:Math.min(4.8,p.t+dt);
    if(now-p.lastPaint<32 && (p.continuous || p.t<4.8))continue;
    p.lastPaint=now;
    try {p.draw(p.t,Math.min(1,p.t*3.5,p.continuous?1:(4.8-p.t)*3));}
    catch(_){failure(p);}
  }
  adapt(performance.now()-start);
  if(running())timer=requestAnimationFrame(frame);
}
// The six covers share one source. Enroll the effect clock only once an
// image has actually decoded. A stalled download costs no animation frames.
let plate=null, request=null, source='', retryCount=0, retryTimer=0;
function requestPlate(node) {
  if(request || plate || retryTimer || retryCount>1 || document.hidden)return;
  source ||= plateSource(node);
  if(!source)return;
  const retry=retryCount>0;
  const src=retry ? root.dataset.plateFallback ||
    source+(source.includes('?')?'&':'?')+'retry='+Date.now() : source;
  const image=new Image();
  request=image;
  image.decoding='async';
  // A WebView can suspend a pending image while switching networks without
  // reporting a load error. Give the alternate source its own bounded attempt.
  const deadline=window.setTimeout?.(failed,12000);
  function failed() {
    if(image!==request)return;
    window.clearTimeout?.(deadline);
    request=null;
    retryCount++;
    if(retryCount===1 && navigator.onLine!==false){
      retryTimer=setTimeout(()=>{
        retryTimer=0;
        if(plates.some(p=>p.visible))requestPlate(node);
      },850);
    }
  }
  function ready() {
    if(image!==request)return;
    if(image.naturalWidth!==1536 || image.naturalHeight!==1024){failed();return;}
    window.clearTimeout?.(deadline);
    plate=image;
    request=null;
    for(const p of plates){
      if(retry)p.node.style.backgroundImage='url("'+src+'")';
      updatePlate(p);
    }
    sync();
  }
  image.onload=()=>{
    if(image!==request)return;
    if(image.decode)image.decode().then(ready,()=>image.naturalWidth?ready():failed());
    else ready();
  };
  image.onerror=failed;
  try{image.src=src;}catch(_){failed();}
}
function updatePlate(p,replay=false,reset=false){
  if(p.failed)return;
  const selected=p.topic?.open!==false &&
    (p.frame.open===true || p.frame.getAttribute('aria-pressed')==='true');
  if(p.visible && !plate)requestPlate(p.node);
  const on=p.visible && selected && (p.continuous?tankPlay:play) && !!plate;
  try {
    if(!selected || reset || replay) {
      if(p.draw && p.t>0)p.draw(0,0);
      p.t=0;p.lastPaint=-Infinity;
    }
    if(on && (!p.active || replay)){
      if(!p.draw)p.draw=makePlate(p.node,plate);
      else p.draw.resize();
      if(!p.continuous && p.t>=4.8)p.t=0;
      p.lastPaint=-Infinity;
    }
  }catch(_){failure(p);return;}
  p.selected=selected;
  p.active=on;
}
for(const button of controls){
  button.hidden=false;
  button.addEventListener('click',()=>{
    if(button===control)heroPlay=!heroPlay;
    else {
      tankPlay=!tankPlay;
      for(const p of plates)if(p.continuous)updatePlate(p);
    }
    label();
    sync();
  });
}
function changed(){
  const on=preference();
  if(on===play)return;
  heroPlay=tankPlay=play=on;
  if(!play)staticHero();
  for(const p of plates)updatePlate(p,false,!play);
  label();announce();sync();
}
if(reduce.addEventListener)reduce.addEventListener('change',changed);
else reduce.addListener(changed);
navigator.connection?.addEventListener?.('change',changed);
const tabs=new MutationObserver(()=>{
  for(const p of plates)updatePlate(p);
  sync();
});
for(const p of plates){
  tabs.observe(p.frame,{attributes:true,attributeFilter:['aria-pressed','open']});
  if(p.topic && p.topic!==p.frame)tabs.observe(p.topic,{attributes:true,attributeFilter:['open']});
  p.frame.addEventListener('pointerenter',()=>{
    if(precision.matches && !p.continuous && p.active && p.t>=4.8){updatePlate(p,true);sync();}
  });
}
function fitPlate(p){
  if(!p.draw || p.failed || !p.selected || !p.visible)return;
  try{
    p.draw.resize();
    if(!p.active && p.t>0)p.draw(p.t,Math.min(1,p.t*3.5,p.continuous?1:(4.8-p.t)*3));
  }catch(_){failure(p);}
}
const sizeObserver=new ResizeObserver(entries=>{
  let adjust=false;
  for(const {target} of entries){
    const panel=plates.find(p=>p.node===target);
    if(panel)fitPlate(panel);
    else adjust=true;
  }
  if(adjust && render && !broken){
    try{measure();if(hero.classList.contains('in-motion'))paint();}catch(_){failSafe();}
  }
  sync();
});
const aspect=matchMedia('(min-aspect-ratio: 2/1)');
aspect.addEventListener?.('change',()=>plates.forEach(fitPlate));
for(const el of [hero,photo,hero?.querySelector('.specimen'),...plates.map(p=>p.node)])if(el)sizeObserver.observe(el);
const visibility=new IntersectionObserver(entries=>{
  for(const item of entries){
    const ratio=item.intersectionRatio ?? 1;
    if(item.target===hero){
      heroOn=item.isIntersecting && ratio>=.12;
      if(heroOn)probe=true;
      continue;
    }
    const p=plates.find(panel=>panel.node.parentElement===item.target);
    if(p){
      // A narrow strip of the tank lid can be visible without any liquid.
      const b=item.boundingClientRect,r=item.intersectionRect;
      const below=p.continuous && b && r && r.bottom-b.top<.50*b.height;
      p.visible=item.isIntersecting && ratio>=.12 && !below;
      updatePlate(p);
    }
  }
  sync();
},{threshold:[0,.12,.5,.58],rootMargin:'-60px 0px 0px 0px'});
if(hero)visibility.observe(hero);
for(const p of plates)visibility.observe(p.node.parentElement);
const pageState=new MutationObserver(()=>{label();sync();});
pageState.observe(root,{attributes:true,attributeFilter:['lang','class']});
function recover(event){
  probe=true;
  if(!document.hidden && !plate && !request && !retryTimer){
    if(event?.type!=='load')retryCount=0;
    const visible=plates.find(p=>p.visible);
    if(visible)requestPlate(visible.node);
  }
  if(!document.hidden && !broken && render && heroOn && hero.classList.contains('in-motion')){
    try{measure();paint();}catch(_){failSafe();}
  }
  sync();
}
canvas.addEventListener?.('contextlost',failSafe);
document.addEventListener('visibilitychange',recover);
window.addEventListener('pageshow',recover);
window.addEventListener('focus',recover);
photo?.addEventListener('load',recover);
const externalRecovery=photo?.dataset?.recovery==='inline';
if(!externalRecovery) {
  let retried=false;
  function retryPhoto(){
    if(!photo || photo.naturalWidth || !photo.complete)return;
    if(!retried && photo.dataset?.fallback){
      retried=true;
      photo.src=photo.dataset.fallback;
    }else failSafe();
  }
  photo?.addEventListener('error',retryPhoto);
  retryPhoto();
}
window.addEventListener('online',event=>{
  if(!externalRecovery && !photo?.naturalWidth && photo?.complete && photo.dataset?.fallback){
    photo.src=photo.dataset.fallback;
  }
  recover(event);
});
hero?.addEventListener('pointermove',e=>{
  if(!heroPlay || !heroOn || !precision.matches || e.pointerType!=='mouse')return;
  const r=hero.getBoundingClientRect();
  aimX=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));
  aimY=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
},{passive:true});
hero?.addEventListener('pointerleave',()=>{aimX=0;aimY=0;});
label();
announce();

})();
