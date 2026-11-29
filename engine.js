// Çiçek buketi motoru : bouquet3d.py (alishsharma17/Ascii-Flower-Bouquet-) mantığına dayanır (aynı sahne, projeksiyon, z-buffer, ışık).
// Her sayfa kendi ayarını start({...}) ile verir; çiçek türü değişir, buketin geri kalanı aynıdır.
const FPS=24,SPIN_SPEED=0.6,TILT=0.30,CAM_DIST=4.0,NUM_HEARTS=18,PIVOT_Y=0.2;
const PALS={WHITE:[244,248,251,254,255,231],PINK:[125,162,168,205,211,218,225],RED:[52,88,124,160,196,203],BURG:[52,52,88,124,160,196],PURPLE:[54,91,97,134,140,183],YELLOW:[136,178,214,220,226,229],ORANGE:[130,166,202,208,214,216],
 GOLD_CENTER:[94,136,178,214,220],DARK_CENTER:[52,58,94,130,136],SUN:[136,172,208,214,220,226],BLUE:[19,20,26,27,33,69,75],LAV:[54,97,134,140,141,183,189],SAKURA:[175,211,218,224,225,231],SAKCEN:[125,161,197],PEONY:[132,168,205,211,218,224,225],MAGENTA:[89,125,161,162,198,205]};
const GREENS=[22,28,28,34,35,71,77,114],PAPER=[101,144,187,223,230,231],RIBBON=[88,125,161,197,204,211],HEART_COLORS=[161,197,204,205,211,218];
const SHADE=".:-=+*%@",PETAL_SHADE="+*#%",ROSE_SHADE="-+*#%@";
const ORCH=[[0,0.95,1],[Math.PI,0.95,1],[-Math.PI/2,0.5,0.85],[2.3,0.45,0.78],[0.84,0.45,0.78]];
const _n=Math.sqrt(0.45*0.45+0.6*0.6+0.66*0.66),LX=-0.45/_n,LY=0.6/_n,LZ=0.66/_n;
class PyRandom{constructor(seed){const mt=this.mt=new Uint32Array(624);this.i=624;
 mt[0]=19650218;for(let i=1;i<624;i++){const p=mt[i-1]^(mt[i-1]>>>30);mt[i]=(Math.imul(1812433253,p)+i)>>>0}
 const key=[seed];let i=1,j=0,k=624;
 for(;k;k--){const p=mt[i-1]^(mt[i-1]>>>30);mt[i]=((mt[i]^Math.imul(p,1664525))+key[j]+j)>>>0;i++;j++;if(i>=624){mt[0]=mt[623];i=1}if(j>=key.length)j=0}
 for(k=623;k;k--){const p=mt[i-1]^(mt[i-1]>>>30);mt[i]=((mt[i]^Math.imul(p,1566083941))-i)>>>0;i++;if(i>=624){mt[0]=mt[623];i=1}}
 mt[0]=0x80000000}
 next(){const mt=this.mt,M=0x9908b0df;if(this.i>=624){let k=0,y;
  for(;k<227;k++){y=(mt[k]&0x80000000)|(mt[k+1]&0x7fffffff);mt[k]=mt[k+397]^(y>>>1)^((y&1)?M:0)}
  for(;k<623;k++){y=(mt[k]&0x80000000)|(mt[k+1]&0x7fffffff);mt[k]=mt[k-227]^(y>>>1)^((y&1)?M:0)}
  y=(mt[623]&0x80000000)|(mt[0]&0x7fffffff);mt[623]=mt[396]^(y>>>1)^((y&1)?M:0);this.i=0}
  let y=mt[this.i++];y^=y>>>11;y^=(y<<7)&0x9d2c5680;y^=(y<<15)&0xefc60000;y^=y>>>18;return y>>>0}
 random(){const a=this.next()>>>5,b=this.next()>>>6;return(a*67108864+b)/9007199254740992}
 uniform(a,b){return a+(b-a)*this.random()}}
const norm=v=>{const m=Math.sqrt(v[0]**2+v[1]**2+v[2]**2)||1;return[v[0]/m,v[1]/m,v[2]/m]};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const add=(p,d,k)=>[p[0]+d[0]*k,p[1]+d[1]*k,p[2]+d[2]*k];

function buildScene(cfg){const rnd=new PyRandom(cfg.seed||21),pts=[],neck=[0,-0.12,0],C=[0,0.12,0],N=cfg.N,golden=Math.PI*(3-Math.sqrt(5)),heads=[],flowers=[],spike=cfg.kind==="floret";
 for(let i=0;i<N;i++){const el=(88-60*Math.sqrt(i/(N-1)))*Math.PI/180,az=i*golden,d=[Math.cos(el)*Math.cos(az),Math.sin(el),Math.cos(el)*Math.sin(az)];
  heads.push([add(C,d,cfg.D*rnd.uniform(0.92,1.05)),norm(d)])}
 heads.forEach(([pos,axis],idx)=>{const base=add(pos,axis,spike?0:-0.03),pn=cfg.pals[idx%cfg.pals.length],pal=PALS[pn[0]],cpal=PALS[pn[1]];
  for(let j=0;j<70;j++){const t=j/69;pts.push([base[0]+(neck[0]-base[0])*t,base[1]+(neck[1]-base[1])*t,base[2]+(neck[2]-base[2])*t,axis[0],0,axis[2],GREENS,-0.15,true,null])}
  if(spike){const side=norm(cross(axis,Math.abs(axis[1])<0.9?[0,1,0]:[1,0,0])),up=cross(axis,side),F=cfg.florets;
   for(let k=0;k<F;k++){const t=k/(F-1),a=k*golden,rad=cfg.rad*(1-0.55*t),o=[side[0]*Math.cos(a)+up[0]*Math.sin(a),side[1]*Math.cos(a)+up[1]*Math.sin(a),side[2]*Math.cos(a)+up[2]*Math.sin(a)];
    flowers.push([[pos[0]+axis[0]*cfg.len*t+o[0]*rad,pos[1]+axis[1]*cfg.len*t+o[1]*rad,pos[2]+axis[2]*cfg.len*t+o[2]*rad],"floret",pal,cpal,cfg.P,cfg.R[0]*(1-0.35*t),0])}}
  else{const R=rnd.uniform(cfg.R[0],cfg.R[1]),seed=rnd.uniform(0,6.28);flowers.push([pos,cfg.kind,pal,cpal,cfg.P,R,seed])}});
 for(let i=0;i<8;i++){const a=(i+0.4)/8*2*Math.PI,c=Math.cos(a),s=Math.sin(a),base=[0.26*c,0.30,0.26*s],d=norm([c,0.15,s]),side=[-s,0,c],n=norm(cross(side,d)),L=0.30,W=0.07;
  for(let ti=0;ti<32;ti++){const t=ti/31;for(let wi=-5;wi<=5;wi++){const w=wi/5,curl=0.025*w*w;
   pts.push([base[0]+d[0]*L*t+side[0]*W*Math.sin(Math.PI*t)*w+n[0]*curl,base[1]+d[1]*L*t-0.10*t*t+n[1]*curl,base[2]+d[2]*L*t+side[2]*W*Math.sin(Math.PI*t)*w+n[2]*curl,n[0],n[1],n[2],GREENS,wi==0?-0.25:0,true,null])}}}
 const y0=-0.20,y1=0.30,r0=0.06,r1=0.36,k=(r1-r0)/(y1-y0),rings=50;
 for(let i=0;i<rings;i++){const t=i/(rings-1),r=r0+(r1-r0)*t,count=Math.max(8,Math.trunc(170*r));
  for(let j=0;j<count;j++){const ph=(j+rnd.random())/count*2*Math.PI,c=Math.cos(ph),s=Math.sin(ph);let y=y0+(y1-y0)*t;
   if(t>0.9)y+=0.03*Math.sin(9*ph);const fold=0.3*(Math.abs(Math.sin(5*ph))-0.6),nn=norm([c,-k,s]);pts.push([r*c,y,r*s,nn[0],nn[1],nn[2],PAPER,fold,false,null])}}
 for(let i=0;i<7;i++){const a=i/7*2*Math.PI,sx=0.025*Math.cos(a),sz=0.025*Math.sin(a);
  for(let j=0;j<40;j++){const t=j/39;pts.push([sx*(1+1.2*t),-0.20-0.30*t,sz*(1+1.2*t),Math.cos(a),0,Math.sin(a),GREENS,-0.1,true,null])}}
 const by=-0.12,br=r0+k*(by-y0)+0.01;
 for(let j=0;j<90;j++){const ph=j/90*2*Math.PI;for(const dy of[-0.012,0,0.012])pts.push([br*Math.cos(ph),by+dy,br*Math.sin(ph),Math.cos(ph),0,Math.sin(ph),RIBBON,0,false,null])}
 const knot=[0,by,br+0.01];
 for(const side of[-1,1]){
  for(let j=0;j<70;j++){const a=j/70*2*Math.PI,lx=side*(0.07+0.07*Math.cos(a)),ly=0.04*Math.sin(a)+0.02*(0.07+0.07*Math.cos(a))/0.14;
   for(const fill of[1.0,0.7])pts.push([knot[0]+lx*fill,knot[1]+ly*fill,knot[2]+0.01,side*0.3,0.2,0.93,RIBBON,0.1,true,null])}
  for(let j=0;j<30;j++){const t=j/29;pts.push([knot[0]+side*0.06*t,knot[1]-0.15*t,knot[2]+0.015,side*0.2,0,0.98,RIBBON,-0.05+0.05*Math.sin(t*9),true,null])}}
 for(const dx of[-0.01,0,0.01])pts.push([dx,by,knot[2]+0.02,0,0,1,RIBBON,0.2,true,"@"]);
 const sparkles=[];for(let q=0;q<30;q++){const a=rnd.random()*2*Math.PI,rr=rnd.uniform(0.75,0.95);
  sparkles.push([rr*Math.cos(a),rnd.uniform(-0.3,1.0),rr*Math.sin(a),rnd.uniform(0,6.28),rnd.uniform(1.5,4.0)])}
 return[pts,flowers,[],sparkles]}

function updateHearts(hearts,dt){const ch=()=>HEART_COLORS[Math.floor(Math.random()*HEART_COLORS.length)];
 while(hearts.length<NUM_HEARTS)hearts.push([Math.random(),1+Math.random(),0.03+0.05*Math.random(),6.28*Math.random(),ch()]);
 for(const h of hearts){h[1]-=h[2]*dt;if(h[1]<0){h[0]=Math.random();h[1]=1;h[4]=ch()}}}

function render(scene,t,cols,rows,hearts){const[pts,flowers,,sparkles]=scene;
 const chars=Array.from({length:rows},()=>Array(cols).fill(" ")),colors=Array.from({length:rows},()=>Array(cols).fill(0)),zbuf=Array.from({length:rows},()=>Array(cols).fill(-1e9));
 const viewRows=rows-2,scale=Math.max(1,Math.min((viewRows-2)/1.45,(cols-2)/2.7)),sxS=scale*2,cx=cols/2,cy=1+Math.max(0,(viewRows-2-1.45*scale)/2)+0.78*scale;
 const ang=t*SPIN_SPEED,ca=Math.cos(ang),sa=Math.sin(ang),ct=Math.cos(TILT),st=Math.sin(TILT),T=Math.trunc;
 const projectF=(x,y,z)=>{const xr=x*ca-z*sa,zr=x*sa+z*ca,yp=y-PIVOT_Y,yt=yp*ct-zr*st,zt=yp*st+zr*ct,f=CAM_DIST/(CAM_DIST-zt);return[cx+xr*f*sxS,cy-yt*f*scale,zt,f]};
 const project=(x,y,z)=>{const p=projectF(x,y,z);return[T(p[0]),T(p[1]),p[2]]};
 const plot=(col,row,z,ch,color)=>{if(row>=0&&row<viewRows&&col>=0&&col<cols&&z>zbuf[row][col]){zbuf[row][col]=z;chars[row][col]=ch;colors[row][col]=color}};
 const clamp=b=>Math.min(0.999,Math.max(0,b)),mod=(a,n)=>((a%n)+n)%n;
 for(const[x,y,,phase,color]of hearts)plot(mod(T((x+0.015*Math.sin(t*1.2+phase))*cols),cols),T(y*viewRows),-50,"♥",color);
 for(const[x,y,z,nx,ny,nz,pal,tone,two,over]of pts){const[col,row,zt]=project(x,y,z);
  const nxr=nx*ca-nz*sa,nzr=nx*sa+nz*ca,nyt=ny*ct-nzr*st,nzt=ny*st+nzr*ct;let dot=nxr*LX+nyt*LY+nzt*LZ;
  if(two&&dot<0)dot=-dot*0.55;const b=clamp(0.25+0.75*Math.max(0,dot)+tone);
  plot(col,row,zt,over||SHADE[T(b*SHADE.length)],pal[T(b*pal.length)])}
 for(const[[x,y,z],kind,pal,cpal,P,R,seed]of flowers){const[fx,fy,zt,f]=projectF(x,y,z),rx=R*f*sxS,ry=R*f*scale;
  const dim=-0.4*(1-Math.min(1,Math.max(0,(zt+0.6)/1.2))),rot=seed+ang*0.7;
  for(let row=T(fy-ry)-1;row<T(fy+ry)+2;row++){const dy=(row+0.5-fy)/ry;
   for(let col=T(fx-rx)-1;col<T(fx+rx)+2;col++){const dx=(col+0.5-fx)/rx,s=Math.sqrt(dx*dx+dy*dy);if(kind!=="tulip"&&s>1)continue;
    const base=clamp(0.55-0.35*dx-0.35*dy+dim);
    if(kind==="floret"){const ch=base>0.66?"@":base>0.4?"O":"o";plot(col,row,zt+0.03*(1-s),ch,pal[T(base*pal.length)]);continue}
    if(kind==="tulip"){const v=(1-dy)/2;if(v<0||v>1)continue;const hw=0.62*Math.sin(Math.PI*0.5*Math.min(1,v*1.5+0.05));if(hw<=0||Math.abs(dx)>hw)continue;
     const xn=dx/hw;if(v>0.72+0.28*Math.cos(1.5*Math.PI*xn)**2)continue;
     const b=clamp(0.55-0.3*xn+0.1*v+(Math.abs(Math.abs(xn)-0.33)<0.12&&v>0.3?-0.25:0)+dim);plot(col,row,zt+0.03,PETAL_SHADE[T(b*4)],pal[T(b*pal.length)]);continue}
    const u=Math.atan2(dy,dx)+rot;
    if(kind==="orchid"){let reach=0;for(const[a,hw,rc]of ORCH){const d=Math.abs(Math.atan2(Math.sin(u-a),Math.cos(u-a)));if(d<hw)reach=Math.max(reach,rc*Math.cos(d/hw*Math.PI/2)**0.5)}
     if(s<0.12){plot(col,row,zt+0.07,"o",220);continue}
     if(s<0.36){const b=clamp(0.55-0.3*dx-0.3*dy+dim);plot(col,row,zt+0.06,ROSE_SHADE[T(b*ROSE_SHADE.length)],cpal[T(b*cpal.length)]);continue}
     if(s>reach)continue;const b=clamp(0.62-0.22*dx-0.28*dy+0.12*s+(s>reach-0.14?-0.22:0)+dim);
     plot(col,row,zt+0.04*(1-s),PETAL_SHADE[T(b*4)],pal[T(b*pal.length)]);continue}
    if(kind==="rose"){if(s>0.9+0.1*Math.cos(P.wob*u))continue;
     const q=s*P.bands-u/(2*Math.PI),fr=q-Math.floor(q),b=clamp(0.58-0.25*dx-0.3*dy+0.12*(1-s)+(fr<0.3?-0.42:0)+(s<0.16?-0.4:0)+0.25*fr+dim);
     plot(col,row,zt+0.05*(1-s),ROSE_SHADE[T(b*ROSE_SHADE.length)],pal[T(b*pal.length)]);continue}
    if(kind==="carn"){if(s>0.78+0.22*Math.abs(Math.cos(P.n*u/2))**0.5)continue;
     const b=clamp(0.55-0.25*dx-0.3*dy+0.12*(1-s)+0.2*Math.sin(P.n*u)*s+(s<0.12?-0.35:0)+dim);
     plot(col,row,zt+0.05*(1-s),ROSE_SHADE[T(b*ROSE_SHADE.length)],pal[T(b*pal.length)]);continue}
    const cr=P.cr||0.3,bs=P.base||0.32;
    if(kind==="pansy"){const upper=Math.sin(u)<0.2,cc=Math.abs(Math.cos(2.5*u)),reach=0.4+0.6*cc**0.45;
     if(s<0.2){plot(col,row,zt+0.06,"@",pal[0]);continue}if(s>reach)continue;
     const face=s<0.7&&Math.abs(Math.sin(5*u))<0.1,b=clamp(0.6-0.22*dx-0.28*dy+0.12*s+(s>reach-0.14?-0.22:0)+(face?-0.3:0)+dim),pp=upper?pal:cpal;
     plot(col,row,zt+0.04*(1-s),face?"|":PETAL_SHADE[T(b*4)],pp[T(b*pp.length)]);continue}
    if(s<cr){const ch=P.seeds?(Math.sin(s*16)+Math.sin(u*9)>0?"@":"o"):(P.ring?(s>cr*0.62?"o":"@"):(s<cr*0.55?"@":"o"));plot(col,row,zt+0.06,ch,cpal[T(clamp(base+(P.ring&&s>cr*0.62?0.3:0))*cpal.length)]);continue}
    const cc=Math.abs(Math.cos(P.n*u/2)),reach=bs+(1-bs)*cc**P.pw;if(s>reach)continue;
    if(P.notch&&cc>0.985&&s>reach-0.2)continue;
    const b=clamp(0.62-0.22*dx-0.28*dy+0.12*s+(s>reach-0.14?-0.22:0)+(P.rib&&cc>0.93?-0.22:0)+dim);
    plot(col,row,zt+0.04*(1-s),PETAL_SHADE[T(b*4)],pal[T(b*pal.length)])}}}
 for(const[x,y,z,phase,speed]of sparkles){const[col,row,zt]=project(x,y,z),tw=Math.sin(t*speed+phase);
  if(tw>0.85)plot(col,row,zt,"*",231);else if(tw>0.4)plot(col,row,zt,"+",225);else if(tw>0)plot(col,row,zt,"·",218)}
 return{chars,colors}}

// ---- Affichage : terminal (ANSI 256) -> sayfa ----
const LV=[0,95,135,175,215,255],hx=n=>n.toString(16).padStart(2,"0");
function xterm(c){if(c>=232){const v=8+10*(c-232);return"#"+hx(v)+hx(v)+hx(v)}c-=16;return"#"+hx(LV[Math.floor(c/36)])+hx(LV[Math.floor(c/6)%6])+hx(LV[c%6])}
const esc=s=>s==="&"?"&amp;":s==="<"?"&lt;":s;
function start(cfg){const scene=buildScene(cfg),hearts=[],tEl=document.getElementById("t"),mr=document.getElementById("m").getBoundingClientRect(),cw=mr.width/100,lh=mr.height,t0=performance.now();let last=t0;
 function frame(){const now=performance.now(),dt=(now-last)/1000;last=now;
  const cols=Math.max(20,Math.floor(innerWidth/cw)-1),rows=Math.max(12,Math.floor(innerHeight/lh)-1);
  updateHearts(hearts,dt);tEl.style.left=Math.max(0,(innerWidth-cols*cw)/2)+'px';tEl.style.top=Math.max(0,(innerHeight-rows*lh)/2)+'px';const{chars,colors}=render(scene,(now-t0)/1000,cols,rows,hearts);
  let out="";for(let r=0;r<rows;r++){let cur=-1;for(let c=0;c<cols;c++){const ch=chars[r][c],co=colors[r][c];
   if(ch!==" "&&co!==cur){if(cur!==-1)out+="</span>";out+=`<span style="color:${xterm(co)}">`;cur=co}out+=esc(ch)}
   if(cur!==-1)out+="</span>";out+="\n"}
  tEl.innerHTML=out;setTimeout(()=>requestAnimationFrame(frame),1000/FPS)}
 frame()}
if(typeof module!=="undefined")module.exports={buildScene,render,PyRandom};
