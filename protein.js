(() => {
'use strict';
// PDB 2VNP, A chain. J. de Ruyck, Y. Oudjama, J. Wouters (2008).
// https://doi.org/10.2210/pdb2VNP/pdb  ·  Coordinate data from wwPDB.
// Rows contain deposited Cα (Å), peptide plane guide (×99), and cartoon
// class from HELIX / SHEET records. No missing residues filled.
function backbone(){return [
[4.899,4.456,23.808,67,-35,-64,0],
[5.818,1.18,25.441,-95,26,5,2],
[4.282,-2.038,26.64,99,-1,8,2],
[4.673,-3.467,30.109,-79,-58,-12,2],
[6.282,-6.889,30.014,11,45,88,2],
[5.111,-9.697,32.237,28,-39,-87,2],
[6.248,-13.175,33.312,-91,38,7,0],
[4.2,-16.399,33.392,-97,-17,-9,0],
[2.929,-15.397,36.819,-51,30,80,0],
[1.697,-11.964,35.482,-47,83,25,0],
[4.456,-10.058,37.315,67,-41,-60,0],
[5.871,-6.927,35.505,45,-7,88,2],
[9.518,-7.604,34.379,99,5,3,2],
[10.167,-4.287,32.53,-96,-24,-3,2],
[9.019,-2.462,29.4,97,-20,2,2],
[9.727,-2.422,25.624,-97,12,14,2],
[9.004,0.187,22.935,15,-88,-42,2],
[5.447,-0.613,21.681,-22,-96,-12,1],
[6.059,-0.991,17.894,-22,-84,-48,1],
[9.295,-3.024,18.426,38,-88,-26,1],
[7.644,-5.284,21.011,-6,-94,29,1],
[5.228,-6.828,18.401,23,58,-77,1],
[7.007,-9.38,16.275,-92,-26,26,0],
[7.044,-13.0,15.261,-26,-95,4,0],
[7.653,-13.831,18.889,52,-12,84,0],
[6.013,-11.148,20.951,-44,-86,20,0],
[6.847,-11.458,24.67,-47,79,-36,0],
[3.873,-11.532,27.063,82,42,36,0],
[2.687,-8.041,27.955,-78,-57,-22,2],
[-0.055,-5.765,29.326,45,68,-57,2],
[-3.013,-4.727,27.065,-10,-27,95,0],
[-6.802,-3.929,27.497,37,30,-87,2],
[-9.938,-4.327,25.364,-19,-19,95,2],
[-13.082,-2.291,25.72,24,7,-96,2],
[-16.561,-2.78,24.251,-33,14,92,2],
[-18.24,0.618,23.753,-22,-48,-84,2],
[-22.031,0.978,23.688,28,70,64,2],
[-24.191,3.991,22.61,-27,-81,50,0],
[-27.363,5.359,24.352,-70,-23,66,0],
[-29.412,2.88,22.299,-58,-73,-33,0],
[-27.322,-0.11,23.612,28,-94,11,0],
[-25.669,-0.697,20.256,45,78,41,0],
[-22.082,-1.942,20.189,-39,-7,-91,2],
[-19.426,0.022,18.336,70,-33,62,2],
[-17.511,-2.38,16.064,-38,69,-60,2],
[-14.4,-0.971,14.46,19,-94,26,2],
[-12.194,-1.909,11.523,10,96,-23,2],
[-8.556,-1.207,12.341,-16,-51,-83,2],
[-6.668,1.08,9.825,36,-79,48,0],
[-4.517,-0.478,7.057,66,-71,-21,0],
[-1.524,1.175,8.678,92,6,35,0],
[-1.809,-0.885,11.911,-13,-50,-84,0],
[1.137,-3.191,12.26,27,-74,-59,0],
[-0.808,-6.074,13.729,-60,75,26,0],
[-4.155,-7.192,12.155,-89,38,21,0],
[-4.473,-4.206,9.821,-9,-89,-43,0],
[-7.84,-3.873,8.013,-72,-39,-55,0],
[-9.464,-6.209,10.585,14,78,59,0],
[-12.894,-5.978,12.23,30,-92,19,2],
[-12.758,-5.846,15.982,-71,60,-33,2],
[-14.328,-4.608,19.286,68,34,-63,0],
[-14.446,-0.885,19.923,39,52,-74,0],
[-11.109,0.092,21.408,-36,-34,85,2],
[-8.039,-1.82,22.466,14,71,-67,2],
[-4.59,-0.694,23.504,-16,-92,34,2],
[-1.622,-0.992,25.843,25,92,-25,0],
[-1.471,0.701,29.296,67,-71,-18,0],
[1.739,2.732,29.996,-68,-13,70,0],
[3.845,2.878,33.243,-14,91,-37,0],
[1.878,4.501,36.08,-54,57,61,0],
[-1.489,4.347,34.241,34,-92,-12,0],
[-4.466,2.297,35.477,-1,60,-79,1],
[-6.213,0.033,32.919,-13,20,-96,1],
[-9.292,2.227,33.111,-59,40,-69,1],
[-7.335,5.389,32.283,-5,69,-71,1],
[-5.768,3.543,29.391,5,50,-86,1],
[-9.357,2.823,28.082,-14,21,-96,1],
[-10.321,6.541,28.432,-39,52,-74,1],
[-7.116,7.831,26.733,-2,66,-73,1],
[-7.457,5.477,23.712,-1,17,-97,1],
[-11.195,6.256,23.268,-46,24,-84,1],
[-10.284,9.956,23.009,-23,54,-80,1],
[-7.267,9.27,20.931,12,42,-89,1],
[-8.827,6.719,18.47,-17,0,-97,1],
[-12.459,7.694,18.374,-91,26,-28,1],
[-12.608,11.267,19.653,-49,85,13,1],
[-15.122,10.133,22.236,77,-50,36,0],
[-15.955,10.505,25.935,-76,-31,-56,0],
[-17.117,7.492,27.936,49,62,60,0],
[-18.598,6.435,31.237,62,-45,-63,0],
[-16.157,4.805,33.834,-80,-58,5,0],
[-15.026,1.524,32.222,38,8,91,0],
[-16.558,-1.579,33.834,-12,-36,-91,2],
[-14.713,-4.894,34.241,-87,-19,43,2],
[-16.04,-7.656,32.05,-52,-84,7,2],
[-13.248,-10.307,31.774,63,30,-71,2],
[-10.317,-9.385,34.126,91,38,3,0],
[-8.305,-12.589,33.601,55,-81,-15,0],
[-8.306,-12.749,29.704,50,83,22,0],
[-4.926,-13.681,28.304,-57,-81,-1,2],
[-4.299,-14.971,24.763,60,74,26,2],
[-1.573,-15.384,22.145,-60,-78,-9,2],
[-2.239,-15.215,18.396,59,76,22,2],
[-0.563,-14.788,14.972,-83,-46,-29,2],
[-1.703,-12.386,12.31,72,-68,-7,0],
[-1.723,-13.119,8.508,36,-68,-62,0],
[1.767,-11.713,8.088,97,18,-6,0],
[2.967,-13.549,11.281,77,-26,57,0],
[2.995,-10.739,13.858,-95,-25,-16,0],
[2.079,-12.204,17.252,54,82,14,2],
[0.023,-10.628,19.992,-28,-93,-16,2],
[0.857,-12.153,23.375,64,68,33,2],
[-1.159,-10.388,26.018,-58,-80,-10,2],
[-2.565,-10.372,29.497,38,90,-12,2],
[-5.601,-8.463,28.298,-82,-27,-48,0],
[-8.275,-7.333,30.811,29,71,-63,0],
[-11.633,-6.497,29.096,-29,-28,90,2],
[-13.873,-3.49,29.899,1,-36,-92,2],
[-17.208,-2.028,28.775,23,28,92,2],
[-18.455,1.586,28.775,-15,-48,-85,2],
[-21.055,3.846,27.227,56,57,58,2],
[-20.15,6.707,24.929,-97,-16,15,0],
[-21.232,10.136,26.051,-44,86,22,0],
[-20.271,12.313,23.06,-5,-99,-5,0],
[-20.209,12.014,19.251,80,43,39,0],
[-17.447,10.043,17.558,-60,55,-56,0],
[-14.75,11.955,15.823,78,-7,61,0],
[-12.78,9.273,14.041,13,72,-67,0],
[-9.004,9.185,13.871,10,-95,27,0],
[-8.372,7.506,10.53,17,-74,-64,0],
[-4.818,6.565,11.474,69,-71,2,0],
[-6.456,4.048,13.818,2,-99,4,0],
[-9.882,3.298,12.475,-8,95,-28,2],
[-10.844,2.841,8.819,-42,33,-83,2],
[-14.515,1.809,9.238,57,-35,73,2],
[-17.084,1.409,12.004,-46,32,-82,2],
[-20.534,0.211,12.589,49,-40,76,2],
[-23.198,0.563,15.366,-62,1,-77,2],
[-25.012,-2.622,15.865,33,20,91,2],
[-26.984,-5.131,17.886,45,-59,-65,1],
[-24.75,-7.116,20.25,79,-56,-23,1],
[-26.618,-10.405,19.418,47,-85,-22,1],
[-26.04,-9.88,15.656,41,-70,-57,1],
[-22.307,-9.467,16.356,74,-49,-43,1],
[-22.092,-12.577,18.643,54,-83,2,1],
[-23.876,-14.562,15.834,22,-88,-40,1],
[-21.336,-13.339,13.195,49,-71,-49,1],
[-18.559,-14.192,15.612,81,-53,-22,1],
[-19.926,-17.806,16.261,16,-97,-11,1],
[-20.578,-18.315,12.506,37,-76,-51,1],
[-17.596,-16.687,10.903,28,93,-18,1],
[-14.852,-16.167,13.584,53,74,39,1],
[-12.148,-15.657,11.029,75,52,-39,1],
[-13.921,-12.485,9.949,-5,93,-33,1],
[-12.981,-10.735,13.285,54,-78,-29,0],
[-9.826,-10.251,15.44,-84,-25,46,1],
[-8.756,-13.29,17.453,-51,-66,53,1],
[-9.073,-11.424,20.75,-53,-33,77,1],
[-12.606,-10.319,19.916,-76,-8,63,1],
[-13.738,-13.898,19.105,-76,-45,45,1],
[-11.993,-15.398,22.229,-51,-52,67,1],
[-13.379,-12.617,24.46,-45,-27,84,1],
[-16.939,-13.036,23.104,-93,-26,20,1],
[-16.717,-16.768,23.276,-31,-91,24,1],
[-16.081,-16.883,27.033,-48,87,-6,1],
[-19.421,-17.926,28.663,-83,51,-17,1],
[-19.191,-15.358,31.503,-63,73,22,1],
[-17.689,-12.558,29.417,-35,93,2,1],
[-20.619,-12.97,26.927,-60,71,-33,1],
[-23.161,-12.964,29.778,-80,59,-1,1],
[-21.67,-9.7,31.289,-47,84,21,1],
[-21.578,-7.946,27.863,-37,90,-17,1],
[-25.275,-8.802,27.423,-65,71,-23,1],
[-26.231,-7.654,30.905,-67,68,24,1],
[-24.229,-4.469,30.221,-23,91,30,1],
[-26.498,-3.475,27.217,-44,-51,73,1]
];}
function ribbonModel(){
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
  const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
  const unit=a=>mul(a,1/(Math.sqrt(dot(a,a))||1));
  const mix=(a,b,t)=>add(mul(a,1-t),b,t);
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const data=backbone(), end=data.length-1;
  const ix=i=>clamp(i,0,end);
  const center=[0,1,2].map(d=>data.reduce((s,p)=>s+p[d],0)/data.length);
  const ca=data.map(r=>add(r,center,-1));
  // Orient broad faces using local peptide planes and helical axes.
  const points=[], guides=[], segments=[];
  data.forEach((r,i)=>{
    const kind=r[6];
    let a=i,b=i;
    while(a>0&&data[a-1][6]===kind)a--;
    while(b<end&&data[b+1][6]===kind)b++;
    segments.push([a,b,kind]);
    const midpoint=mix(ca[ix(i-1)],ca[ix(i+1)],.5);
    points.push(mix(ca[i],midpoint,(i===0||i===end)?0:[.36,.036,.47][kind]));
    let guide=unit(r.slice(3,6));
    if(kind===1){
      const j=clamp(i-2,a,b-4);
      guide=unit(add(add(ca[j+4],ca[j],-1),add(ca[j+3],ca[j+1],-1),.61));
    }
    if(i&&dot(guides[i-1],guide)<0)guide=mul(guide,-1);
    guides.push(guide);
  });
  const frames=guides.map((g,i)=>{
    let n=mul(g,2.5);
    for(const j of [ix(i-1),ix(i+1)])if(data[j][6]===data[i][6])n=add(n,guides[j]);
    return unit(n);
  });
  const tangent=points.map((p,i)=>{
    const d=add(points[ix(i+1)],points[ix(i-1)],-1);
    return data[i][6]===1?mul(add(d,frames[i],-.44*dot(d,frames[i])),.86):mul(d,.50);
  });
  function spline(t){
    t=clamp(t,0,end);
    const i=Math.min(end-1,Math.floor(t)),u=t-i;
    return add(add(mix(points[i],points[i+1],smooth(u)),tangent[i],u*(1-u)*(1-u)),tangent[i+1],u*u*(u-1));
  }
  const sides=14, samples=9, rings=end*samples+1, stride=9;
  const vertices=new Float32Array(sides*rings*stride);
  const tris=new Uint16Array((rings-1)*sides*6);
  const spow=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
  let previous=null,off=0;
  for(let k=0;k<rings;k++){
    const t=k/samples,index=Math.floor(t), near=Math.round(t);
    const [first,last,type]=segments[near];
    const point=spline(t);
    const along=unit(add(spline(t+.002),spline(t-.002),-1));
    const guide=mix(frames[index],frames[ix(index+1)],t-index);
    let wide=unit(add(guide,along,-dot(guide,along)));
    if(previous && dot(wide,previous)<0)wide=mul(wide,-1);
    previous=wide;
    const thin=unit(cross(along,wide));
    const start=smooth((t-first+.5)/.63);
    const helix=type===1?start*smooth((last+.5-t)/.69):0;
    const arrow=type===2?start*smooth((last+.5-t)*12):0;
    const arrowLength=Math.min(1.12,(last-first+1)*.48);
    const f=(last+.47-t)/arrowLength;
    const shoulder=smooth((1.04-f)*12);
    const width=.30+1.19*helix+arrow*(1.10+shoulder*(2.04*clamp(f)-1.14));
    const height=.30-.12*helix-.10*arrow;
    const exponent=1-.35*helix-.59*arrow;
    // Precompute ambient occlusion tied to the fold.
    let occlusion=0,dir=[0,0,0];
    for(let j=0;j<ca.length;j++){
      if(Math.abs(t-j)<1.8)continue;
      const d=add(ca[j],point,-1),r2=dot(d,d);
      if(r2>156)continue;
      const scale=Math.pow(1-r2/156,2)/(1.2+r2);
      occlusion+=scale;
      dir=add(dir,d,scale/Math.sqrt(r2));
    }
    for(let i=0;i<sides;i++){
      const theta=i*Math.PI*2/sides, u=Math.cos(theta),v=Math.sin(theta);
      const id=k*sides+i;
      const p=add(add(point,wide,width*spow(u,exponent)),thin,height*spow(v,exponent));
      const n=unit(add(mul(wide,spow(u,2-exponent)/width),thin,spow(v,2-exponent)/height));
      const ao=clamp(1.06-.64*occlusion-1.4*dot(n,dir),.42,1);
      vertices.set([...p,...n,ao,helix,arrow],id*stride);
      if(k){
        const next=k*sides+(i+1)%sides;
        tris.set([id-sides,next-sides,id,id,next-sides,next],off);
        off+=6;
      }
    }
  }
  return {vertices,tris,stride};
}
// Orthographic rasterizer with a per-pixel depth buffer. No GPU or CDN dependency.
function proteinRenderer(target){
  const {vertices:v,tris,stride}=ribbonModel(),count=v.length/stride;
  const screen=new Float32Array(count*6);
  let image, depth, w=0,h=0;
  function size(width,height){
    if(w===width&&h===height)return;
    w=width;h=height;
    target.canvas.width=w;target.canvas.height=h;
    image=target.createImageData(w,h);
    depth=new Float32Array(w*h);
  }
  function draw(yaw,pitch,roll,zoom,focus){
    const sin=Math.sin,cos=Math.cos, ax=cos(yaw),bx=sin(yaw),ay=cos(pitch),by=sin(pitch),az=cos(roll),bz=sin(roll);
    const m0=az*ax-bz*by*bx,m1=-bz*ay,m2=az*bx+bz*by*ax;
    const m3=bz*ax+az*by*bx,m4=az*ay,m5=bz*bx-az*by*ax;
    const m6=-ay*bx,m7=by,m8=ay*ax;
    const scale=Math.min(w,h)*zoom/55;
    const pixels=image.data;
    pixels.fill(0);
    depth.fill(-1e5);
    for(let k=0,q=0;k<v.length;k+=stride,q+=6){
      const x=v[k],y=v[k+1],z=v[k+2],a=v[k+3],b=v[k+4],c=v[k+5];
      const nx=m0*a+m1*b+m2*c,ny=m3*a+m4*b+m5*c,nz=m6*a+m7*b+m8*c;
      const zz=m6*x+m7*y+m8*z;
      screen[q]=w*.5+scale*(m0*x+m1*y+m2*z);
      screen[q+1]=h*.5-scale*(m3*x+m4*y+m5*z);
      screen[q+2]=zz;
      const key=Math.max(0,-.42*nx+.57*ny+.70*nz);
      const rim=Math.max(0,.75*nx+.46*ny-.47*nz);
      const gloss=Math.max(0,-.263*nx+.342*ny+.902*nz);
      const s=Math.pow(gloss,26)*47+Math.pow(gloss,104)*49+rim*rim*29;
      const ao=v[k+6],helix=v[k+7],arrow=v[k+8];
      let diffuse=ao*(.63+.42*key+.11*ny+.07*rim)*(.98+.005*zz);
      let red=225+21*helix-20*arrow,green=218-122*helix-3*arrow,blue=205-173*helix+15*arrow;
      if(focus){
        const blend=focus===1?helix:arrow;
        red=217+(focus===1?36:24)*blend;
        green=216-(focus===1?132:71)*blend;
        blue=212-(focus===1?189:174)*blend;
        diffuse*=.92+.2*blend;
      }
      const spec=s*(.74+.26*ao);
      screen[q+3]=red*diffuse+spec+8;
      screen[q+4]=green*diffuse+spec+5;
      screen[q+5]=blue*diffuse+spec+3;
    }
    for(let i=0;i<tris.length;i+=3){
      const a=6*tris[i],b=6*tris[i+1],c=6*tris[i+2];
      const x=screen[a],y=screen[a+1],z=screen[a+2],bx=screen[b],by=screen[b+1],cx=screen[c],cy=screen[c+1];
      const ux=bx-x,uy=by-y,vx=cx-x,vy=cy-y,det=ux*vy-uy*vx;
      if(det>-1e-5)continue;
      const x0=Math.max(0,Math.ceil(Math.min(x,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(x,bx,cx)));
      const y0=Math.max(0,Math.ceil(Math.min(y,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(y,by,cy)));
      const du=vy/det,dv=-uy/det,dz1=screen[b+2]-z,dz2=screen[c+2]-z;
      for(let py=y0;py<=y1;py++){
        let u=((x0-x)*vy-(py-y)*vx)/det,v=((py-y)*ux-(x0-x)*uy)/det;
        for(let px=x0,id=py*w+x0;px<=x1;px++,id++,u+=du,v+=dv){
          if(u<-.00001||v<-.00001||u+v>1.00001)continue;
          const depthAt=z+u*dz1+v*dz2;
          if(depthAt<=depth[id])continue;
          depth[id]=depthAt;
          const rgb=id*4,weight=1-u-v;
          pixels[rgb]=screen[a+3]*weight+screen[b+3]*u+screen[c+3]*v;
          pixels[rgb+1]=screen[a+4]*weight+screen[b+4]*u+screen[c+4]*v;
          pixels[rgb+2]=screen[a+5]*weight+screen[b+5]*u+screen[c+5]*v;
          pixels[rgb+3]=255;
        }
      }
    }
    target.putImageData(image,0,0);
  }
  return {size,draw};
}

const triggers=[...document.querySelectorAll('[data-open-protein]')];
if(!triggers.length)return;
const html=document.documentElement;
const original='https://www.rcsb.org/structure/2VNP';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const say=(zh,en)=>html.lang.startsWith('en')?en:zh;
let panel,opener,canvas,render,observer,controls,request=0,last=0;
let yaw,pitch,zoom,focus=0,spin=false,dirty=true,leaving=false;
// A temporary hold during direct manipulation is separate from the visitor's play/pause choice.
const points=new Map();
let hold=0, dxSpeed=0, dySpeed=0, lastTap=null;
let expanded=false, priorScroll=0, nativeActive=false, pausedByUser=false;
const paths={
  expand:'M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  shrink:'M4 9h5V4M20 9h-5V4M15 20v-5h5M9 20v-5H4',
  close:'M5 5 19 19M19 5 5 19',
  reset:'M4 10a8.3 8.3 0 1 1 1.5 7M4 4v6h6',
  minus:'M5 12h14',plus:'M5 12h14M12 5v14',
  pause:'M9 5v14M15 5v14',play:'M7 5v14l11-7Z',
  link:'M5 19 19 5M7 5h12v12'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const q=s=>panel.querySelector(s);
function startView(){
  yaw=2.60; pitch=-.69; zoom=1; focus=0;
}
function schedule(){
  if(!request&&panel?.open&&!document.hidden)request=requestAnimationFrame(frame);
}
function paint(){
  dirty=true;
  schedule();
}
function stopDrift(){
  dxSpeed=dySpeed=0;
  last=0;
}
function clearHold(){
  clearTimeout(hold);
  hold=0;
}
function idle(){
  clearHold();
  if(!spin||points.size||document.hidden||!panel.open)return;
  hold=setTimeout(()=>{
    hold=0;
    if(spin&&!points.size&&panel.open){last=0;schedule()}
  },4600);
}
function interact(){
  stopDrift();
  idle();
}
function frame(now){
  request=0;
  if(!panel.open||document.hidden)return;
  const drifting=dxSpeed!==0||dySpeed!==0;
  const moving=spin&&!points.size&&(!hold||drifting);
  if(!dirty&&!moving)return;
  if(!dirty&&last&&now-last<32){schedule();return}
  if(moving&&last){
    const elapsed=Math.min(now-last,72);
    if(drifting){
      // Integrate exponential friction over elapsed time, independent of frame rate.
      const drag=Math.exp(-elapsed/150);
      yaw+=dxSpeed*150*(1-drag);
      pitch+=dySpeed*150*(1-drag);
      dxSpeed*=drag;dySpeed*=drag;
      if(Math.hypot(dxSpeed,dySpeed)<.00007)stopDrift();
    }else yaw+=elapsed*.000127;
  }
  last=now;
  dirty=false;
  render.draw(yaw,pitch,-.09,1.14*zoom,focus);
  if(moving)schedule();
}
function resize(){
  if(!panel?.open)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const d=Math.min(2,Math.sqrt(820000/(w*h)));
  render.size(Math.max(1,Math.round(w*d)),Math.max(1,Math.round(h*d)));
  paint();
}
function turning(enable){
  clearHold();stopDrift();spin=enable;
  const btn=q('[data-pv="spin"]');
  btn.innerHTML=icon(spin?'pause':'play');
  btn.title=spin?say('暂停旋转','Pause rotation'):say('自动旋转','Auto-rotate');
  btn.setAttribute('aria-label',btn.title);
  paint();
}
function viewMode(which){
  focus=which;
  controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===which)));
  q('.pv-note').textContent=[
    say('橙色为螺旋，银色箭头为 β 链。','Helices are orange. Silver arrows represent β-strands.'),
    say('橙色高亮显示螺旋。试着沿着螺旋轴向观察。','Helices are highlighted in orange. Try looking along a helix axis.'),
    say('金色高亮显示 β 链，箭头指向肽链的 C 端。','Gold arrows mark β-strands and point toward the C-terminus.')
  ][which];
  paint();
}
function magnify(delta){
  zoom=Math.min(2.25,Math.max(.7,zoom*delta));
  q('[data-pv=minus]').disabled=zoom<=.7;
  q('[data-pv=plus]').disabled=zoom>=2.25;
  paint();
}
function reset(){
  interact();startView();magnify(1);viewMode(0);
}
function toggleSpin(){
  pausedByUser=spin;
  turning(!spin);
}
function expandView(enable,gesture=false){
  if(enable===expanded)return;
  expanded=enable;
  const body=q('.pv-body'),button=q('[data-pv=full]');
  const label=enable?say('退出全屏','Exit full screen'):say('全屏查看','Full screen');
  button.innerHTML=icon(enable?'shrink':'expand');
  button.setAttribute('aria-label',label);button.title=label;
  if(enable){
    priorScroll=panel.scrollTop;
    panel.classList.add('pv-wide');
    panel.scrollTop=0;
    // A modal dialog itself cannot request fullscreen. The viewport layout also
    // works in iOS and embedded browsers where the native request is unavailable.
    if(gesture&&document.fullscreenEnabled&&body.requestFullscreen){
      try{body.requestFullscreen().catch(()=>{})}catch{}
    }
  }else{
    nativeActive=false;
    if(document.fullscreenElement===body){
      try{document.exitFullscreen().catch(()=>{})}catch{}
    }
    panel.classList.remove('pv-wide');
    panel.scrollTop=priorScroll;
  }
  resize();
}
function toggleFull(){
  if(expanded){dismiss();return}
  if(history.state?.proteinViewer){
    try{history.pushState({...history.state,proteinExpanded:true},'',location.href)}catch{}
  }
  expandView(true,true);
}
function dismiss(){
  if(leaving||!panel?.open)return;
  if(expanded&&!history.state?.proteinExpanded){expandView(false);return}
  if(history.state?.proteinViewer){leaving=true;history.back()}
  else panel.close();
}
function finish(){
  if(panel.open)return;
  cancelAnimationFrame(request);request=0;spin=false;leaving=false;
  clearHold();stopDrift();points.clear();lastTap=null;expandView(false);
  if(!document.querySelector('dialog[open]'))html.classList.remove('modal-open');
  if(opener?.isConnected)opener.focus({preventScroll:true});
}
function separation(){
  const [a,b]=points.values();
  return Math.max(6,Math.hypot(a.x-b.x,a.y-b.y));
}
function attachGestures(){
  let startGap=1,startZoom=1;
  canvas.onpointerdown=e=>{
    if(e.button!==0||points.size>=2)return;
    points.set(e.pointerId,{x:e.clientX,y:e.clientY,at:e.timeStamp,
      startX:e.clientX,startY:e.clientY,startAt:e.timeStamp,tap:true});
    try{canvas.setPointerCapture(e.pointerId)}catch{}
    clearHold();stopDrift();
    if(points.size===2){
      for(const p of points.values())p.tap=false;
      lastTap=null;startGap=separation();startZoom=zoom;
    }
  };
  canvas.onpointermove=e=>{
    const point=points.get(e.pointerId);
    if(!point)return;
    const dx=e.clientX-point.x,dy=e.clientY-point.y;
    const elapsed=Math.max(8,e.timeStamp-point.at||16);
    point.x=e.clientX;point.y=e.clientY;point.at=e.timeStamp;
    if(points.size===2){magnify(startZoom*separation()/startGap/zoom);return}
    if(Math.hypot(point.x-point.startX,point.y-point.startY)>6)point.tap=false;
    const gain=3.8/Math.max(1,Math.min(canvas.clientWidth,canvas.clientHeight));
    yaw+=dx*gain;pitch+=dy*gain;
    if(spin&&!reduced.matches){
      const scale=Math.min(gain/elapsed,.005/Math.max(.01,Math.hypot(dx,dy)));
      dxSpeed=.4*dxSpeed+.6*dx*scale;
      dySpeed=.4*dySpeed+.6*dy*scale;
    }
    paint();
  };
  function release(e,valid){
    const point=points.get(e.pointerId);
    if(!point)return;
    points.delete(e.pointerId);
    if(points.size){stopDrift();return}
    if(!valid||point.tap||e.timeStamp-point.at>75)stopDrift();
    if(valid&&point.tap&&e.timeStamp-point.startAt<260){
      const prev=lastTap;
      if(prev&&e.timeStamp-prev.at<325&&Math.hypot(prev.x-point.x,prev.y-point.y)<26){
        lastTap=null;reset();return;
      }
      lastTap={x:point.x,y:point.y,at:e.timeStamp};
    }else lastTap=null;
    idle();
    if(dxSpeed||dySpeed){last=0;schedule()}
  }
  canvas.onpointerup=e=>release(e,true);
  canvas.onpointercancel=canvas.onlostpointercapture=e=>release(e,false);
}
function createPanel(){
  panel=document.createElement('dialog');
  if(!panel.showModal){
    panel.classList.add('legacy');
    panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
    panel.showModal=()=>{panel.open=true;panel.setAttribute('open','');q('.pv-close').focus()};
    panel.close=()=>{panel.open=false;panel.removeAttribute('open');finish()};
    panel.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();dismiss();return}
      if(e.key!=='Tab')return;
      const tabs=[...panel.querySelectorAll('canvas,button:not(:disabled),a')].filter(el=>el.getClientRects().length);
      const first=tabs[0],last=tabs[tabs.length-1];
      if(document.activeElement===first&&e.shiftKey){e.preventDefault();last.focus()}
      else if(document.activeElement===last&&!e.shiftKey){e.preventDefault();first.focus()}
    });
  }
  panel.id='protein-view';
  panel.setAttribute('aria-labelledby','pv-title');
  panel.innerHTML=`
    <button type="button" class="pv-close" data-pv="close" autofocus>${icon('close')}</button>
    <div class="pv-body">
      <div class="pv-stage">
        <canvas tabindex="0" role="img" aria-describedby="pv-instruction"></canvas>
        <span class="pv-tag"><span>IDI-1</span>2VNP <i></i> A</span>
        <div class="pv-tools">
          <button type="button" data-pv="spin"></button>
          <button type="button" data-pv="reset">${icon('reset')}</button>
          <button type="button" data-pv="minus">${icon('minus')}</button>
          <button type="button" data-pv="plus">${icon('plus')}</button>
          <button type="button" data-pv="full">${icon('expand')}</button>
        </div>
      </div>
      <div class="pv-copy">
        <p class="pv-eyebrow"></p><h2 id="pv-title">IDI-1</h2>
        <p class="pv-name"></p>
        <p class="pv-organism"><i>Escherichia coli</i> · <span></span></p>
        <div class="pv-modes" role="group">
         <button type="button"></button><button type="button"></button><button type="button"></button>
        </div>
        <p class="pv-note" role="status"></p>
        <p id="pv-instruction"></p>
        <div class="pv-source"><a target="_blank" rel="noopener noreferrer" href="${original}">RCSB PDB · 2VNP ${icon('link')}</a>
         <a target="_blank" rel="noopener noreferrer" href="https://doi.org/10.1107/S174430910800568X">de Ruyck et al. (2008)</a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(panel);
  canvas=q('canvas');
  const context=canvas.getContext('2d');
  if(!context){panel.remove();panel=null;return false}
  render=proteinRenderer(context);
  controls=[...panel.querySelectorAll('.pv-modes button')];
  controls.forEach((b,i)=>b.onclick=()=>{interact();viewMode(i)});
  q('[data-pv=spin]').onclick=toggleSpin;
  q('[data-pv=close]').onclick=dismiss;
  q('[data-pv=reset]').onclick=reset;
  q('[data-pv=full]').onclick=toggleFull;
  q('[data-pv=minus]').onclick=()=>{interact();magnify(.84)};
  q('[data-pv=plus]').onclick=()=>{interact();magnify(1/.84)};
  document.addEventListener('fullscreenchange',()=>{
    const own=document.fullscreenElement===q('.pv-body');
    if(nativeActive&&!own&&expanded)dismiss();
    nativeActive=own;
  });
  attachGestures();
  function rotate(dx,dy){
    yaw+=dx;pitch+=dy;paint();
  }
  canvas.onkeydown=e=>{
    const actions={ArrowLeft:()=>rotate(-.18,0),ArrowRight:()=>rotate(.18,0),
      ArrowUp:()=>rotate(0,-.18),ArrowDown:()=>rotate(0,.18),'+':()=>magnify(1/.84),
      '=':()=>magnify(1/.84),'-':()=>magnify(.84),' ':toggleSpin,Home:reset};
    if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&Object.prototype.hasOwnProperty.call(actions,e.key)){
      e.preventDefault();interact();actions[e.key]();
    }
  };
  panel.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  panel.addEventListener('close',finish);
  panel.onclick=e=>{if(e.target===panel)dismiss()};
  if(window.ResizeObserver){
    observer=new ResizeObserver(resize);observer.observe(canvas);
  }else window.addEventListener('resize',resize);
  return true;
}
function localize(){
  const label=(action,s)=>{
    const b=q('[data-pv='+action+']');
    b.title=s;b.setAttribute('aria-label',s);
  };
  label('close',say('关闭结构视图','Close structure viewer'));
  label('full',say('全屏查看','Full screen'));
  label('reset',say('还原初始视角','Reset view'));
  label('minus',say('缩小','Zoom out'));label('plus',say('放大','Zoom in'));
  canvas.setAttribute('aria-label',say('IDI-1 蛋白质三维带状图','Interactive 3D ribbon model of IDI-1'));
  q('.pv-eyebrow').textContent=say('公开晶体结构 · 2.19 Å','X-ray structure · 2.19 Å');
  q('.pv-name').textContent=say('异戊烯基二磷酸异构酶','Isopentenyl diphosphate isomerase');
  q('.pv-organism span').textContent=say('A 链','Chain A');
  q('.pv-modes').setAttribute('aria-label',say('高亮二级结构','Highlight secondary structure'));
  controls.forEach((b,i)=>b.textContent=[say('完整','All'),say('螺旋','Helices'),say('β 链','β-strands')][i]);
  q('#pv-instruction').textContent=say('拖动或按方向键旋转，双指缩放，双击复位。','Drag or use the arrow keys to rotate. Pinch to zoom. Double-tap or double-click to reset.');
}
function openModel(from,push){
  if(panel?.open)return;
  if(!panel&&!createPanel()){panel=null;location.assign(original);return}
  opener=from;
  startView();localize();leaving=false;
  panel.showModal();
  panel.scrollTop=0;html.classList.add('modal-open');
  if(push&&location.protocol.startsWith('http')){
    try{history.pushState({...history.state,proteinViewer:true},'',location.href)}catch{}
  }
  resize();magnify(1);viewMode(0);
  turning(!pausedByUser&&!reduced.matches&&!navigator.connection?.saveData&&html.dataset.motion!=='paused');
}
triggers.forEach(btn=>{
  btn.hidden=false;
  btn.setAttribute('aria-haspopup','dialog');
  btn.addEventListener('click',e=>{e.preventDefault();openModel(btn,true)});
});
window.addEventListener('popstate',e=>{
  leaving=false;
  if(e.state?.proteinViewer){
    openModel(opener||triggers[0],false);
    if(panel?.open)expandView(Boolean(e.state.proteinExpanded));
  }else if(panel?.open)panel.close();
});
document.addEventListener('portfolio-motion',e=>{
  if(panel?.open)turning(Boolean(e.detail)&&!pausedByUser&&!reduced.matches);
});
document.addEventListener('visibilitychange',()=>{
  if(!panel?.open)return;
  stopDrift();points.clear();lastTap=null;clearHold();
  if(document.hidden){cancelAnimationFrame(request);request=0}
  else resize();
});
reduced.addEventListener?.('change',()=>{if(panel?.open&&reduced.matches)turning(false)});
if(history.state?.proteinViewer){
  openModel(triggers[0],false);
  if(panel?.open&&history.state.proteinExpanded)expandView(true);
}

})();
