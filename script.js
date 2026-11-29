// ---- Ana sayfa: kâğıttan kesilmiş (low-poly) güller, görseldeki avokadolar gibi yüzeyli ve gölgeli ----
const hsl=(h,s,l)=>`hsl(${h} ${s}% ${Math.max(4,Math.min(96,l))}%)`,PT=(r,a)=>(100+r*Math.cos(a)).toFixed(1)+','+(100+r*Math.sin(a)).toFixed(1);
function paperRose(o){const LA=-2.3,st='stroke="rgba(0,0,0,.2)" stroke-width=".7" stroke-linejoin="round"';let g='';
 for(const[a,k]of[[Math.PI*0.80,0],[Math.PI*0.20,1]]){const pts=[PT(0,0),PT(58,a-0.42),PT(108,a),PT(58,a+0.42)];
  g+=`<polygon points="${pts[0]} ${pts[1]} ${pts[2]}" fill="${hsl(140,45,k?24:30)}" ${st}/><polygon points="${pts[0]} ${pts[2]} ${pts[3]}" fill="${hsl(140,45,k?17:22)}" ${st}/>`}
 [[76,8,0],[60,7,.3],[45,6,.7],[31,5,1.1],[18,4,.2]].forEach(([R,n,off],ri)=>{let bp='';for(let k=0;k<2*n;k++)bp+=PT(R*0.86,k*Math.PI/n)+' ';g+=`<polygon points="${bp}" fill="${hsl(o.h,o.s,o.l+ri*o.step-9)}"/>`;for(let k=0;k<n;k++){const a=off+k*2*Math.PI/n,w=Math.PI/n*1.05,L=o.l+ri*o.step+9*Math.cos(a-LA);
  const I=PT(R*0.45,a),Ls=PT(R*0.8,a-w),TL=PT(R*0.98,a-w*0.4),Tc=PT(R*1.02,a),TR=PT(R*0.98,a+w*0.4),Rs=PT(R*0.8,a+w);
  g+=`<polygon points="${I} ${Ls} ${TL} ${Tc}" fill="${hsl(o.h,o.s,L+4)}" ${st}/><polygon points="${I} ${Tc} ${TR} ${Rs}" fill="${hsl(o.h,o.s,L-5)}" ${st}/>`}});
 for(let k=0;k<6;k++){const a=k*Math.PI/3,c=o.c;g+=`<polygon points="100,100 ${PT(10,a)} ${PT(10,a+Math.PI/3)}" fill="${hsl(c[0],c[1],c[2]+6*Math.cos(a-LA))}" ${st}/>`}
 return`<svg viewBox="-8 -8 216 216">${g}</svg>`}
const ROSES=[{h:352,s:72,l:20,step:3,c:[12,80,40]},{h:346,s:78,l:74,step:3,c:[14,88,52]},{h:356,s:60,l:12,step:2.5,c:[8,75,34]}];
document.querySelectorAll('.rwrap').forEach((e,i)=>e.innerHTML=paperRose(ROSES[i]));

// ---- Sayfa geçişi ----
function route(){const g=location.hash==='#cicekler';home.style.display=g?'none':'block';gal.style.display=g?'block':'none';scrollTo(0,0)}
go.onclick=()=>location.hash='cicekler';addEventListener('hashchange',route);route();

// ---- Çiçekler: [ad, yaprak, renk, kenar, orta, yaprak inceliği, çizim türü] ----
const F=[['Buket',8,'#f4a6c0','#a84a6c','#ffd166',.5,'ascii'],['Gül Buketi',9,'#c1121f','#6d0f1c','#ffd166',.4,'gul'],
['Zambak',6,'#f4f4f0','#8a8f8f','#7a9a2e',1.2,'zambak'],['Orkide',5,'#f6f6f6','#8a8f8f','#e63946',.5,'orkide'],['Nergis',6,'#ffd23f','#b8860b','#ff9f1c',.9,'nergis'],
['Mor Çiğdem',6,'#8e5bd6','#4b2a8a','#ffd23f',1.3,'cigdem'],['Kiraz Çiçeği',5,'#ffc2d4','#c9587c','#d62828',.4,'kiraz'],['Hercai Menekşe',5,'#9b5de5','#4a2c82','#ffe66d',.3,'menekse'],['Lale',6,'#f06292','#a8305f','#fff3b0',.5,'lale'],
['Papatya',12,'#ffffff','#9aa5a5','#ffcc00',2,'papatya'],['Ayçiçeği',14,'#ffc300','#9a6b00','#6b3e1b',1.8,'aycicegi'],['Sümbül',7,'#4f6bed','#25348f','#cfd8ff',.8,'sumbul'],['Şakayık',9,'#ff9eb5','#b84a69','#ffe08a',.4,'sakayik'],['Karanfil',10,'#e63946','#8b1e28','#ffd6d6',.7,'karanfil'],['Lavanta',5,'#b39ddb','#5e4a8f','#ede7f6',.3,'lavanta']];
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

// ---- Tam ekran: her çiçek kendi sayfasında açılır ----
const HT={ascii:'ascii-bouquet.html',gul:'gul-buketi.html',zambak:'zambak-buketi.html',papatya:'papatya-buketi.html',aycicegi:'aycicegi-buketi.html',cigdem:'cigdem-buketi.html',kiraz:'kiraz-buketi.html',menekse:'menekse-buketi.html',sakayik:'sakayik-buketi.html',karanfil:'karanfil-buketi.html',sumbul:'sumbul-buketi.html',lavanta:'lavanta-buketi.html',lale:'lale-buketi.html',orkide:'orkide-buketi.html',nergis:'nergis-buketi.html'};
function closeOv(){ovf.src='about:blank';ov.style.display='none'}
function openOv(i){const f=F[i];ov.style.display='flex';ovt.textContent=f[0];ovf.src=HT[f[6]]}
