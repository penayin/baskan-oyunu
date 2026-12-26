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
 $('screen').innerHTML=`<div class="kd"><div class="kp"><svg viewBox='0 0 68 105' preserveAspectRatio='none'><path d='M2 2H66V103H2ZM2 52.5H66M14 2V19H54V2M25 2V8H43V2M14 103V86H54V103M25 103V97H43V103M25 52.5a9 9 0 1 0 18 0a9 9 0 1 0-18 0'/></svg>${FORM.map(([x,y],i)=>`<div style="left:${x}%;top:${y}%"><i class="${q[i].star?'st':''}">${q[i].g}</i><span>${q[i].n.split(' ')[1]}</span></div>`).join('')}</div>
 <div class="kl"><table>${q.map((o,i)=>`<tr class="${i<11?'':'yd'}"><td>${o.no}</td><td><b>${o.star?'★ ':''}${o.n}</b><small>${MEV[o.p]} · ${o.yas} yaş${i<11?'':' · yedek'}</small></td><td class="g">${o.g}</td><td>${o.m.toLocaleString('tr')} Draz<small>aylık</small></td><td><button onclick="gorus('${o.n}')">Görüş</button></td></tr>`).join('')}</table></div>
 <div class="km"><i class="foto">FOTO</i><b>MENAJER · ${mn}</b><span>Karakter: ${h}</span><span>Taktik ${v()}</span><span>Antrenman ${v()}</span><span>Motivasyon ${v()}</span><span>Disiplin ${v()}</span><button onclick="gorus('${mn}')">Görüş</button></div></div>`};
css.textContent+=`#mg .rad{background:url(radyo.jpg) center/cover;padding:0;position:relative;overflow:hidden}#mg .rl{position:absolute;right:2%;bottom:3%;width:52%;max-height:46%;overflow:auto;background:#e6dabbf2;color:#20170f;padding:.5em .9em;box-shadow:0 8px 24px #000;transform:rotate(-.6deg)}.kd{height:100%;min-height:0;display:grid;grid-template:minmax(0,1fr) auto/34% minmax(0,1fr);gap:calc(var(--u))}
.kp{position:relative;background:repeating-linear-gradient(#2c4023 0 12.5%,#27391f 0 25%);border:2px solid #cfc6a855}.kp div{position:absolute;transform:translate(-50%,-50%);text-align:center;font:500 calc(var(--u)*1.5) Oswald,sans-serif;color:#f1e4c6}
.kp i{display:block;margin:auto;width:2.2em;height:2.2em;line-height:2.2em;border-radius:50%;background:var(--accent);border:2px solid #f1e4c6;font-style:normal}.kp i.st{border-color:#f2c14e;box-shadow:0 0 10px #f2c14e}
.kl{overflow:auto;min-height:0}.kl table{width:100%;border-collapse:collapse;font:calc(var(--u)*1.8) Oswald,sans-serif;color:#e9dcc0}.kl td{padding:.25em .4em;border-bottom:1px solid #6d542755}.kl small{display:block;opacity:.65;font-size:.75em}.kl .g{font-size:1.4em;color:#f2c14e}.kl .yd{opacity:.65}
.kd button{background:#2b2018;color:#f1e4c6;border:1px solid #c9a24b;border-radius:3px;padding:.3em .8em;font:inherit}
.km{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.3em 1.4em;align-items:center;background:#1a1411;border-top:2px solid #c9a24b;padding:.5em .8em;font:calc(var(--u)*1.8) Oswald,sans-serif;color:#e9dcc0}.km button{margin-left:auto}
#mg .sec{gap:0;align-items:stretch;background:url(mac_tribun.jpg) center/cover}#mg .sec button{flex:1;border:0;border-radius:0;background:linear-gradient(transparent 50%,#000d);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:6%;font-size:1.8em;letter-spacing:.08em;text-shadow:0 2px 8px #000}#mg .sec button+button{border-left:1px solid #f1e4c688}#mg .sec button:active{background:#c9a24b33}`;;css.textContent+=`.kd{grid-template-columns:38% minmax(0,1fr);gap:calc(var(--u)*2.4);padding:calc(var(--u))}.kp svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#e9e3c8aa;stroke-width:2px;vector-effect:non-scaling-stroke}.kp svg path{vector-effect:non-scaling-stroke}
.kl td{padding:.65em .7em}.km{gap:.5em 2em;padding:1em 1.2em;font-size:calc(var(--u)*2.2)}.km .foto{width:4.6em;height:5.4em;display:grid;place-items:center;border:1px dashed #c9a24b;font-style:normal;opacity:.6}`;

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
 const g=box.querySelector('canvas').getContext('2d'),load=f=>{const m=new Image();m.src=f;return m},img=load('mac_saha.jpg'),AT=load('futbolcu.png'),W=200,H=170,kits={};
 const DUR=150,slot=DUR/ev.length,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],xy=(u,v)=>[303-193*v+u*(1077+388*v),129+391*v],uv=(x,y)=>{const v=(y-129)/391;return[(x-303+193*v)/(1077+388*v),v]};
 const goalPt=(tm,s,deep)=>{const p=tm?[[233,274],[207,326]]:[[1450,273],[1476,326]],x=p[0][0]+(p[1][0]-p[0][0])*s,y=p[0][1]+(p[1][1]-p[0][1])*s;return uv(x+(tm?-1:1)*deep,y)};
 function kit(c){if(kits[c])return kits[c];const k=document.createElement('canvas'),m=document.createElement('canvas');k.width=m.width=W*9;k.height=m.height=H*3;const x=k.getContext('2d'),y=m.getContext('2d'),sh=()=>y.drawImage(AT,0,H*5,W*9,H*3,0,0,W*9,H*3);
  sh();y.globalCompositeOperation='multiply';y.fillStyle=c;y.fillRect(0,0,W*9,H*3);y.globalCompositeOperation='destination-in';sh();x.drawImage(AT,0,0,W*9,H*3,0,0,W*9,H*3);x.drawImage(m,0,0);return AT.width?kits[c]=k:k}
 const BASE=[[.06,.44],[.22,.15],[.18,.38],[.18,.62],[.22,.85],[.45,.12],[.4,.38],[.4,.62],[.45,.88],[.62,.35],[.62,.65]];
 const P=[0,1].flatMap(tm=>BASE.map(([u,v],i)=>({tm,i,bu:tm?1-u:u,bv:v,u:tm?1-u:u,v,f:Math.random()*9,face:tm?-1:1,act:null,at:0})));
 const ref={ref:1,u:.45,v:.6,f:0,face:1,at:0},pl=(tm,i)=>P[tm*11+i],ball={u:.5,v:.5,z:0},say=x=>$('sy').textContent=x;
 let t=0,spd=1,last=performance.now(),own=pl(0,9),fl=null,hold=1,cur=-1,plan=null,flash=0,foul=null,zoom=1,zc=[836,289],chance=0;
 const pose=(p,r,c,s)=>{p.act=[r,c];p.at=s};
 const send=(to,u,v,dur,arc,cb,curve=0)=>{if(own)pose(own,1,7,.3);beep(180,.03);fl={a:[ball.u,ball.v],u,v,to,dur,arc,curve,k:0,cb};own=null};
 const BUILD=[[[6,.45,1],[5,.68,1],[8,.86,1,'c'],[9,.89,.5]],[[2,.3,.5],[6,.5,.3],[10,.76,.6,'d']],[[6,.55,.5],[9,.66,.38],[7,.7,.62],[10,.8,.46]],[[5,.5,.3],[7,.6,1],[6,.73,.5]],[[1,.4,0],[5,.7,0,'d'],[5,.88,.1,'d'],[10,.87,.45,'c']],[[9,.6,.5],[6,.68,.3],[9,.84,.4,'d']],[[4,.35,1],[10,.62,.8],[10,.8,.6,'d']],[[7,.5,.2],[10,.72,.2],[9,.8,.55]],[[8,.985,1],[9,.91,.5,'c']],[[6,.55,.7],[7,.6,.4,'d'],[7,.76,.52,'d']]];
 // bitiriş: [poz satırı, sütun, süre, yükseklik, falso, söz]
 const FIN=[[2,0,.36,10,0,'Sert vurdu!'],[1,7,.62,4,0,'Köşeye plase!'],[1,7,.8,95,0,'Aşırttı!'],[2,1,.42,30,0,'Gelişine vole!'],[1,7,.7,45,.09,'Falsolu vuruş!'],[2,6,.45,55,0,'Kafayı vurdu!'],[2,0,.48,2,-.05,'Yerden köşeye!']];
 function make(e,i){const flip=Math.random()<.5,w=()=>rnd(.06,.14),m=u=>e.t?1-u:u,b=BUILD[e.kind==='korner'?8:e.kind==='penaltı'?-1:(Math.random()*10|0)]||[[9,.87,.44]],fin=e.kind==='penaltı'?FIN[0]:pick(FIN);
  const q=b.map(([n,u,v,k])=>[pl(e.t,n),m(u),Math.max(.04,Math.min(.96,(v===1?(k==='x'?.5:1-w()):v===0?w():v+rnd(-.07,.07)))),k||'p']);
  if(flip&&e.kind!=='penaltı')q.forEach(x=>x[2]=1-x[2]);
  const s=rnd(.18,.82),end={gol:()=>goalPt(e.t,s,14),'kurtarış':()=>goalPt(e.t,s,-22),direk:()=>goalPt(e.t,pick([0,1]),0),aut:()=>goalPt(e.t,pick([-.7,1.7]),26),blok:()=>[m(.9),rnd(.4,.5)]}[e.son]();
  return{e,q,fin,end,n:0,shot:0,isFoul:!e.gol&&chance++%3===1}}
 function play1(){const{q,e,fin}=plan;
  if(plan.isFoul&&plan.n>=q.length-1)return startFoul();
  if(plan.n<q.length){const[p,u,v,k]=q[plan.n],first=!plan.n;plan.n++;
   if(k==='d'&&own){const c=own;c.go=[u,v,.17];hold=1.3;plan.drib=c;if(p!==c){plan.n--;q[plan.n]=[p,u,v,'p']}else plan.after=null;return}
   send(p,u,v,first?.8:k==='c'?1:.55,first?0:k==='c'?70:6,()=>{own=p;plan&&(plan.drib=null);hold=plan&&plan.n===q.length?.55:.3});return}
  if(!plan.shot){plan.shot=1;const s=own,k=pl(1-e.t,0),[u,v]=plan.end,[r,c,dur,arc,cv,txt]=fin;say(txt);if(s)pose(s,r,c,.7);
   pose(k,3,e.son==='aut'?2:e.son==='kurtarış'?5:pick([3,4]),1.6);k.go=[k.u,e.son==='gol'&&Math.random()<.5?.88-v:v,.3];beep(120,.1);
   fl={a:[ball.u,ball.v],u,v,dur,arc,curve:cv,k:0,cb:()=>{const n=plan.q[plan.q.length-1][0];say(son(e));
    if(e.gol){score[e.t]++;flash=3.5;beep(700,.7);plan.party=n;n.go=[e.t?.1:.9,n.v<.5?.1:.9,.2];hold=3.6}else{if(e.son==='kurtarış'){pose(k,3,6,1.4)}hold=1.3}
    plan.after=()=>{const g0=e.gol;plan=null;const x=pl(1-e.t,g0?9:0);if(g0){ball.u=.5;ball.v=.5;x.u=.5;x.v=.5}own=x;pose(x,x.i?1:4,x.i?7:e.son==='kurtarış'?0:1,.6);ball.u=x.u;ball.v=x.v;hold=.9}}};own=null}}
 function startFoul(){const e=plan.e,a=own||pl(e.t,9),d=P.filter(p=>p.tm!==e.t&&p.i).sort((x,y)=>Math.hypot(x.u-a.u,x.v-a.v)-Math.hypot(y.u-a.u,y.v-a.v))[0];
  d.go=[a.u,a.v,.5];a.go=null;foul={a,d,k:0,card:Math.random()<.5,m:[2,6,9].flatMap(i=>[pl(e.t,i),pl(1-e.t,i)]).filter(p=>p!==a&&p!==d)};own=null;fl=null;plan=null;say(`Sert giriş! ${T[1-e.t].s[d.i].n} rakibini biçti!`)}
 function foulTick(d){const f=foul,k=f.k+=d,{a,d:df}=f;pose(a,2,5,.1);if(k<1.2)pose(df,2,5,.1);else{df.go=[a.u-a.face*.035,a.v,.08]}
  if(k>.5)ref.go=[a.u,a.v+.07,.3];if(k>1.2)f.m.forEach((p,i)=>p.go=[a.u+(p.tm===a.tm?-.04:.04)*a.face+(i%3-1)*.012,a.v+(i%3-1)*.09,.17]);
  if(k>2.6&&k<4.8){if(!f.s){f.s=1;say('Ortalık karıştı! Oyuncular birbirine girdi, hakem araya giriyor.');beep(900,.5)}f.m.concat(df).forEach(p=>{p.u+=Math.sin(k*14+p.f)*.0012;pose(p,2,p.tm?4:6,.1)});ref.go=[a.u,a.v+.01,.3]}
  if(k>4.8){if(f.card===true){say(`Hakem sarı kartını çıkardı: ${T[df.tm].s[df.i].n}.`);f.card=2}f.m.forEach(p=>p.go=null);df.go=null}
  if(k>6){foul=null;own=a;a.act=null;hold=.8;say('Serbest vuruş kullanılıyor.')}ball.u=a.u+.02;ball.v=a.v+.02;ball.z=0}
 function ambient(){const o=own,m=P.filter(p=>p.tm===o.tm&&p!==o&&p.i&&Math.hypot(p.u-o.u,p.v-o.v)<.4);let to=pick(m)||pl(o.tm,6);
  if(Math.random()<.25){o.go=[o.u+(o.tm?-.08:.08),o.v+rnd(-.12,.12),.13];hold=.9;return}
  if(Math.random()<.2){const d=P.filter(p=>p.tm!==o.tm&&p.i).sort((a,b)=>Math.hypot(a.u-o.u,a.v-o.v)-Math.hypot(b.u-o.u,b.v-o.v))[0];d.go=[o.u,o.v,.3];pose(d,2,5,.6);own=null;hold=.5;setTimeout(()=>{own=d;d.go=null},350);return}
  o.go=null;send(to,to.u+(to.tm?-.02:.02),to.v,.55,8,()=>{own=to;hold=rnd(.2,.7)})}
 function move(p,u,v,s,d){const du=u-p.u,dv=v-p.v,L=Math.hypot(du,dv),m=Math.min(1,d*s/(L||1));p.u+=du*m;p.v+=dv*m;p.run=L>.012;if(p.run){p.f+=d*11;if(Math.abs(du)>.005)p.face=du>0?1:-1}else p.face=ball.u>p.u?1:-1}
 function tick(d){t=Math.min(DUR,t+d);flash-=d;const i=Math.min(ev.length-1,t/slot|0);
  if(i>cur&&t>i*slot+.5&&!plan&&!fl&&!foul){cur=i;plan=make(ev[i]);say(line(ev[i]));own=own||pl(ev[i].t,6);hold=.1}
  if(foul)foulTick(d);
  else if(fl){fl.k+=d/fl.dur;const k=Math.min(1,fl.k),s=Math.sin(k*Math.PI);ball.u=fl.a[0]+(fl.u-fl.a[0])*k;ball.v=fl.a[1]+(fl.v-fl.a[1])*k+s*(fl.curve||0);ball.z=s*fl.arc;if(k>=1){const c=fl.cb;fl=null;c()}}
  else{hold-=d;if(own){ball.u=own.u+own.face*.014;ball.v=own.v+.012;ball.z=0}if(hold<=0&&t<DUR){if(plan&&plan.after)plan.after();else if(plan)play1();else if(own)ambient()}}
  for(const p of P){let u=p.bu+(ball.u-.5)*(p.i?.5:.02),v=p.bv+(ball.v-.5)*(p.i?.3:.12),s=.085;p.at-=d;if(p.at<=0)p.act=null;
   const party=plan&&plan.party;
   if(p.go)[u,v,s]=p.go;else if(party&&p.tm===party.tm&&p.i>4){u=party.u+((p.i%3)-1)*.035;v=party.v+((p.i%2)-.5)*.14;s=.19}else if(party){u=p.u;v=p.v}
   else if(plan){const n=plan.q[plan.n-1],nx=plan.q[plan.n];if(n&&n[0]===p){u=n[1];v=n[2];s=.3}else if(nx&&nx[0]===p){u=nx[1];v=nx[2];s=.22}else if(p.tm!==plan.e.t&&p.i>0&&p.i<5){u=ball.u+(p.tm?.06:-.06);v=ball.v+(p.i-2.5)*.1;s=.14}}
   else if(fl&&fl.to===p){u=fl.u;v=fl.v;s=.25}else if(own&&own.tm!==p.tm&&p.i&&Math.hypot(p.u-ball.u,p.v-ball.v)<.17){u=ball.u;v=ball.v+.035;s=.11}
   if(!p.i&&!p.go){const q=goalPt(1-p.tm,.5,-20);u=q[0];v=q[1]+(ball.v-.45)*.12}
   else if(p.i){u=Math.max(.08,Math.min(.92,u));v=Math.max(.05,Math.min(.95,v))}
   if(p.act&&p.i&&!p.go)p.run=false;else move(p,u,v,s,d);if(p.go&&!p.i&&p.at<=0)p.go=null;if(!p.run&&p.go&&!foul&&p.i&&!(plan&&plan.party===p))p.go=null}
  if(!ref.go||!foul)ref.go=null;ref.go?move(ref,...ref.go,d):move(ref,ball.u-.06,ball.v+(ball.v<.5?.18:-.18),.09,d)}
 function man(p){const[X,Y]=xy(p.u,p.v),k=(50+p.v*18)/145;g.fillStyle='#0007';g.beginPath();g.ellipse(X,Y,30*k,9*k,0,0,7);g.fill();if(!AT.width)return;
  const gk=!p.ref&&!p.i,run=1+(p.f|0)%5,mine=p===own&&p.i;if(mine){g.strokeStyle='#ffe28a';g.lineWidth=2;g.beginPath();g.ellipse(X,Y,36*k,12*k,0,0,7);g.stroke()}
  let[r,c]=p.act||(gk?[3,p.run?2:plan?1:0]:mine?[1,p.run?(p.f|0)%6:0]:p.run?[0,run]:[0,0]);
  if(plan&&plan.party&&p.tm===plan.party.tm&&!p.run)[r,c]=gk?[4,4]:p===plan.party?[0,7]:[0,6];
  g.save();g.translate(X,Y);g.scale(p.face*k,k);g.drawImage(gk?AT:kit(p.ref?'#161616':T[p.tm].c),c*W,r*H,W,H,-W/2,-H,W,H);g.restore();p.ball=r===1&&c<6}
 function step(now){const d=Math.min(.05,(now-last)/1000)*spd;last=now;if(t<DUR||fl||foul)tick(d);
  const[bx,by]=xy(ball.u,ball.v);zoom+=((foul&&foul.k>.6&&foul.k<5.4?2.1:1)-zoom)*Math.min(1,d*3);if(foul)zc=[bx,by-30];
  const cx=Math.max(836/zoom,Math.min(1672-836/zoom,zc[0])),cy=Math.max(289/zoom,Math.min(578-289/zoom,zc[1]));g.setTransform(zoom,0,0,zoom,836-cx*zoom,289-cy*zoom);g.drawImage(img,0,0,1672,578);
  P.concat(ref).sort((a,b)=>a.v-b.v).forEach(man);if(!(own&&own.ball&&!fl)){g.fillStyle='#0008';g.beginPath();g.arc(bx,by,4,0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#222';g.lineWidth=1.5;g.beginPath();g.arc(bx,by-5-ball.z,5,0,7);g.fill();g.stroke()}
  g.setTransform(1,0,0,1,0,0);if(flash>0){g.font='700 90px Oswald';g.textAlign='center';g.fillStyle='#f6d994';g.strokeStyle='#000';g.lineWidth=7;g.strokeText('GOL!',836,110);g.fillText('GOL!',836,110)}
  $('ms').textContent=(t>=DUR?'MS  ':Math.round(t*.6)+"'  ")+sc();if(t>=DUR){say('Maç bitti. '+sc());$('mx').textContent='SONUCA DÖN'}raf=requestAnimationFrame(step)}
 $('mx').onclick=close;$('sp').onclick=e=>{spd=spd===4?1:spd*2;e.target.textContent=spd+'x'};$('sk').onclick=()=>{t=DUR;fl=plan=foul=null;own=null;flash=0;score[0]=ev.filter(e=>e.gol&&!e.t).length;score[1]=ev.filter(e=>e.gol&&e.t).length};
 raf=requestAnimationFrame(step)}
})();
