const IMG=["watch-01.webp", "watch-02.webp", "watch-03.webp", "watch-04.webp", "watch-05.webp", "watch-06.webp", "watch-07.webp", "watch-08.webp", "watch-09.webp", "watch-10.webp", "watch-11.webp", "watch-12.webp", "watch-13.webp"];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),pad=n=>String(n).padStart(2,'0');
const fmt=n=>'R'+Math.round(n).toLocaleString('en-US');
const svgU=b=>'url("data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+b+'</svg>')+'")';
const ACC={
 puck:svgU('<defs><radialGradient id="g" cx=".4" cy=".35"><stop offset="0" stop-color="#a99bff"/><stop offset="1" stop-color="#1b1445"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#g)" stroke="#d6ccff" stroke-opacity=".5" stroke-width="2"/><circle cx="50" cy="50" r="26" fill="none" stroke="#7aa4ff" stroke-width="3" stroke-opacity=".85"/><circle cx="50" cy="50" r="9" fill="#e4dcff"/>'),
 band:svgU('<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#3d7bff"/></linearGradient></defs><ellipse cx="50" cy="50" rx="38" ry="25" fill="none" stroke="url(#g)" stroke-width="15"/><ellipse cx="50" cy="50" rx="38" ry="25" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="2 6"/>'),
 tile:svgU('<rect x="14" y="8" width="72" height="84" rx="24" fill="#0b0820" stroke="#a78bfa" stroke-width="2.5"/><circle cx="50" cy="50" r="26" fill="none" stroke="#3d7bff" stroke-width="6" stroke-dasharray="120 50" stroke-linecap="round" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="16" fill="none" stroke="#b79cff" stroke-width="6" stroke-dasharray="70 40" stroke-linecap="round" transform="rotate(-90 50 50)"/><circle cx="50" cy="50" r="6" fill="#8b5cf6"/>'),
 cable:svgU('<path d="M10 70 C10 30 34 30 34 50 C34 70 54 70 54 50 C54 30 74 30 74 50 C74 70 90 60 90 30" fill="none" stroke="#9d8bff" stroke-width="6" stroke-linecap="round"/><path d="M10 70 C10 30 34 30 34 50 C34 70 54 70 54 50 C54 30 74 30 74 50 C74 70 90 60 90 30" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" stroke-linecap="round"/><rect x="82" y="14" width="14" height="22" rx="5" fill="#e4dcff"/>'),
 buds:svgU('<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcd3ff"/><stop offset="1" stop-color="#6d5cff"/></linearGradient></defs><rect x="22" y="12" width="22" height="58" rx="11" fill="url(#g)"/><rect x="56" y="30" width="22" height="58" rx="11" fill="url(#g)" transform="rotate(14 67 59)"/><circle cx="33" cy="70" r="7" fill="#1b1445"/>'),
 chip:svgU('<rect x="12" y="20" width="76" height="60" rx="14" fill="rgba(125,150,255,.18)" stroke="#9fb4ff" stroke-width="2.5"/><path d="M26 34 L50 26 L74 34" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><rect x="40" y="46" width="20" height="14" rx="4" fill="#b79cff"/>')
};
const W=[
 {name:'Pulse S',type:'Everyday smartwatch',year:2025,mark:'44 mm',price:4990,col:0,img:0,
  desc:'A bright AMOLED smartwatch that keeps up with every day: calls, ECG, sleep tracking and five days between charges.',chips:['AMOLED','5-day battery','ECG'],
  specs:[['Display','1.9″ AMOLED · 2,000 nits'],['Chip','Dual-core S7'],['Battery','Up to 5 days'],['Water','50 m · swim ready'],['Sensors','HR · SpO₂ · ECG'],['Weight','36 g']],
  incl:['Brand new · sealed','Magnetic fast charger','Two strap sizes'],shots:[1,2,4],
  acc:[['puck',-.66,-.12,-22,.2],['band',.66,.2,0,.2],['tile',-.52,.44,24,.22],['cable',.6,-.4,0,.24]]},
 {name:'Halo Classic',type:'Hybrid dial watch',year:2024,mark:'42 mm',price:6490,col:2,img:6,
  desc:'Real watch looks with a smart brain: a sapphire glass dial, a rotating crown and notifications you can read at a glance.',chips:['Sapphire glass','Crown dial','Hybrid'],
  specs:[['Display','1.5″ always-on AMOLED'],['Glass','Sapphire crystal'],['Battery','Up to 7 days'],['Water','100 m'],['Sensors','HR · SpO₂ · Temp'],['Weight','41 g']],
  incl:['Brand new · sealed','Leather + silicone strap','Wireless charger'],shots:[5,3,2],
  acc:[['tile',-.6,-.16,-14,.22],['puck',.62,.06,12,.24],['buds',-.46,.46,0,.17],['chip',.48,.48,0,.17]]},
 {name:'Nova Ultra',type:'Rugged adventure watch',year:2026,mark:'49 mm',price:9990,col:1,img:9,
  desc:'Built for trails, dives and long weekends: a titanium case, dual-band GPS and a battery that outlasts the hike.',chips:['Titanium','Dual-band GPS','14-day battery'],
  specs:[['Display','2.0″ AMOLED · 3,000 nits'],['Case','Grade 5 titanium'],['Battery','Up to 14 days'],['Water','100 m · 40 m dive'],['GPS','Dual-band L1 + L5'],['Weight','61 g']],
  incl:['Brand new · sealed','Trail loop strap','Rugged charger'],shots:[7,8,12],
  acc:[['cable',-.64,-.22,16,.2],['chip',.62,.3,0,.18],['band',.54,-.44,-30,.22],['puck',-.56,.42,38,.19]]},
 {name:'Drift',type:'Slim fitness watch',year:2025,mark:'41 mm',price:3290,col:0,img:3,
  desc:'A light, slim fitness watch with 100 workout modes, sleep scoring and a screen that stays easy to read in sunlight.',chips:['Slim','100 workouts','Sleep score'],
  specs:[['Display','1.6″ AMOLED'],['Chip','Low-power S5'],['Battery','Up to 9 days'],['Water','50 m'],['Sensors','HR · SpO₂'],['Weight','27 g']],
  incl:['Brand new · sealed','Magnetic charger','Spare silicone strap'],shots:[5,0,2],
  acc:[['puck',-.64,.08,10,.19],['tile',.64,-.2,-26,.19],['band',-.44,-.48,70,.2],['buds',.52,.46,0,.17]]},
 {name:'Terra',type:'Outdoor sport watch',year:2025,mark:'46 mm',price:5790,col:1,img:10,
  desc:'A tough, earthy sport watch with a vented silicone strap, built-in compass and barometer, and a battery that lasts a week.',chips:['Compass','Barometer','7-day battery'],
  specs:[['Display','1.8″ AMOLED'],['Case','Reinforced polymer'],['Battery','Up to 7 days'],['Water','100 m'],['Navigation','GPS · compass · baro'],['Weight','48 g']],
  incl:['Brand new · sealed','Vented sport strap','Magnetic charger'],shots:[11,12,6],
  acc:[['cable',-.64,-.2,0,.24],['chip',.62,.36,0,.17],['band',.56,-.46,20,.22],['puck',-.52,.46,-40,.18]]},
 {name:'Ember Ultra',type:'Premium titanium watch',year:2026,mark:'49 mm',price:11490,col:2,img:11,
  desc:'Big, bold and brown: a premium titanium watch with an oversized always-on face and a woven alpine loop strap.',chips:['Titanium','Always-on','Alpine loop'],
  specs:[['Display','2.0″ LTPO AMOLED'],['Case','Titanium'],['Battery','Up to 10 days'],['Water','100 m'],['Strap','Woven alpine loop'],['Weight','59 g']],
  incl:['Brand new · sealed','Alpine loop strap','Fast charger'],shots:[12,8,7],
  acc:[['buds',.62,-.24,20,.22],['tile',-.64,.1,-15,.24],['chip',.56,.44,0,.22],['puck',-.46,-.48,0,.16]]}
];
const EXTRA=[
 {name:'Tomo Band',type:'Fitness band',year:2023,price:890,col:0,tag:'Reserved'},
 {name:'Brio Kids',type:'Kids watch',year:2025,price:1290,col:0},
 {name:'Velo GPS',type:'Running watch',year:2024,price:2990,col:1,tag:'Sold out'},
 {name:'Luma Pro',type:'Dive watch',year:2026,price:12990,col:2,tag:'Waitlist'}
];
const N=W.length;
W.forEach(w=>{const x=Math.round((w.price*.08+100)/50)*50;w.kit=x;w.src=IMG[w.img]});

/* ---------- state & layout ---------- */
const stage=$('#stage'),hero=$('#hero'),items=$('#items'),disc=$('#disc'),rg=$('#rg'),mark=$('#mark');
let Wd,Hd,R,CX,CY,IW,IH,RI,DELTA,SEG,heroTop=0,mobile,dpr=1;
let pos=0,posS=0,prevPosS=0,act=-1,lastT=0,running=false,vel=0,springBusy=true,dirty=true;
let drawerOpen=false,tweening=false,dragging=false,moved=false;
const itemEls=[];
function layout(){
  Wd=innerWidth;Hd=innerHeight;mobile=Wd<860;dpr=Math.min(devicePixelRatio||1,1.5);
  if(!mobile){R=1.45*Wd;CX=.6*Wd;CY=.29*Hd+R;IW=.31*Wd;RI=R-.27*Hd;DELTA=.47*Wd/RI}
  else{R=1.5*Wd;CX=.5*Wd;CY=.5*Hd+R;IW=.74*Wd;RI=R-.2*Hd;DELTA=.92*Wd/RI}
  IH=IW*.672;SEG=.8*Hd;
  hero.style.height=(Hd+(N-1)*SEG)+'px';
  heroTop=hero.getBoundingClientRect().top+scrollY;
  for(const c of [disc,rg]){c.width=Wd*dpr;c.height=Hd*dpr;c.style.width=Wd+'px';c.style.height=Hd+'px'}
  mark.style.left=CX+'px';mark.style.top=Math.max(80,CY-R-52)+'px';
  stage.style.setProperty('--hx',CX+'px');
  itemEls.forEach(o=>{o.el.style.width=IW+'px';o.el.style.height=IH+'px';o.accs.forEach(a=>{a.el.style.width=a.size*IW+'px';a.el.style.height=a.size*IW+'px'})});
  buildGlyphs();drawDisc();dirty=true;kick();
}
function build(){
  W.forEach((w,i)=>{
    const el=document.createElement('div');el.className='it';
    const accs=w.acc.map((a,j)=>{
      const d=document.createElement('div');d.className='ac';const ii=document.createElement('i');ii.style.backgroundImage=ACC[a[0]];ii.style.animationDelay=(-j*1.1)+'s';d.appendChild(ii);el.appendChild(d);
      return {el:d,x:a[1],y:a[2],rot:a[3],size:a[4],s:0,v:0,k:90-12*j,c:13,rnd:.5+Math.random()*.9*(j%2?-1:1)}});
    const cam=document.createElement('div');cam.className='cam';
    cam.innerHTML='<img alt="'+w.name+' smartwatch" decoding="async"><span class="ret"><span class="c"></span><span class="c"></span><span class="c"></span><span class="c"></span><span class="f"></span></span>';
    cam.firstChild.src=w.src;el.appendChild(cam);items.appendChild(el);
    el.addEventListener('click',()=>{if(moved)return;i===act?openDrawer(i):goTo(i)});
    el.addEventListener('pointermove',e=>{if(i===act&&matchMedia('(hover:hover)').matches){cur.style.transform=`translate(${e.clientX+16}px,${e.clientY+14}px)`;cur.classList.add('show')}});
    el.addEventListener('pointerleave',()=>cur.classList.remove('show'));
    itemEls.push({el,accs,cam});
  });
}
const cur=$('#cur');

/* ---------- canvas ring ---------- */
const dctx=disc.getContext('2d'),rctx=rg.getContext('2d');
function vis(r,pad=60){return[Math.asin(clamp((-pad-CX)/r,-1,1)),Math.asin(clamp((Wd+pad-CX)/r,-1,1))]}
function drawDisc(){
  const c=dctx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,Wd,Hd);
  c.save();c.shadowColor='rgba(110,92,255,.34)';c.shadowBlur=120;c.shadowOffsetY=-30;
  let g=c.createRadialGradient(CX,CY,0,CX,CY,R);g.addColorStop(0,'#100d1f');g.addColorStop(1,'#17132b');
  c.fillStyle=g;c.beginPath();c.arc(CX,CY,R,0,7);c.fill();c.restore();
  c.fillStyle=g;c.beginPath();c.arc(CX,CY,R,0,7);c.fill();
  // grooves
  c.lineWidth=1;
  for(let r=R-4;r>Math.max(40,R-Hd*1.1);r-=4.5){
    const[a0,a1]=vis(r,10);const t=(R-r)/(Hd*1.1);
    c.strokeStyle=`rgba(190,170,255,${.018+.012*Math.sin(r*.37)**2})`;
    c.beginPath();c.arc(CX,CY,r,-Math.PI/2+a0,-Math.PI/2+a1);c.stroke();
  }
  // light sweep
  c.save();c.beginPath();c.arc(CX,CY,R-2,0,7);c.clip();
  const ls=c.createLinearGradient(0,CY-R,0,CY-R+Hd*.55);ls.addColorStop(0,'rgba(190,170,255,.13)');ls.addColorStop(1,'rgba(190,170,255,0)');
  c.fillStyle=ls;c.fillRect(0,CY-R,Wd,Hd*.6);
  const sw=c.createLinearGradient(Wd*.25,0,Wd*.95,0);sw.addColorStop(0,'rgba(255,255,255,0)');sw.addColorStop(.5,'rgba(255,255,255,.05)');sw.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=sw;c.fillRect(0,CY-R,Wd,Hd*.4);c.restore();
  // rim hairlines
  c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.2;c.beginPath();c.arc(CX,CY,R,0,7);c.stroke();
  c.strokeStyle='rgba(183,156,255,.16)';c.beginPath();c.arc(CX,CY,R-5,0,7);c.stroke();
}
let glyphsA=[],glyphsB=[],fsz=13;
function mkGlyphs(str,font,spacingEm,r){
  rctx.font=font;const sp=spacingEm*parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]);
  const ws=[...str].map(ch=>rctx.measureText(ch).width);const tot=ws.reduce((a,b)=>a+b+sp,0);
  const rep=Math.max(1,Math.round(2*Math.PI*r/tot)),f=2*Math.PI*r/(rep*tot);let acc=0;const out=[];
  for(let k=0;k<rep;k++)[...str].forEach((ch,j)=>{out.push({ch,a:(acc+ws[j]/2)/r});acc+=(ws[j]+sp)*f});
  return out;
}
function buildGlyphs(){
  rctx.setTransform(1,0,0,1,0,0);
  fsz=Math.max(13,Wd*.0125);
  glyphsA=mkGlyphs('T&L SMARTS · SMART WATCHES · SET UP BY HAND · JOHANNESBURG · ',`600 ${fsz}px "Barlow Condensed","Arial Narrow",sans-serif`,.42,R-58);
  glyphsB=mkGlyphs('0 5 10 15 20 25 30 ATM · 60 80 100 120 140 160 BPM · 5 10 20 40 80 HRS · ',`600 ${Math.max(11,fsz*.9)}px "Barlow Condensed","Arial Narrow",sans-serif`,.3,R-96);
}
let lastRot=null;
function drawRing(){
  const rot=-posS*DELTA;const c=rctx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,Wd,Hd);
  const[a0,a1]=vis(R,50);const t0=-Math.PI/2+a0,t1=-Math.PI/2+a1;
  const P=(r,t)=>[CX+r*Math.cos(t),CY+r*Math.sin(t)];
  // knurl
  const da=4.8/R;let k0=Math.ceil((t0-rot)/da),k1=Math.floor((t1-rot)/da);
  c.strokeStyle='#2d2748';c.lineWidth=1;c.beginPath();
  for(let k=k0;k<=k1;k++){const t=k*da+rot,co=Math.cos(t),si=Math.sin(t);c.moveTo(CX+(R-1)*co,CY+(R-1)*si);c.lineTo(CX+(R-14)*co,CY+(R-14)*si)}
  c.stroke();
  // ticks
  const d1=Math.PI/180;k0=Math.ceil((t0-rot)/d1);k1=Math.floor((t1-rot)/d1);
  c.beginPath();c.strokeStyle='rgba(255,255,255,.2)';
  for(let k=k0;k<=k1;k++){if(k%5===0)continue;const t=k*d1+rot,co=Math.cos(t),si=Math.sin(t);c.moveTo(CX+(R-20)*co,CY+(R-20)*si);c.lineTo(CX+(R-27)*co,CY+(R-27)*si)}
  c.stroke();c.beginPath();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.4;
  for(let k=k0;k<=k1;k++){if(k%5)continue;const t=k*d1+rot,co=Math.cos(t),si=Math.sin(t);c.moveTo(CX+(R-20)*co,CY+(R-20)*si);c.lineTo(CX+(R-34)*co,CY+(R-34)*si)}
  c.stroke();
  // text rings
  c.textAlign='center';c.textBaseline='middle';
  const run=(gl,font,col,r)=>{
    c.font=font;c.fillStyle=col;
    for(const g of gl){let t=g.a+rot;t=((t+Math.PI*3)%(2*Math.PI))-Math.PI;/* normalise to -PI..PI */
      if(t<t0||t>t1){let t2=t+2*Math.PI;if(t2>t1||t2<t0)continue;t=t2}
      const[x,y]=P(r,t);c.save();c.translate(x,y);c.rotate(t+Math.PI/2);c.fillText(g.ch,0,0);c.restore()}
  };
  run(glyphsA,`600 ${fsz}px "Barlow Condensed","Arial Narrow",sans-serif`,'rgba(255,255,255,.26)',R-58);
  run(glyphsB,`600 ${Math.max(11,fsz*.9)}px "Barlow Condensed","Arial Narrow",sans-serif`,'rgba(150,170,255,.4)',R-96);
  lastRot=rot;
}

/* ---------- frame ---------- */
const blades=$('#blades');
function kick(){if(!running){running=true;lastT=performance.now();requestAnimationFrame(tick)}}
function tick(t){
  const dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;
  posS+=(pos-posS)*(1-Math.exp(-dt*11));
  if(Math.abs(pos-posS)<.0004)posS=pos;
  vel=(posS-prevPosS)/dt;prevPosS=posS;
  const moving=posS!==pos||Math.abs(vel)>.01;
  const a=clamp(Math.round(posS),0,N-1);if(a!==act)setActive(a);
  const rot=-posS*DELTA;
  if(dirty||rot!==lastRot){drawRing();blades.style.transform=`rotate(${(rot*180/Math.PI*3).toFixed(2)}deg)`}
  const blur=moving?Math.min(7,Math.abs(vel)*2.6):0,bq=Math.round(blur*2)/2;
  springBusy=false;
  for(let i=0;i<N;i++){
    const o=itemEls[i],d=i-posS,ad=Math.abs(d);
    if(ad>1.9){if(o.hidden!==true){o.el.style.display='none';o.hidden=true}continue}
    if(o.hidden){o.el.style.display='';o.hidden=false}
    const th=-Math.PI/2+d*DELTA;
    const x=CX+RI*Math.cos(th)-IW/2,y=CY+RI*Math.sin(th)-IH/2;
    o.el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(th+Math.PI/2).toFixed(4)}rad)`;
    o.el.style.opacity=(1-Math.min(.62,ad*.5)).toFixed(3);
    o.el.style.zIndex=10-Math.round(ad*2);
    if(o.bq!==bq){o.cam.style.filter=bq?`blur(${bq}px)`:'';o.bq=bq}
    const target=Math.max(0,1-ad*1.15);
    o.accs.forEach(ac=>{
      const acc=ac.k*(target-ac.s)-ac.c*ac.v;ac.v+=acc*dt;ac.s+=ac.v*dt;
      if(Math.abs(target-ac.s)>.002||Math.abs(ac.v)>.002)springBusy=true;
      const s=clamp(ac.s,0,1.3),sp=1+(1-Math.min(s,1))*.9;
      ac.el.style.transform=`translate(-50%,-50%) translate(${(ac.x*sp*IW).toFixed(1)}px,${(ac.y*sp*IW).toFixed(1)}px) rotate(${(ac.rot+(1-Math.min(s,1))*80*ac.rnd).toFixed(1)}deg)`;
      ac.el.style.opacity=clamp(s*1.4,0,1).toFixed(3);
    });
  }
  dirty=false;
  if(moving||springBusy||pos!==posS)requestAnimationFrame(tick);else running=false;
}
function setActive(i){
  const first=act<0;act=i;
  itemEls.forEach((o,j)=>o.el.classList.toggle('on',j===i));
  $$('#dots button').forEach((b,j)=>b.classList.toggle('on',j===i));
  $('#ixb').style.transform=`scaleX(${(i+1)/N})`;
  scramble(W[i].mark,first);swap(i,first);
}
let scT;
function scramble(txt,first){
  const el=$('#markt');clearInterval(scT);if(first){el.textContent=txt;return}
  const ch='0123456789MNWAB·';const t0=performance.now();
  scT=setInterval(()=>{const p=(performance.now()-t0)/300;if(p>=1){el.textContent=txt;clearInterval(scT);return}
    el.textContent=[...txt].map((c,k)=>c===' '||k<p*txt.length?c:ch[Math.floor(Math.random()*ch.length)]).join('')},45);
}
let swT;
function fillCopy(i){const w=W[i];$('#ixn').textContent=pad(i+1);$('#ht').textContent=w.name;$('#hs').textContent=w.type+' · '+w.year;$('#hd').textContent=w.desc;
  $('#hc').innerHTML=w.chips.map(c=>`<span class="chip">${c}</span>`).join('');$('#hp').textContent=fmt(w.price)}
function swap(i,first){
  const cp=$('#copy');clearTimeout(swT);
  if(first){fillCopy(i);return}
  cp.classList.add('out');
  swT=setTimeout(()=>{fillCopy(act);cp.classList.add('pre');cp.classList.remove('out');
    requestAnimationFrame(()=>requestAnimationFrame(()=>cp.classList.remove('pre')))},300);
}

/* ---------- scroll, wheel, drag ---------- */
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
let twRaf;
function tweenScroll(to,dur=760,cb){
  cancelAnimationFrame(twRaf);const from=scrollY,t0=performance.now();tweening=true;
  if(Math.abs(to-from)<1){tweening=false;cb&&cb();return}
  (function s(t){const p=clamp((t-t0)/dur,0,1);scrollTo(0,from+(to-from)*ease(p));
    if(p<1)twRaf=requestAnimationFrame(s);else{tweening=false;cb&&cb();snapSoon()}})(t0);
}
function goTo(i){i=clamp(i,0,N-1);userTouched();tweenScroll(heroTop+i*SEG,760)}
function heroPos(){return clamp((scrollY-heroTop)/SEG,0,N-1)}
let snapT,ticking=false;
function onScroll(){
  $('#hdr').classList.toggle('sc',scrollY>40);
  const p=heroPos();if(p!==pos){pos=p;kick()}
  clearTimeout(snapT);snapT=setTimeout(snapSoon,170);
  if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;irisCheck()})}
}
function snapSoon(){
  if(tweening||dragging||drawerOpen)return;
  const y=scrollY;if(y<heroTop||y>heroTop+(N-1)*SEG)return;
  const n=clamp(Math.round((y-heroTop)/SEG),0,N-1),to=heroTop+n*SEG;
  if(Math.abs(y-to)>1)tweenScroll(to,420);
}
let acc=0,locked=false;
addEventListener('wheel',e=>{
  if(drawerOpen||e.ctrlKey)return;
  const y=scrollY,end=heroTop+(N-1)*SEG;
  if(y<heroTop-2||y>end+2)return;
  const d=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(!d)return;
  const idx=Math.round(pos);
  if((d<0&&idx<=0&&y<=heroTop+2)||(d>0&&idx>=N-1&&y>=end-2))return;
  e.preventDefault();if(locked)return;
  acc+=d;if(Math.abs(acc)>24){const dir=Math.sign(acc);acc=0;locked=true;setTimeout(()=>locked=false,620);goTo(idx+dir)}
},{passive:false});
let dx0,dp0,dl=[],pid=null;
stage.addEventListener('pointerdown',e=>{
  if(e.button>0||drawerOpen||e.target.closest('button'))return;
  pid=e.pointerId;dx0=e.clientX;dp0=pos;dl=[[performance.now(),e.clientX]];moved=false;
});
addEventListener('pointermove',e=>{
  if(pid!==e.pointerId)return;
  const dx=e.clientX-dx0;
  if(!dragging){if(Math.abs(dx)<7)return;dragging=true;moved=true;stage.classList.add('drag');cancelAnimationFrame(twRaf);tweening=false;userTouched()}
  const p=clamp(dp0-dx/(RI*DELTA),0,N-1);scrollTo(0,heroTop+p*SEG);
  dl.push([performance.now(),e.clientX]);if(dl.length>6)dl.shift();
});
function endDrag(e){
  if(pid!==e.pointerId)return;pid=null;
  if(dragging){
    dragging=false;stage.classList.remove('drag');
    const a=dl[0],b=dl[dl.length-1];let v=0;if(b&&a&&b[0]>a[0])v=-(b[1]-a[1])/(b[0]-a[0])*1000/(RI*DELTA);
    const fl=clamp(v*.22,-1.2,1.2);goTo(Math.round(heroPos()+fl));
    setTimeout(()=>moved=false,60);
  }
}
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(lb.classList.contains('open'))closeLb();else if(drawerOpen)closeDrawer();else closeCart();return}
  if(drawerOpen)return;
  const y=scrollY;if(y<heroTop-Hd*.4||y>heroTop+(N-1)*SEG+Hd*.4)return;
  if(e.key==='ArrowRight'||e.key==='ArrowDown'&&y<=heroTop+(N-1)*SEG){if(e.key==='ArrowDown'&&Math.round(pos)>=N-1)return;e.preventDefault();goTo(Math.round(pos)+1)}
  else if(e.key==='ArrowLeft'||e.key==='ArrowUp'&&y>=heroTop){if(e.key==='ArrowUp'&&Math.round(pos)<=0)return;e.preventDefault();goTo(Math.round(pos)-1)}
  else if(e.key==='Enter'&&!e.target.closest('button,a,input,select')){openDrawer(act)}
});
function userTouched(){$('#hint').classList.add('gone')}
$('#hb').addEventListener('click',()=>openDrawer(act));
$('#dots').innerHTML=W.map((w,i)=>`<button aria-label="Go to ${w.name}"></button>`).join('');
$$('#dots button').forEach((b,i)=>b.addEventListener('click',()=>goTo(i)));
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();const id=a.dataset.go;closeCart();
  const to=id==='top'?0:$('#'+id).getBoundingClientRect().top+scrollY;tweenScroll(to,1100);
}));

/* ---------- drawer ---------- */
const drawer=$('#drawer'),scrim=$('#scrim'),ds=$('#dscroll');
let cw=0,kitOn=false,warrOn=false,shown=0,curPrice=0,lastFocus;
const WARR=449;
function total(){const w=W[cw];return w.price+(kitOn?w.kit:0)+(warrOn?WARR:0)}
let cnT;
function setPrice(){const to=total(),from=curPrice,t0=performance.now();cancelAnimationFrame(cnT);
  (function s(t){const p=clamp((t-t0)/450,0,1),v=from+(to-from)*(1-Math.pow(1-p,3));$('#addp').textContent=fmt(v);if(p<1)cnT=requestAnimationFrame(s);else curPrice=to})(t0)}
function openDrawer(i){
  cw=i;kitOn=false;warrOn=false;const w=W[i];lastFocus=document.activeElement;
  ds.innerHTML=`
   <div class="dr lab" style="--d:0">${pad(i+1)} / 06 · ${w.type}</div>
   <div class="dr" style="--d:1" id="plate"><div class="tilt" id="tilt"><img alt="${w.name}" src="${w.src}"></div></div>
   <h3 class="dr" style="--d:2" id="dname">${w.name}</h3>
   <p class="dr" style="--d:3" id="ddesc">${w.desc}</p>
   <div class="dr sec" style="--d:4"><span class="lab">Specs</span><div class="specs">${w.specs.map(s=>`<div><small>${s[0]}</small><span>${s[1]}</span></div>`).join('')}</div></div>
   <div class="dr sec" style="--d:5"><span class="lab">In the box</span><div class="cond">${w.incl.map(c=>`<span><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5"/></svg>${c}</span>`).join('')}</div></div>
   <div class="dr sec" style="--d:6"><span class="lab">Kit</span><div class="kits">
     <button class="kit on" data-k="0"><b>Watch only</b><small>Set up and calibrated, with strap and charger</small><em>Included</em></button>
     <button class="kit" data-k="1"><b>Shooter kit</b><small>+ travel case, 2nd strap, screen guard, charging stand</small><em>+ ${fmt(w.kit)}</em></button></div></div>
   <div class="dr sec" style="--d:7"><button class="warr" id="warr"><div><b>Extended warranty · 24 months</b><small>Accidental damage and free sensor re-calibration in year two</small></div><em>+ ${fmt(WARR)}</em><span class="sw"></span></button></div>
   <div class="dr sec" style="--d:8"><span class="lab">Shot on this watch</span><div class="shots">${w.shots.map(s=>`<button class="print" data-s="${s}" aria-label="Open photo"><img alt="" src="${IMG[s]}"></button>`).join('')}</div></div>`;
  $$('.kit',ds).forEach(b=>b.addEventListener('click',()=>{kitOn=b.dataset.k==='1';$$('.kit',ds).forEach(x=>x.classList.toggle('on',x===b));setPrice()}));
  $('#warr').addEventListener('click',e=>{warrOn=!warrOn;e.currentTarget.classList.toggle('on',warrOn);setPrice()});
  $$('.print',ds).forEach(p=>p.addEventListener('click',()=>openLb(+p.dataset.s,w.name)));
  const pl=$('#plate'),tl=$('#tilt');
  pl.addEventListener('pointermove',e=>{const r=pl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tl.style.transform=`rotateY(${x*24}deg) rotateX(${-y*20}deg)`});
  pl.addEventListener('pointerleave',()=>tl.style.transform='');
  ds.scrollTop=0;curPrice=w.price;$('#addp').textContent=fmt(w.price);$('#add').classList.remove('done');$('#addt').textContent='Add to cart';
  drawerOpen=true;drawer.classList.add('open');scrim.classList.add('open');drawer.setAttribute('aria-hidden','false');cur.classList.remove('show');closeCart();
  setTimeout(()=>$('#dclose').focus({preventScroll:true}),400);
}
function closeDrawer(){drawerOpen=false;drawer.classList.remove('open');scrim.classList.remove('open');drawer.setAttribute('aria-hidden','true');lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}
$('#dclose').addEventListener('click',closeDrawer);scrim.addEventListener('click',closeDrawer);
const lb=$('#lb');
function openLb(i,name){$('img',lb).src=IMG[i];$('#lbc').textContent='Shot on '+name;lb.classList.add('open')}
function closeLb(){lb.classList.remove('open')}
lb.addEventListener('click',closeLb);

/* ---------- cart ---------- */
let cart=[];
const toast=$('#toast');let toT;
function showToast(msg,img){toast.querySelector('span').textContent=msg;const im=toast.querySelector('img');if(img){im.src=img;toast.classList.remove('nt')}else toast.classList.add('nt');
  toast.classList.add('show');clearTimeout(toT);toT=setTimeout(()=>toast.classList.remove('show'),2800)}
function renderCart(){
  const dd=$('#cartdd');$('#cnt').textContent=cart.length;
  const tot=cart.reduce((s,l)=>s+l.price,0);
  dd.innerHTML=(cart.length?cart.map((l,i)=>`<div class="cl"><img alt="" src="${l.src}"><div><b>${l.name}</b><small>${l.opts}</small></div><span>${fmt(l.price)}</span><button class="x" data-r="${i}" aria-label="Remove ${l.name}">✕</button></div>`).join(''):'<div class="empty">Your cart is empty.</div>')
   +`<div class="ct"><span>Total</span><b>${fmt(tot)}</b></div><button class="btn cta" id="chk" style="width:100%">Checkout</button>`;
  $$('[data-r]',dd).forEach(b=>b.addEventListener('click',()=>{cart.splice(+b.dataset.r,1);renderCart()}));
  $('#chk').addEventListener('click',()=>{closeCart();showToast('Demo store — checkout is switched off')});
}
function closeCart(){$('#cartdd').classList.remove('open')}
$('#cartbtn').addEventListener('click',e=>{e.stopPropagation();$('#cartdd').classList.toggle('open')});
document.addEventListener('click',e=>{if(!e.target.closest('#cartdd,#cartbtn'))closeCart()});
let adding=false;
$('#add').addEventListener('click',()=>{
  if(adding)return;adding=true;const w=W[cw];
  $('#flash').classList.remove('go');void $('#flash').offsetWidth;$('#flash').classList.add('go');
  const src=$('#plate img'),r=src.getBoundingClientRect(),tb=$('#cnt').getBoundingClientRect();
  const fl=document.createElement('img');fl.src=w.src;fl.className='fly';document.body.appendChild(fl);
  const sx=r.left+r.width/2,sy=r.top+r.height/2,ex=tb.left+tb.width/2,ey=tb.top+tb.height/2,cx=(sx+ex)/2,cy=Math.min(sy,ey)-180;
  const t0=performance.now();
  (function f(t){const p=clamp((t-t0)/900,0,1),e=ease(p),q=1-e;
    const x=q*q*sx+2*q*e*cx+e*e*ex,y=q*q*sy+2*q*e*cy+e*e*ey,s=1-.85*e;
    fl.style.width=r.width+'px';fl.style.height=r.height+'px';
    fl.style.transform=`translate(${x-r.width/2}px,${y-r.height/2}px) scale(${s}) rotate(${e*340}deg)`;fl.style.left=0;fl.style.top=0;fl.style.opacity=p>.9?(1-p)*10:1;
    if(p<1)requestAnimationFrame(f);else{fl.remove();
      const opts=(kitOn?'Shooter kit':'Watch only')+(warrOn?' · 24-month warranty':'');
      cart.push({name:w.name,opts,price:total(),src:w.src});renderCart();
      const cb=$('#cartbtn');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump');
      $('#add').classList.add('done');$('#addt').textContent='Added to cart ✓';
      setTimeout(()=>{closeDrawer();showToast(w.name+' · '+(kitOn?'shooter kit':'watch only')+' added to cart',w.src);adding=false},450);
    }})(t0);
});

/* ---------- sections ---------- */
// catalog
const colNames=['Everyday & Fitness','Outdoor & Rugged','Classic & Premium'];
$('#cols').innerHTML=colNames.map((n,c)=>`<div><h3>${n}</h3>`+
  W.map((w,i)=>({w,i})).filter(o=>o.w.col===c).map(o=>`<button class="row" data-i="${o.i}"><span class="th"><img alt="" loading="lazy" src="${o.w.src}"></span><span><span class="nm">${o.w.name}</span><div class="ty">${o.w.type} · ${o.w.year}</div></span><span class="rp"><b>${fmt(o.w.price)}</b><span class="tag ok">In stock</span></span></button>`).join('')+
  EXTRA.filter(x=>x.col===c).map((x,k)=>`<button class="row" data-x="${EXTRA.indexOf(x)}"><span class="th"><svg viewBox="0 0 24 24"><rect x="7" y="5" width="10" height="14" rx="3"/><path d="M9 5l1-3h4l1 3M9 19l1 3h4l1-3"/></svg></span><span><span class="nm">${x.name}</span><div class="ty">${x.type} · ${x.year}</div></span><span class="rp"><b>${fmt(x.price)}</b><span class="tag ${x.tag?'':'ok'}">${x.tag||'In stock'}</span></span></button>`).join('')+`</div>`).join('');
$$('.row[data-i]').forEach(r=>r.addEventListener('click',()=>openDrawer(+r.dataset.i)));
$$('.row[data-x]').forEach(r=>r.addEventListener('click',()=>{const x=EXTRA[+r.dataset.x];showToast(x.name+' — we\'ll email you when it\'s back on the shelf')}));
// iris
(function(){
  const s=$('#iris');let h='<defs><radialGradient id="ig" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c9b8ff"/><stop offset=".5" stop-color="#6a5cff"/><stop offset="1" stop-color="#0a0a2e"/></radialGradient><linearGradient id="bA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#352d57"/><stop offset="1" stop-color="#14111f"/></linearGradient><linearGradient id="bB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241f3d"/><stop offset="1" stop-color="#0d0b16"/></linearGradient><linearGradient id="bz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2548"/><stop offset="1" stop-color="#0c0a16"/></linearGradient><clipPath id="ic"><circle r="150"/></clipPath></defs>';
  h+='<circle r="200" fill="url(#bz)" stroke="rgba(183,156,255,.3)"/><circle r="152" fill="#05040b"/>';
  for(let k=0;k<48;k++){const a=k/48*Math.PI*2,l=k%6===0?12:7;h+=`<line x1="${Math.cos(a)*(190-l)}" y1="${Math.sin(a)*(190-l)}" x2="${Math.cos(a)*190}" y2="${Math.sin(a)*190}" stroke="rgba(255,255,255,${k%6?.25:.6})" stroke-width="${k%6?1:1.6}"/>`}
  ['40','60','80','100','120','140','160','180'].forEach((n,k)=>{const a=k/8*Math.PI*2-Math.PI/2;h+=`<text x="${Math.cos(a)*169}" y="${Math.sin(a)*169+4}" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="600" font-size="13" fill="#b79cff">${n}</text>`});
  h+='<g clip-path="url(#ic)"><circle r="150" fill="url(#ig)"/><g id="bl">';
  for(let k=0;k<9;k++)h+=`<g class="b"><path d="M0 -400H400V400H0Z" fill="url(#b${k%2?'B':'A'})"/><path d="M0 -400V400" stroke="rgba(190,170,255,.75)" stroke-width="1.4"/></g>`;
  h+='</g></g><circle r="150" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>';
  s.innerHTML=h;
})();
const bls=$$('#bl .b'),irw=$('#irisw');let op=0,opT=.15,hover=false,irisRun=false,irisVis=false,lastRd='';
irw.addEventListener('pointerenter',()=>{hover=true;irisKick()});irw.addEventListener('pointerleave',()=>{hover=false;irisKick()});
new IntersectionObserver(es=>{irisVis=es[0].isIntersecting;irisKick()},{rootMargin:'100px'}).observe(irw);
function irisCheck(){if(!irisVis)return;const r=$('#lab').getBoundingClientRect(),c=(r.top+r.height/2)/innerHeight;opT=clamp(1.15-c,0,1);irisKick()}
function irisKick(){if(!irisRun&&irisVis){irisRun=true;requestAnimationFrame(irisTick)}}
function irisTick(){
  const tg=hover?1:opT;op+=(tg-op)*.12;if(Math.abs(tg-op)<.002)op=tg;
  const tw=(1-op)*34,ro=14+op*(150-30);
  bls.forEach((b,k)=>b.setAttribute('transform',`rotate(${-tw*1.6}) rotate(${k/9*360+tw}) translate(${ro} 0)`));
  $('#glow').style.transform=`scale(${.55+op*.55})`;$('#glow').style.opacity=.35+op*.65;
  const rd=op>.97?'Sensor lock 100% · fully calibrated':'Sensor lock '+Math.round(op*100)+'% · hover to calibrate';if(rd!==lastRd){$('#irisr').textContent=rd;lastRd=rd}
  if(op!==tg&&irisVis)requestAnimationFrame(irisTick);else irisRun=false;
}
// count up + reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
  $$('[data-n]',e.target).forEach(el=>{const to=+el.dataset.n,t0=performance.now();(function f(t){const p=clamp((t-t0)/1600,0,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0)})}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
// form
(function(){
  const d=new Date();d.setDate(d.getDate()+2);if(d.getDay()===0)d.setDate(d.getDate()+1);
  $('#fd').value=d.toISOString().slice(0,10);$('#fd').min=new Date().toISOString().slice(0,10);
  let o='';for(let h=11;h<19;h++)for(const m of['00','30'])o+=`<option>${pad(h)}:${m}</option>`;$('#ft').innerHTML=o;$('#ft').value='14:00';
  $('#form').addEventListener('submit',e=>{
    e.preventDefault();const b=$('#fsub');b.innerHTML='<span class="spin"></span> Booking…';b.disabled=true;
    setTimeout(()=>{
      const dt=new Date($('#fd').value+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
      $('#okp').textContent=$('#fs').value+' · '+dt+' · '+$('#ft').value;$('#okc').textContent='TL-'+String(Math.floor(1000+Math.random()*9000));
      $('#ok').classList.add('show');
      setTimeout(()=>{$('#ok').classList.remove('show');b.disabled=false;b.textContent='Book session';$('#form').reset();$('#fd').value=d.toISOString().slice(0,10);$('#ft').value='14:00'},6000);
    },1100);
  });
})();

function fitGiant(){const g=$('.giant'),p=g.parentElement,cs=getComputedStyle(p);g.style.fontSize='100px';const w=g.getBoundingClientRect().width;const av=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);g.style.fontSize=Math.min(100*av/w,Wd*.3)+'px'}
/* ---------- boot ---------- */
build();renderCart();layout();fitGiant();
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{layout();fitGiant();pos=heroPos();posS=pos;prevPosS=pos;kick()},120)});
addEventListener('scroll',onScroll,{passive:true});
pos=heroPos();posS=pos;prevPosS=pos;onScroll();kick();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitGiant();buildGlyphs();dirty=true;kick()});
new IntersectionObserver(es=>{if(es[0].isIntersecting)kick()},{rootMargin:'200px'}).observe(hero);
