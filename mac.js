/* Maç günü: kadro, stadyum (2D), radyo */
(()=>{
const AD='Anton Boris Davor Emil Filip Goran Igor Janko Karel Luka Marek Milan Nikola Pavel Radko Stefan Tomas Viktor Zoran Yuri'.split(' '),
SOY='Novak Horvat Petrik Kovar Dragan Melnik Sedlak Vuk Baran Hrubik Lazov Marin Orlov Pesic Rusnak Tokar Zeman Bilic Doran Kostov Ferenc Malin'.split(' '),
POS='K D D D D O O O O F F K D O F'.split(' '),AV=Object.values(byId).reduce((a,c)=>a+strength(c),0)/Object.keys(byId).length;
const squad=id=>{const R=rng(hash('kadro'+id)),b=60+(strength(byId[id])/AV-1)*60;return POS.map((p,i)=>({no:i+1,p,n:AD[R()*AD.length|0]+' '+SOY[R()*SOY.length|0],yas:18+(R()*16|0),g:Math.round(Math.max(35,Math.min(92,b+R()*12-6-(i>10?6:0))))}))};

const css=document.createElement('style');css.textContent=`#mg{position:fixed;inset:0;z-index:200;background:#0c0908;color:#e9dcc0;display:flex;flex-direction:column;font-family:Oswald,sans-serif;font-size:calc(var(--u)*2)}
#mg button{background:#2b2018;color:#f1e4c6;border:1px solid #c9a24b;padding:.4em 1em;font:inherit;border-radius:3px}
#mg .top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.3em .6em}
#mg canvas{flex:1;min-height:0;width:100%;object-fit:contain}
#mg .say{font-family:'Share Tech Mono',monospace;text-align:center;padding:.4em;min-height:2.2em}
#mg .sec{flex:1;display:flex;gap:1em;align-items:center;justify-content:center;background:linear-gradient(#0005,#000b),url(mac_tribun.jpg) center/cover}
#mg .rad{flex:1;overflow:auto;padding:1em 12%;font-family:'Share Tech Mono',monospace;background:radial-gradient(#3a2b18,#0c0908)}
#mg .rad p{margin:.35em 0}.kdr{height:100%;overflow:auto}.kdr table{width:100%;border-collapse:collapse;font-size:calc(var(--u)*1.9)}.kdr td{padding:.3em .6em;border-bottom:1px solid #6d542755}`;document.head.appendChild(css);

const r0=render;render=function(){r0();if(tab==='kadro')$('screen').innerHTML=`<div class="kdr"><table><tr><td>No</td><td>Mevki</td><td>Oyuncu</td><td>Yaş</td><td>Güç</td></tr>${squad(S.club).map((o,i)=>`<tr style="opacity:${i<11?1:.6}"><td>${o.no}</td><td>${{K:'Kaleci',D:'Defans',O:'Orta saha',F:'Forvet'}[o.p]}</td><td>${o.n}</td><td>${o.yas}</td><td>${o.g}</td></tr>`).join('')}</table></div>`};

let box,raf,timers=[];
const close=()=>{cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];box.remove()};
const open=h=>{if(box)box.remove();box=document.createElement('div');box.id='mg';box.innerHTML=h;document.body.appendChild(box)};
const end0=endDay;endDay=function(){const nx=nextMatch();if(!nx||S.day!==nx.day||S.played>=FX.length)return end0();
 open(`<div class="top"><b>MAÇ GÜNÜ · ${byId[S.club].name} – ${nx.opp.name}</b><button id="mx">VAZGEÇ</button></div><div class="sec"><button id="mgit">MAÇA GİT<br><small>takıma moral: güç +%2,5</small></button><button id="mrad">RADYODAN DİNLE</button></div>`);
 $('mx').onclick=close;$('mgit').onclick=()=>play(nx,true);$('mrad').onclick=()=>play(nx,false)};

function play(nx,go){if(go)S.push={r:nx.r,d:(S.push&&S.push.r===nx.r?S.push.d:0)+.025};const n=S.played;end0();if(S.played===n){close();return}
 const [h,a,x,y]=S.results[n].find(m=>m.includes(S.club)),T=[h,a].map(i=>({id:i,n:byId[i].name,c:byId[i].color.main,s:squad(i)}));
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));if(Math.hypot(...rgb(T[0].c).map((v,i)=>v-rgb(T[1].c)[i]))<110)T[1].c=rgb(T[0].c)[0]+rgb(T[0].c)[1]+rgb(T[0].c)[2]>450?'#222222':'#e8e0cc';
 const ev=[],kinds=['kanat','kontra','pas','uzak','korner','frikik','penaltı'];let k=Math.random()*7|0;
 const add=(t,gol)=>{const kind=kinds[(k+=1+(Math.random()*2|0))%(gol?7:6)],p=T[t].s[5+(Math.random()*6|0)],q=T[t].s[5+(Math.random()*6|0)];ev.push({t,gol,kind,p,q,son:gol?'gol':['kurtarış','direk','aut','blok'][Math.random()*4|0]})};
 for(let i=0;i<x;i++)add(0,true);for(let i=0;i<y;i++)add(1,true);const m=Math.max(5,11-x-y);for(let i=0;i<m;i++)add(i%2,false);
 ev.sort(()=>Math.random()-.5);ev.forEach((e,i)=>e.min=Math.min(90,Math.round((i+.2+Math.random()*.6)*90/ev.length)+1));
 const GIR={kanat:'kanattan iniyor, ortaya kesiyor',kontra:'kontratağa kalktı, önü boş',pas:'ver-kaçlarla ceza sahasına giriyor',uzak:'uzaktan yükleniyor',korner:'korneri kullanıyor',frikik:'frikiğin başında','penaltı':'penaltı noktasında'},
 SON={gol:'GOOOL!','kurtarış':'Kaleci çıkardı!',direk:'Direkten döndü!',aut:'Top az farkla auta.',blok:'Savunma araya girdi.'},
 line=e=>`${e.min}' ${T[e.t].n}: ${e.p.n} ${GIR[e.kind]}…`,son=e=>SON[e.son]+(e.gol?' '+(e.kind==='korner'?e.q.n:e.p.n):'');
 const score=[0,0],sc=()=>`${T[0].n} ${score[0]} – ${score[1]} ${T[1].n}`,beep=(f,d)=>{if(!S.mute)tone(f,d)};
 (go?field:radio)({T,ev,line,son,score,sc,beep})}

function radio({T,ev,line,son,score,sc,beep}){open(`<div class="top"><b id="ms">📻 ${sc()}</b><button id="mx">KAPAT ✕</button></div><div class="rad" id="rl"><p>Cızırtı… Drazovya Radyosu, naklen yayın.</p></div>`);$('mx').onclick=close;
 const list=ev.filter(e=>e.gol);ev.filter(e=>!e.gol).slice(0,Math.max(2,5-list.length)).forEach(e=>list.push(e));list.sort((a,b)=>a.min-b.min);
 const say=t=>{const p=document.createElement('p');p.textContent=t;$('rl').appendChild(p);$('rl').scrollTop=1e5};
 list.forEach((e,i)=>{const at=500+i*13000/list.length;timers.push(setTimeout(()=>{say(line(e));beep(300,.08)},at),setTimeout(()=>{if(e.gol){score[e.t]++;beep(660,.5)}say(son(e));$('ms').textContent='📻 '+sc()},at+6000/list.length))});
 timers.push(setTimeout(()=>say('Hakem son düdüğü çaldı. '+sc()),15000))}

function field({T,ev,line,son,score,sc,beep}){open(`<div class="top"><b id="ms"></b><span><button id="sp">1x</button> <button id="sk">ATLA</button> <button id="mx">ÇIK</button></span></div><canvas width="1672" height="578"></canvas><div class="say" id="sy">Takımlar sahada.</div>`);
 const g=box.querySelector('canvas').getContext('2d'),img=new Image();img.src='mac_saha.jpg';
 let t=0,spd=1,last=performance.now(),shown=-1,done=-1;const DUR=150,HL=8,slot=DUR/ev.length;
 $('mx').onclick=close;$('sp').onclick=e=>{spd=spd===4?1:spd*2;e.target.textContent=spd+'x'};$('sk').onclick=()=>{t=DUR;score[0]=ev.filter(e=>e.gol&&!e.t).length;score[1]=ev.filter(e=>e.gol&&e.t).length;done=ev.length-1;shown=done};
 const xy=(u,v)=>[303-193*v+u*(1077+388*v),129+391*v];
 const BASE=[[.04,.5],[.2,.15],[.17,.38],[.17,.62],[.2,.85],[.42,.12],[.38,.38],[.38,.62],[.42,.88],[.6,.35],[.6,.65]];
 const P=[0,1].flatMap(tm=>BASE.map(([u,v],i)=>({tm,i,u:tm?1-u:u,v,bu:tm?1-u:u,bv:v,f:Math.random()*6})));
 let ball={u:.5,v:.5};
 const path=e=>{const s=Math.random,w=s()<.5?.08:.92,end={gol:[1.01,.44+s()*.12],'kurtarış':[.965,.5],direk:[.995,.41],aut:[1.04,.28],blok:[.86,.5]}[e.son];
  const W={kanat:[[.5,w],[.72,w],[.9,w],[.9,.55]],kontra:[[.15,.5],[.4,.3],[.65,.6],[.84,.45]],pas:[[.55,.5],[.65,.35],[.73,.6],[.83,.48]],uzak:[[.5,.4],[.62,w],[.68,.5],[.7,.5]],korner:[[.99,w<.5?.02:.98],[.99,w<.5?.02:.98],[.92,.55],[.91,.5]],frikik:[[.74,.34],[.74,.34],[.74,.34],[.75,.35]],'penaltı':[[.885,.5],[.885,.5],[.885,.5],[.885,.5]]}[e.kind];
  return[...W,end].map(([u,v])=>[e.t?1-u:u,v])};
 ev.forEach(e=>e.path=path(e));
 function step(now){const dt=Math.min(.05,(now-last)/1000);last=now;t=Math.min(DUR,t+dt*spd);
  const i=Math.min(ev.length-1,t/slot|0),e=ev[i],q=(t-i*slot-(slot-HL))/HL,hl=t<DUR&&q>=0;let tu,tv,lift=0;
  if(hl){const z=Math.min(.999,q/.85)*(e.path.length-1),j=z|0,f=z-j,A=e.path[j],B=e.path[j+1];tu=A[0]+(B[0]-A[0])*f;tv=A[1]+(B[1]-A[1])*f;lift=Math.sin(f*Math.PI)*(j===e.path.length-2?18:8);
   if(shown<i){shown=i;$('sy').textContent=line(e);beep(420,.1)}
   if(q>.85&&done<i){done=i;if(e.gol){score[e.t]++;beep(700,.6)}$('sy').textContent=son(e)}}
  else{const s=t*.45|0;tu=.3+((s*37)%41)/100;tv=.15+((s*53)%71)/100}
  const sp=hl?10:2.2;ball.u+=(tu-ball.u)*Math.min(1,dt*sp*spd);ball.v+=(tv-ball.v)*Math.min(1,dt*sp*spd);
  g.drawImage(img,0,0,1672,578);
  const near=[0,1].map(tm=>P.filter(p=>p.tm===tm&&p.i).sort((a,b)=>Math.hypot(a.u-ball.u,a.v-ball.v)-Math.hypot(b.u-ball.u,b.v-ball.v)).slice(0,2));
  P.slice().sort((a,b)=>a.v-b.v).forEach(p=>{let u=p.bu+(ball.u-.5)*(p.i?.55:.04),v=p.bv+(ball.v-.5)*(p.i?.3:.35);
   if(near[p.tm].includes(p)){u=ball.u+(p.tm?.025:-.025);v=ball.v+(near[p.tm][0]===p?.02:-.09)}
   if(t>=DUR){u=p.bu;v=p.bv}
   const du=Math.max(.02,Math.min(.98,u))-p.u,dv=Math.max(.03,Math.min(.97,v))-p.v,d=Math.hypot(du,dv),m=Math.min(1,dt*spd*(near[p.tm].includes(p)?.22:.11)/(d||1));p.u+=du*m;p.v+=dv*m;p.f+=d>.01?dt*spd*12:0;
   const[X,Y]=xy(p.u,p.v),k=1+p.v*.55,leg=Math.sin(p.f)*5*k;
   g.fillStyle='#0006';g.beginPath();g.ellipse(X+5,Y,11*k,4*k,0,0,7);g.fill();
   g.strokeStyle='#1a1411';g.lineWidth=4*k;g.beginPath();g.moveTo(X,Y-12*k);g.lineTo(X-leg,Y);g.moveTo(X,Y-12*k);g.lineTo(X+leg,Y);g.stroke();
   g.fillStyle=p.i?T[p.tm].c:'#d8b640';g.fillRect(X-7*k,Y-27*k,14*k,16*k);g.strokeStyle='#eee8';g.lineWidth=1;g.strokeRect(X-7*k,Y-27*k,14*k,16*k);
   g.fillStyle='#c99a75';g.beginPath();g.arc(X,Y-32*k,5*k,0,7);g.fill()});
  const[bx,by]=xy(ball.u,ball.v);g.fillStyle='#fff';g.beginPath();g.arc(bx,by-4-lift,6,0,7);g.fill();
  if(hl&&q>.85&&e.gol){g.font='700 120px Oswald';g.textAlign='center';g.fillStyle='#f6d994';g.strokeStyle='#000';g.lineWidth=8;g.strokeText('GOL!',836,300);g.fillText('GOL!',836,300)}
  $('ms').textContent=`${Math.round(t/DUR*90)}'  ${sc()}`;
  if(t>=DUR){$('sy').textContent='Maç bitti. '+sc();$('mx').textContent='SONUCA DÖN';$('ms').textContent='MS  '+sc()}
  raf=requestAnimationFrame(step)}
 raf=requestAnimationFrame(step)}
})();
