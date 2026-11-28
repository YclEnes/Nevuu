// ---- 3D (low-poly) çiçekler ----
const pol=(r,a)=>(100+r*Math.cos(a*Math.PI/180)).toFixed(1)+','+(100+r*Math.sin(a*Math.PI/180)).toFixed(1);
function lp(n,R,c,rot){let s='',st=360/n;for(let i=0;i<n;i++){const a=rot+i*st,t=pol(R,a),l=pol(R*.62,a-st*.55),r=pol(R*.62,a+st*.55);s+=`<polygon points="100,100 ${l} ${t}" fill="${c[0]}"/><polygon points="100,100 ${t} ${r}" fill="${c[1]}"/>`}return s}
function flower(n,a,b){return `<svg viewBox="0 0 200 200">${lp(n,95,a,-90)}${lp(n,60,b,-90+180/n)}${lp(6,22,['#ff7a3d','#c93d1a'],0)}</svg>`}
a.innerHTML=flower(7,['#ff8fb1','#d94f82'],['#ffc2d4','#f2759f']);
b.innerHTML=flower(6,['#9b7be0','#5b3fb0'],['#c9b6f5','#8a66dd']);
c.innerHTML=flower(5,['#ffb347','#e5791f'],['#ffd9a0','#f5a04a']);

// ---- Sayfa geçişi ----
function route(){const g=location.hash==='#cicekler';home.style.display=g?'none':'block';gal.style.display=g?'block':'none';scrollTo(0,0)}
go.onclick=()=>location.hash='cicekler';addEventListener('hashchange',route);route();

// ---- Çiçekler: [ad, yaprak, renk, kenar, orta, yaprak inceliği, çizim türü] ----
const F=[['Kırmızı Çiçek',6,'#d94141','#7a1c1c','#ffb703',.6,'turtle'],['Spiral Çiçek',12,'#ff5ea8','#8a1c52','#ffe66d',1.6,'spiral'],['Gece Çiçekleri',8,'#7ec8ff','#2a5d96','#fff6a0',1,'bloom'],
['Zambak',6,'#f4f4f0','#8a8f8f','#7a9a2e',1.2],['Orkide',5,'#f6f6f6','#8a8f8f','#e63946',.5,'orkide'],['Gül',8,'#c2185b','#6d0f35','#ffd166',.4],['Nergis',6,'#ffd23f','#b8860b','#ff9f1c',.9],
['Mor Çiğdem',6,'#8e5bd6','#4b2a8a','#ffd23f',1.3],['Kiraz Çiçeği',5,'#ffc2d4','#c9587c','#d62828',.4],['Hercai Menekşe',5,'#9b5de5','#4a2c82','#ffe66d',.3],['Lale',6,'#f06292','#a8305f','#fff3b0',.5,'lale'],
['Papatya',12,'#ffffff','#9aa5a5','#ffcc00',2],['Ayçiçeği',14,'#ffc300','#9a6b00','#6b3e1b',1.8],['Sümbül',7,'#4f6bed','#25348f','#cfd8ff',.8],['Şakayık',9,'#ff9eb5','#b84a69','#ffe08a',.4],['Karanfil',10,'#e63946','#8b1e28','#ffd6d6',.7]];
const N=31,cx=15,cy=12,R=10,G='#3f9a4f',GD='#1f5c2c';
const mix=(h,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*(1-t)+255*t).toString(16).padStart(2,'0')).join('');
function pix(f){const [,n,col,ed,ct,p]=f,o=[];
 const L=(x,y)=>{const r=Math.hypot(x-cx,y-cy),t=Math.atan2(y-cy,x-cx);return r<=R*(.45+.55*Math.pow(Math.abs(Math.cos(n*t/2)),p))};
 for(let y=cy;y<N;y++){o.push([cx-1,y,GD,-y]);o.push([cx,y,G,-y]);o.push([cx+1,y,GD,-y])}
 [[-5,25],[5,22]].forEach(([lx,ly],k)=>{const s=k?-.5:.5;for(let dx=-3;dx<=3;dx++)for(let dy=-3;dy<=3;dy++){const v=(dx/3.3)**2+(dy/1.5)**2;if(v<=1)o.push([cx+lx+dx,ly+dy+Math.round(dx*s),v>.55?GD:G,-ly])}});
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!L(x,y))continue;const r=Math.hypot(x-cx,y-cy),e=!L(x+1,y)||!L(x-1,y)||!L(x,y+1)||!L(x,y-1);
  o.push([x,y,e?ed:r<=2.5?ct:r<=4?ed:(x-cx)+(y-cy)<-2&&r>5?mix(col,.35):col,r])}
 return o.sort((a,b)=>a[3]-b[3])}
grid.innerHTML='';F.forEach((f,i)=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<canvas width="${N}" height="${N}"></canvas>${f[0]}`;
 const x=b.firstChild.getContext('2d');pix(f).forEach(p=>{x.fillStyle=p[2];x.fillRect(p[0],p[1],1,1)});b.onclick=()=>openOv(i);grid.appendChild(b)});

// ---- Tam ekran çizim ----
let tok=0;
function closeOv(){tok++;ovf.src='about:blank';ov.style.display='none'}
const RED=`pu;l 90;f 200;pd;r 90;fill #e63946;bf;c 10 180;c 25 110;l 50;c 60 45;c 20 170;r 24;f 30;l 10;c 30 110;f 20;l 40;c 90 70;c 30 150;r 30;f 15;c 80 90;l 15;f 45;r 165;f 20;l 155;c 150 80;l 50;c 150 90;ef;
l 150;c -90 70;l 20;c 75 105;h 60;c 80 98;c -90 40;l 180;c 90 40;c -80 98;h -83;f 30;l 90;f 25;l 45;fill #3a9d5d;bf;c -80 90;r 90;c -80 90;ef;r 135;f 60;l 180;f 85;l 90;f 80;
r 90;r 45;fill #3a9d5d;bf;c 80 90;l 90;c 80 90;ef;l 135;f 60;l 180;f 60;r 90;c 200 60`;
let SPI='';for(let i=0;i<150;i++)SPI+=`c ${190-i} 90;l 90;c ${190-i} 90;l 18;`;
const HT={lale:'lale.html',orkide:'orkide.html'},BLOOM='gece-cicekleri.html';
function openOv(i){const f=F[i],k=f[6],cv=ovc,x=cv.getContext('2d'),my=++tok;ov.style.display='flex';ovt.textContent=f[0];ovf.removeAttribute('src');ovf.style.display='none';cv.style.display='block';
 if(k=='bloom'||HT[k]){cv.style.display='none';ovf.style.display='block';ovf.src=HT[k]||BLOOM;return}
 const s=Math.min(innerWidth*.92,innerHeight*.78,760);
 {cv.width=cv.height=s;cv.style.width=cv.style.height=s+'px';x.clearRect(0,0,s,s);
  if(k=='turtle'){scene(x,s,0);turtle(x,s,my,RED,{d:760,cy:.44,col:'#222',w:2,pen:0,dur:5000})}
  else if(k=='spiral'){x.fillStyle='#000';x.fillRect(0,0,s,s);turtle(x,s,my,SPI,{d:800,cy:.5,col:'#00ff00',w:1,pen:1,dur:5000})}
  else bloom(x,s,my,f,i)}
 }

// ---- Manzaralar: [gökyüzü üst, alt, tepe1, tepe2, zemin, güneş/ay, yıldız?] ----
const SC=[['#ffd8a8','#ffb4a2','#6a994e','#386641','#2d6a4f','#fff3b0'],['#1b2a49','#4a4e8a','#2b3a67','#1f2a4d','#16213e','#f4f1de',1],['#8ecae6','#e0f4ff','#7cb342','#558b2f','#33691e','#fff176'],
['#3d2c5e','#e07a8f','#5b3a6e','#3b2554','#2a1a3d','#ffd6a5'],['#a8e6cf','#dcedc1','#8bc34a','#689f38','#4a7c2a','#ffffff'],['#0b1d3a','#1d4e6b','#133b4a','#0e2c3a','#0a2030','#e8f1f2',1]];
const rn=k=>Math.abs(Math.sin(k*127.1)*43758.5453)%1;
function scene(x,W,i){const [a,b,h1,h2,g,su,st]=SC[i%SC.length];
 let d=x.createLinearGradient(0,0,0,W*.7);d.addColorStop(0,a);d.addColorStop(1,b);x.fillStyle=d;x.fillRect(0,0,W,W);
 if(st)for(let k=0;k<60;k++){x.fillStyle=`rgba(255,255,255,${.3+rn(k+9)*.6})`;x.fillRect(rn(k)*W,rn(k+50)*W*.5,2,2)}
 const sx=W*(.2+.6*rn(i+3)),sy=W*.2;d=x.createRadialGradient(sx,sy,0,sx,sy,W*.14);d.addColorStop(0,su);d.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=d;x.beginPath();x.arc(sx,sy,W*.14,0,7);x.fill();x.fillStyle=su;x.beginPath();x.arc(sx,sy,W*.045,0,7);x.fill();
 [[h1,.6,.07,3],[h2,.72,.06,5]].forEach(([c,y,am,fq],j)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,W);for(let px=0;px<=W;px+=8)x.lineTo(px,W*y+Math.sin(px/W*fq+i+j*2)*W*am);x.lineTo(W,W);x.fill()});
 x.fillStyle=g;x.fillRect(0,W*.88,W,W*.12);
 for(let k=0;k<90;k++){const gx=rn(k+200)*W,gh=W*(.02+.03*rn(k+300));x.beginPath();x.moveTo(gx-3,W*.9);x.lineTo(gx,W*.9-gh);x.lineTo(gx+3,W*.9);x.fill()}}

// ---- Gece çiçeklerinden esinli: sap uzar, yapraklar açılır, taç yapraklar parlayarak açar, ışık parçacıkları süzülür (~5 sn) ----
function bloom(x,W,my,f,i){const [,n,col,ed,ct,p]=f,S=W/760,L=115,w=L*Math.max(.14,.5-.15*p),lt=mix(col,.45),t0=performance.now(),
 ez=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)},bg=document.createElement('canvas');bg.width=bg.height=W;scene(bg.getContext('2d'),W,i);
 const petal=(len,wd,c1,c2)=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(wd,-len*.25,wd*.8,-len*.85,0,-len);x.bezierCurveTo(-wd*.8,-len*.85,-wd,-len*.25,0,0);
  const g=x.createLinearGradient(0,0,0,-len);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fill();x.strokeStyle=ed;x.lineWidth=1.5;x.stroke()};
 const leaf=(y,sd,k)=>{x.save();x.translate(0,-y);x.scale(sd*k,k);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(70,-5,95,-75);x.quadraticCurveTo(25,-65,0,0);x.fillStyle='#3a9d5d';x.fill();x.strokeStyle='#1f5c2c';x.lineWidth=2;x.stroke();x.restore()};
 (function fr(){if(my!==tok)return;const t=performance.now()-t0;
  x.globalCompositeOperation='source-over';x.shadowBlur=0;x.globalAlpha=1;x.drawImage(bg,0,0);
  x.save();x.translate(W/2,W*.9);x.rotate(Math.sin(t/900)*.025*ez((t-4500)/1000));x.scale(S,S);
  const H=380*ez(t/1800);x.strokeStyle='#2f8f4e';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(0,-H);x.stroke();
  leaf(120,-1,ez((t-900)/1300));leaf(210,1,ez((t-1200)/1300));
  x.save();x.translate(0,-H);x.shadowColor=col;x.shadowBlur=18;
  for(let k=0;k<n;k++){const u=ez((t-1700-k*900/n)/1700);x.save();x.rotate(k*Math.PI*2/n+(1-u)*.9);x.scale(u,u);petal(L,w,ct,col);x.restore()}
  for(let k=0;k<n;k++){const u=ez((t-2500-k*800/n)/1700)*.62;x.save();x.rotate((k+.5)*Math.PI*2/n-(1-u)*.9);x.scale(u,u);petal(L,w,ct,lt);x.restore()}
  const c=ez((t-3800)/1200);x.shadowColor=ct;x.shadowBlur=25*c;x.fillStyle=ed;x.beginPath();x.arc(0,0,26*c,0,7);x.fill();x.fillStyle=ct;x.beginPath();x.arc(0,0,15*c,0,7);x.fill();
  x.restore();x.restore();x.shadowBlur=0;x.globalCompositeOperation='lighter';
  for(let k=0;k<28;k++){const px=rn(k)*W+Math.sin(t/1100+k)*14,py=W-((t*.03*(.4+rn(k+40))+rn(k+80)*W)%W),pr=W*(.004+.008*rn(k+120)),gl=x.createRadialGradient(px,py,0,px,py,pr*4);
   gl.addColorStop(0,'rgba(255,255,255,.9)');gl.addColorStop(.3,lt);gl.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=.35+.35*Math.sin(t/500+k);x.fillStyle=gl;x.beginPath();x.arc(px,py,pr*4,0,7);x.fill()}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';requestAnimationFrame(fr)})()}

// ---- Turtle (Python kodlarının JS karşılığı), her çizim ~5 sn ----
function turtle(x,W,my,prog,o){let px=0,py=0,h=0,pen=o.pen,fc='#000',fp=null,ops=[],lw=o.w,pc=o.col;
 const S=W/o.d,T=(a,b)=>[W/2+a*S,W*o.cy-b*S];
 const st1=d=>{const nx=px+d*Math.cos(h*Math.PI/180),ny=py+d*Math.sin(h*Math.PI/180);if(pen)ops.push(['s',T(px,py),T(nx,ny),lw,pc]);px=nx;py=ny;if(fp)fp.push(T(px,py))};
 const fd=d=>{const m=Math.max(1,Math.ceil(Math.abs(d)/12));for(let i=0;i<m;i++)st1(d/m)};
 const circ=(r,e)=>{const n=Math.max(4,Math.ceil(Math.abs(e)/6)),a=e/n*(r<0?-1:1),ch=2*Math.abs(r)*Math.sin(Math.abs(a)*Math.PI/360);for(let i=0;i<n;i++){h+=a/2;st1(ch);h+=a/2}};
 prog.split(/[;\n]/).map(s=>s.trim()).filter(Boolean).forEach(l=>{const [c,u,v]=l.split(' ');
  if(c=='pu')pen=0;else if(c=='pd')pen=1;else if(c=='l')h+=+u;else if(c=='r')h-=+u;else if(c=='f')fd(+u);else if(c=='h')h=+u;
  else if(c=='c')circ(+u,+v);else if(c=='fill')fc=u;else if(c=='pc')pc=u;else if(c=='lw')lw=+u;else if(c=='g'){px=+u;py=+v;if(fp)fp.push(T(px,py))}
  else if(c=='bf')fp=[T(px,py)];else if(c=='ef'){ops.push(['f',fp,fc,pc,lw]);fp=null}});
 x.lineCap='round';x.lineJoin='round';let i=0;const t0=performance.now();
 (function st(){if(my!==tok)return;const g=Math.min(ops.length,Math.ceil(ops.length*(performance.now()-t0)/o.dur));
  for(;i<g;i++){const p=ops[i];
   if(p[0]=='s'){x.lineWidth=p[3];x.strokeStyle=p[4];x.beginPath();x.moveTo(...p[1]);x.lineTo(...p[2]);x.stroke()}
   else{x.beginPath();p[1].forEach((a,k)=>k?x.lineTo(...a):x.moveTo(...a));x.closePath();x.fillStyle=p[2];x.fill();x.strokeStyle=p[3];x.lineWidth=p[4];x.stroke()}}
  if(i<ops.length)requestAnimationFrame(st)})()}
