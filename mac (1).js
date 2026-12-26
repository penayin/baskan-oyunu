/* Maç günü: kadro, stadyum (2D), radyo */
(()=>{
const AD='Anton Boris Davor Emil Filip Goran Igor Janko Karel Luka Marek Milan Nikola Pavel Radko Stefan Tomas Viktor Zoran Yuri'.split(' '),
SOY='Novak Horvat Petrik Kovar Dragan Melnik Sedlak Vuk Baran Hrubik Lazov Marin Orlov Pesic Rusnak Tokar Zeman Bilic Doran Kostov Ferenc Malin'.split(' '),
POS='K D D D D O O O O F F K D O F'.split(' '),AV=()=>Object.values(byId).reduce((a,c)=>a+strength(c),0)/Object.keys(byId).length;
const STAR=[['Orzavik',9,'Radan Velkor',94],['Orzavik',8,'Marek Narven',88],['Vezdaryn',6,'Viktor Aven',92],['Zarevna',9,'Pavel Zarev',90]];
const squad=id=>{const R=rng(hash('kadro'+id)),b=64+(strength(byId[id])/AV()-1)*75;return POS.map((p,i)=>{const st=STAR.find(x=>x[1]===i&&byId[id].name.startsWith(x[0]));
 const o={no:i+1,p,n:AD[R()*AD.length|0]+' '+SOY[R()*SOY.length|0],yas:18+(R()*16|0),g:Math.round(Math.max(35,Math.min(86,b+R()*10-5-(i>10?7:0))))};
 if(st){o.n=st[2];o.g=st[3];o.star=1}o.m=Math.round(Math.pow(o.g/50,4)*3)*500;return o})};
const css=document.createElement('style');css.textContent=`#mg{position:fixed;inset:0;z-index:200;background:#0c0908;color:#e9dcc0;display:flex;flex-direction:column;font-family:Oswald,sans-serif;font-size:calc(var(--u)*2)}
#mg button{background:#2b2018;color:#f1e4c6;border:1px solid #c9a24b;padding:.4em 1em;font:inherit;border-radius:3px}
#mg .top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.3em .6em}
#mg canvas{flex:1;min-height:0;width:100%;object-fit:contain}
#mg .say{font-family:'Share Tech Mono',monospace;text-align:center;padding:.4em;min-height:2.2em}
#mg .sec{flex:1;display:flex;gap:1em;align-items:center;justify-content:center;background:linear-gradient(#0005,#000b),url(mac_tribun.jpg) center/cover}
#mg .rad{flex:1;overflow:auto;padding:1em 12%;font-family:'Share Tech Mono',monospace;background:radial-gradient(#3a2b18,#0c0908)}
#mg .rad p{margin:.35em 0}.kdr{height:100%;overflow:auto}.kdr table{width:100%;border-collapse:collapse;font-size:calc(var(--u)*1.9)}.kdr td{padding:.3em .6em;border-bottom:1px solid #6d542755}`;document.head.appendChild(css);

const FORM=[[50,91],[86,70],[63,75],[37,75],[14,70],[86,42],[63,47],[37,47],[14,42],[64,15],[36,15]],MEV={K:'Kaleci',D:'Defans',O:'Orta saha',F:'Forvet'};
window.gorus=n=>toastMsg(n+': görüşme ekranı yakında.');
const r0=render;render=function(){r0();if(tab!=='kadro')return;const q=squad(S.club),R=rng(hash('menajer'+S.club)),h=hocaT(),v=()=>Math.round(Math.max(30,Math.min(95,q.slice(0,11).reduce((a,o)=>a+o.g,0)/11+R()*20-10))),mn=AD[R()*AD.length|0]+' '+SOY[R()*SOY.length|0];
 $('screen').innerHTML=`<div class="kd"><div class="kp">${FORM.map(([x,y],i)=>`<div style="left:${x}%;top:${y}%"><i class="${q[i].star?'st':''}">${q[i].g}</i><span>${q[i].n.split(' ')[1]}</span></div>`).join('')}</div>
 <div class="kl"><table>${q.map((o,i)=>`<tr class="${i<11?'':'yd'}"><td>${o.no}</td><td><b>${o.star?'★ ':''}${o.n}</b><small>${MEV[o.p]} · ${o.yas} yaş${i<11?'':' · yedek'}</small></td><td class="g">${o.g}</td><td>${o.m.toLocaleString('tr')} Draz<small>aylık</small></td><td><button onclick="gorus('${o.n}')">Görüş</button></td></tr>`).join('')}</table></div>
 <div class="km"><b>MENAJER · ${mn}</b><span>Karakter: ${h}</span><span>Taktik ${v()}</span><span>Antrenman ${v()}</span><span>Motivasyon ${v()}</span><span>Disiplin ${v()}</span><button onclick="gorus('${mn}')">Görüş</button></div></div>`};
css.textContent+=`#mg .rad{background:url(radyo.jpg) center/cover;padding:0;position:relative;overflow:hidden}#mg .rl{position:absolute;right:2%;bottom:3%;width:52%;max-height:46%;overflow:auto;background:#e6dabbf2;color:#20170f;padding:.5em .9em;box-shadow:0 8px 24px #000;transform:rotate(-.6deg)}.kd{height:100%;min-height:0;display:grid;grid-template:minmax(0,1fr) auto/34% minmax(0,1fr);gap:calc(var(--u))}
.kp{position:relative;background:repeating-linear-gradient(#2c4023 0 12.5%,#27391f 0 25%);border:2px solid #cfc6a855}.kp div{position:absolute;transform:translate(-50%,-50%);text-align:center;font:500 calc(var(--u)*1.5) Oswald,sans-serif;color:#f1e4c6}
.kp i{display:block;margin:auto;width:2.2em;height:2.2em;line-height:2.2em;border-radius:50%;background:var(--accent);border:2px solid #f1e4c6;font-style:normal}.kp i.st{border-color:#f2c14e;box-shadow:0 0 10px #f2c14e}
.kl{overflow:auto;min-height:0}.kl table{width:100%;border-collapse:collapse;font:calc(var(--u)*1.8) Oswald,sans-serif;color:#e9dcc0}.kl td{padding:.25em .4em;border-bottom:1px solid #6d542755}.kl small{display:block;opacity:.65;font-size:.75em}.kl .g{font-size:1.4em;color:#f2c14e}.kl .yd{opacity:.65}
.kd button{background:#2b2018;color:#f1e4c6;border:1px solid #c9a24b;border-radius:3px;padding:.3em .8em;font:inherit}
.km{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.3em 1.4em;align-items:center;background:#1a1411;border-top:2px solid #c9a24b;padding:.5em .8em;font:calc(var(--u)*1.8) Oswald,sans-serif;color:#e9dcc0}.km button{margin-left:auto}
#mg .sec{gap:0;align-items:stretch;background:url(mac_tribun.jpg) center/cover}#mg .sec button{flex:1;border:0;border-radius:0;background:linear-gradient(transparent 50%,#000d);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:6%;font-size:1.8em;letter-spacing:.08em;text-shadow:0 2px 8px #000}#mg .sec button+button{border-left:1px solid #f1e4c688}#mg .sec button:active{background:#c9a24b33}`;

let box,raf,timers=[];
const close=()=>{cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];box.remove()};
const open=h=>{if(box)box.remove();box=document.createElement('div');box.id='mg';box.innerHTML=h;document.body.appendChild(box)};
const end0=endDay;endDay=function(){const nx=nextMatch();if(!nx||S.day!==nx.day||S.played>=FX.length)return end0();
 open(`<div class="top"><b>MAÇ GÜNÜ · ${byId[S.club].name} – ${nx.opp.name}</b><button id="mx">VAZGEÇ</button></div><div class="sec"><button id="mgit">MAÇA GİT<small>moral: güç +%2,5</small></button><button id="mrad">RADYODAN DİNLE<small>15 saniyede özet</small></button></div>`);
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

function radio({T,ev,line,son,score,sc,beep}){open(`<div class="top"><b id="ms">📻 ${sc()}</b><button id="mx">KAPAT ✕</button></div><div class="rad"><div class="rl" id="rl"><p>Cızırtı… Drazovya Radyosu, naklen yayın.</p></div></div>`);$('mx').onclick=close;
 const list=ev.filter(e=>e.gol);ev.filter(e=>!e.gol).slice(0,Math.max(2,5-list.length)).forEach(e=>list.push(e));list.sort((a,b)=>a.min-b.min);
 const say=t=>{const p=document.createElement('p');p.textContent=t;$('rl').appendChild(p);$('rl').scrollTop=1e5};
 list.forEach((e,i)=>{const at=500+i*13000/list.length;timers.push(setTimeout(()=>{say(line(e));beep(300,.08)},at),setTimeout(()=>{if(e.gol){score[e.t]++;beep(660,.5)}say(son(e));$('ms').textContent='📻 '+sc()},at+6000/list.length))});
 timers.push(setTimeout(()=>say('Hakem son düdüğü çaldı. '+sc()),15000))}

function field({T,ev,line,son,score,sc,beep}){open(`<div class="top"><b id="ms"></b><span><button id="sp">1x</button> <button id="sk">ATLA</button> <button id="mx">ÇIK</button></span></div><canvas width="1672" height="578"></canvas><div class="say" id="sy">Takımlar sahada.</div>`);
 const g=box.querySelector('canvas').getContext('2d'),img=new Image();img.src='mac_saha.jpg';
 const DUR=150,slot=DUR/ev.length,rnd=(a,b)=>a+Math.random()*(b-a),xy=(u,v)=>[303-193*v+u*(1077+388*v),129+391*v];
 const BASE=[[.04,.5],[.22,.15],[.18,.38],[.18,.62],[.22,.85],[.45,.12],[.4,.38],[.4,.62],[.45,.88],[.62,.35],[.62,.65]];
 const P=[0,1].flatMap(tm=>BASE.map(([u,v],i)=>({tm,i,bu:tm?1-u:u,bv:v,u:tm?1-u:u,v,f:0,dir:tm?-1:1,kick:0,dive:0})));
 const pl=(tm,i)=>P[tm*11+i],ball={u:.5,v:.5,z:0};let t=0,spd=1,last=performance.now(),own=pl(0,9),fl=null,hold=1,cur=-1,plan=null,flash=0,done=-1;
 const send=(to,u,v,dur,arc,cb)=>{own.kick=.3;beep(180,.03);fl={a:{u:ball.u,v:ball.v},u,v,to,dur,arc,k:0,cb};own=null};
 const mir=(tm,u)=>tm?1-u:u;
 function make(e){const w=Math.random()<.5?.1:.9,F={kanat:[[6,.45,w],[5,.68,w],[8,.86,w],[9,.89,.52]],kontra:[[2,.3,.5],[6,.5,.3],[10,.76,.6]],pas:[[6,.55,.5],[9,.66,.38],[7,.7,.62],[10,.8,.46]],uzak:[[5,.5,.3],[7,.6,w],[6,.72,.52]],korner:[[8,.985,w<.5?.03:.97],[9,.91,.5]],frikik:[[6,.74,.36]],'penaltı':[[9,.885,.5]]}[e.kind];
  const end={gol:[1.012,rnd(.43,.57)],'kurtarış':[.965,rnd(.44,.56)],direk:[.998,.41],aut:[1.045,rnd(.25,.34)],blok:[.9,.5]}[e.son];
  return{e,q:F.map(([i,u,v])=>[pl(e.t,i),mir(e.t,u),v]),end:[mir(e.t,end[0]),end[1]],n:0,shot:false}}
 function play1(){const q=plan.q,e=plan.e;
  if(plan.n<q.length){const[p,u,v]=q[plan.n],first=!plan.n;plan.n++;send(p,u,v,first?.8:e.kind==='korner'?1:.6,first?0:e.kind==='pas'?0:25,()=>{own=p;hold=plan.n===q.length?.7:.35});return}
  if(!plan.shot){plan.shot=true;const[u,v]=plan.end,k=pl(1-e.t,0);if(e.son!=='blok'&&e.son!=='aut'){k.dive=1;k.tv=e.son==='gol'?1-v:v}beep(120,.1);
   send(null,u,v,.42,e.kind==='frikik'?40:10,()=>{done=cur;$('sy').textContent=son(e);if(e.gol){score[e.t]++;flash=2.2;beep(700,.7)}hold=e.gol?2.5:.8;own=null;
    plan.after=()=>{plan=null;const n=e.gol?pl(1-e.t,9):pl(1-e.t,0);if(e.gol){ball.u=.5;ball.v=.5}else{ball.u=n.u;ball.v=n.v}own=n;hold=.8}})}}
 function ambient(){const o=own,m=P.filter(p=>p.tm===o.tm&&p!==o&&p.i&&Math.hypot(p.u-o.u,p.v-o.v)<.4);let to=m[Math.random()*m.length|0]||pl(o.tm,6);
  if(Math.random()<.18){to=P.filter(p=>p.tm!==o.tm&&p.i).sort((a,b)=>Math.hypot(a.u-to.u,a.v-to.v)-Math.hypot(b.u-to.u,b.v-to.v))[0]}
  send(to,to.u+to.dir*.02,to.v,.55,8,()=>{own=to;hold=rnd(.25,.8)})}
 function tick(d){t=Math.min(DUR,t+d);flash-=d;const i=Math.min(ev.length-1,t/slot|0);
  if(i>cur&&t>i*slot+1&&!plan&&!fl){cur=i;plan=make(ev[i]);$('sy').textContent=line(ev[i]);if(!own){own=pl(ev[i].t,6)}hold=.1}
  if(fl){fl.k+=d/fl.dur;const k=Math.min(1,fl.k);ball.u=fl.a.u+(fl.u-fl.a.u)*k;ball.v=fl.a.v+(fl.v-fl.a.v)*k;ball.z=Math.sin(k*Math.PI)*fl.arc;if(k>=1){const c=fl.cb;fl=null;c()}}
  else{hold-=d;if(own){ball.u=own.u+own.dir*.012;ball.v=own.v+.01;ball.z=0}if(hold<=0&&t<DUR){if(plan&&plan.after)plan.after();else if(plan)play1();else if(own)ambient()}}
  for(const p of P){let u=p.bu+(ball.u-.5)*(p.i?.5:.02),v=p.bv+(ball.v-.5)*(p.i?.25:.3),s=.09;
   if(plan){const n=plan.q[plan.n-1],nx=plan.q[plan.n];if(n&&n[0]===p){u=n[1];v=n[2];s=.3}else if(nx&&nx[0]===p){u=nx[1];v=nx[2];s=.22}else if(p.tm!==plan.e.t&&p.i>0&&p.i<5){u=ball.u-p.dir*.06;v=ball.v+(p.i-2.5)*.1;s=.14}}
   else if(fl&&fl.to===p){u=fl.u;v=fl.v;s=.25}else if(own&&own.tm!==p.tm&&p.i&&Math.hypot(p.u-ball.u,p.v-ball.v)<.16){u=ball.u;v=ball.v+.04}else if(own===p){u=p.u+p.dir*.1;v=p.v}
   if(p.dive){u=p.bu;v=p.tv;s=.3;p.dive=Math.max(0,p.dive-d*.6)}
   u=p.i?Math.max(.07,Math.min(.93,u)):p.bu;v=Math.max(.04,Math.min(.96,v));const du=u-p.u,dv=v-p.v,L=Math.hypot(du,dv),m=Math.min(1,d*s/(L||1));p.u+=du*m;p.v+=dv*m;p.du=du;p.run=L>.015;p.f+=p.run?d*13:0;p.kick-=d}}
 const load=f=>{const m=new Image();m.src=f;return m},PL=load('oyuncu.png'),GK=load('kaleci.png'),kits=[];
 function kit(n){if(kits[n])return kits[n];if(!PL.complete||!PL.width)return null;const W=PL.width,H=PL.height/2,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=m.width=W;c.height=m.height=H;
  const x=c.getContext('2d'),y=m.getContext('2d');y.drawImage(PL,0,H,W,H,0,0,W,H);y.globalCompositeOperation='multiply';y.fillStyle=T[n].c;y.fillRect(0,0,W,H);y.globalCompositeOperation='destination-in';y.drawImage(PL,0,H,W,H,0,0,W,H);
  x.drawImage(PL,0,0,W,H,0,0,W,H);x.drawImage(m,0,0);return kits[n]=c}
 function man(p){const[X,Y]=xy(p.u,p.v),h=62+p.v*26,sheet=p.i?kit(p.tm):GK;g.fillStyle='#0007';g.beginPath();g.ellipse(X,Y,h*.2,h*.06,0,0,7);g.fill();
  if(p===own){g.strokeStyle='#ffe28a';g.lineWidth=2;g.beginPath();g.ellipse(X,Y,h*.26,h*.1,0,0,7);g.stroke()}
  if(!sheet||!sheet.width)return;const fw=sheet.width/6,fh=p.i?sheet.height:sheet.height/2,run=1+((p.f/2.6|0)%(p.i?3:2)),party=flash>0&&plan&&p.tm===plan.e.t;
  const n=!p.i&&p.dive>.2?3:p.run?run:party?5:p.i&&p.kick>0?4:!p.i&&plan?4:0;
  if(p.run&&Math.abs(p.du)>.004)p.face=p.du>0?1:-1;else if(!p.run)p.face=ball.u>p.u?1:-1;
  const w=h*fw/fh;g.save();g.translate(X,Y);g.scale(p.face||p.dir,1);g.drawImage(sheet,n*fw,0,fw,fh,-w/2,-h,w,h);g.restore()}
 function step(now){const d=Math.min(.05,(now-last)/1000)*spd;last=now;if(t<DUR||fl)tick(d);g.drawImage(img,0,0,1672,578);
  P.slice().sort((a,b)=>a.v-b.v).forEach(man);const[x,y]=xy(ball.u,ball.v);g.fillStyle='#0008';g.beginPath();g.arc(x,y,5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y-6-ball.z,6.5,0,7);g.fill();
  if(flash>0){g.font='700 130px Oswald';g.textAlign='center';g.fillStyle='#f6d994';g.strokeStyle='#000';g.lineWidth=9;g.strokeText('GOL!',836,300);g.fillText('GOL!',836,300)}
  $('ms').textContent=(t>=DUR?'MS  ':Math.round(t*.6)+"'  ")+sc();if(t>=DUR){$('sy').textContent='Maç bitti. '+sc();$('mx').textContent='SONUCA DÖN'}raf=requestAnimationFrame(step)}
 $('mx').onclick=close;$('sp').onclick=e=>{spd=spd===4?1:spd*2;e.target.textContent=spd+'x'};$('sk').onclick=()=>{t=DUR;fl=plan=null;score[0]=ev.filter(e=>e.gol&&!e.t).length;score[1]=ev.filter(e=>e.gol&&e.t).length};
 raf=requestAnimationFrame(step)}
})();
