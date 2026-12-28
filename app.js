const $=s=>document.querySelector(s),app=$('#app');
const fresh=()=>({stage:'home',plan:{},slot:'rice',msg:null,q:[],qi:0,shelves:{},sel:null,buy:{},wrong:[],ci:0,burn:0,put:{},hold:null,bite:null,src:'mart',duel:1,rv:Object.keys(RIVAL)[Math.random()*6|0],miss:0,adv:0,gm:0,gs:[],gd:null,rs:null});
let S=fresh(),C=null,raf=0;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const bat=w=>{const c=w.replace(/\(.*?\)/g,'').trim().slice(-1).charCodeAt(0)-44032;return c>=0&&c%28>0};
const jo=(w,a,b)=>w+(bat(w)?a:b);
const ro=w=>{const c=w.replace(/\(.*?\)/g,'').slice(-1).charCodeAt(0)-44032,k=c>=0?c%28:0;return k&&k!=8?'으로':'로'};
const D=id=>DISH.find(d=>d.id==id);
const opt=(p)=>p&&{d:D(p.id),m:p.m,o:D(p.id).m[p.m]};
const bought=d=>S.buy[d.shelf]&&S.buy[d.shelf].sp;
/* 한 그릇 음식(비빔밥, 면 등)에는 간이 되어 있어 국을 반 그릇만 담는다 */
const oneBowl=p=>{const x=opt(p.rice);return!!x&&!x.o.r};
const nut=(p,s)=>{const o=opt(p[s]).o;return s=='soup'&&oneBowl(p)?{g:o.g/2,n:o.n.map((v,i)=>i==0||i==4?Math.round(v/2):Math.round(v*5)/10)}:o};
function info(slot){const x=opt(S.plan[slot]);if(!x)return null;const{d,m,o}=x,q=nut(S.plan,slot);
 return{d,m,o,name:o.name||d.name,t:o.t,n:q.n,g:q.g,look:o.look||d.look,way:o.r?'밥 짓기':m,ck:COOK[d.id+m]||COOK[d.id],act:ACT[o.r||m]}}
const pic=(slot,c,n)=>{const i=info(slot);return svg('0 0 200 150',dish(i.look,n),c||'',i.name)};
/* 조건 확인 */
function check(plan){
 const xs=SLOTS.map(([s])=>opt(plan[s])).filter(Boolean),ns=SLOTS.filter(([s])=>plan[s]).map(([s])=>nut(plan,s).n),n=[0,1,2,3,4,5].map(k=>ns.reduce((a,x)=>a+x[k],0));
 const t=new Set(xs.map(x=>x.o.t).filter(Boolean)),w=new Set(xs.map(x=>x.o.r||x.m));
 const g=GOALS.map(q=>n[q.k]>=q.lo&&n[q.k]<=q.hi);
 return{n,t,w,g,full:xs.length==6,ok:xs.length==6&&g.every(Boolean)&&t.size==5&&w.size>=3}}
function advice(){ /* 지금 식단에서 가장 적게 바꾸는 정답 찾기 */
 const T=Object.keys(TASTES),W=Object.keys(ACT),L=SLOTS.map(([s])=>{const cur=S.plan[s];return shuf(DISH.filter(d=>slotOf(d,s)).flatMap(d=>Object.entries(d.m).map(([m,o])=>({id:d.id,m,n:o.n,t:o.t?1<<T.indexOf(o.t):0,w:1<<W.indexOf(o.r||m),one:s=='rice'&&!o.r,c:cur&&cur.id==d.id&&cur.m==m?0:1})))).sort((a,b)=>a.c-b.c)});
 const bits=x=>{let c=0;for(;x;x&=x-1)c++;return c};let bp=null,bc=9;const pk=[];
 (function go(i,n,t,w,c){if(c>=bc)return;if(i==6){if(t==31&&bits(w)>=3&&GOALS.every(q=>n[q.k]>=q.lo&&n[q.k]<=q.hi)){bp=pk.slice();bc=c}return}
  for(const x of L[i]){const h=i==1&&pk[0].one?.5:1,q=n.map((v,j)=>v+x.n[j]*h);if(q[0]>GOALS[0].hi||q[4]>GOALS[4].hi||q[3]>GOALS[3].hi)continue;if(i==4&&pk[3].id==x.id)continue;pk[i]=x;go(i+1,q,t|x.t,w|x.w,c+x.c)}})(0,[0,0,0,0,0,0],0,0,0);
 const best=Object.fromEntries(SLOTS.map(([s],i)=>[s,{id:bp[i].id,m:bp[i].m}]));
 if(!check(best).ok)console.warn('advice mismatch');
 const [s,l]=SLOTS.find(([s])=>!S.plan[s]||S.plan[s].id!=best[s].id||S.plan[s].m!=best[s].m),x=opt(best[s]);
 return{s,txt:`${jo(l,'을','를')} ‘${x.o.name||x.d.name+' '+x.m}’${ro(x.o.name||x.m)} 바꿔 보는 건 어때요?${bc>1?` 그다음 ${bc-1}가지를 더 고치면 조건에 맞출 수 있어요.`:' 이것만 바꾸면 조건에 모두 맞아요.'}`}}
/* 상 위 자리 */
const POS={rice:[22,70],soup:[51,70],spoon:[79,70],a:[13.5,25],b:[38,25],c:[62,25],d:[86.5,25]};
const WD=p=>p in{rice:1,soup:1,spoon:1}?30:24.4;
const SPOON=svg('0 0 200 150',ln('M70 128L78 62','#8A4318',9,'opacity=".35"')+ln('M66 124L74 62','#D9DEE2',8)+el(76,42,15,24,'#C3CACF')+el(74,40,11,19,'#E9EDF0')+ln('M112 126L116 20M128 126L130 20','#C3CACF',6),'','숟가락과 젓가락');
/* 공통 */
const STEPS=[['plan','식단 짜기'],['mart','재료 구하기'],['cook','요리하기'],['set','상 차리기']];
/* 장면 전환과 움직임. 화면은 바로 바뀌고 그 위에 움직임만 얹으므로 누르기를 막지 않음. '동작 줄이기' 설정에서는 모두 끔 */
const mo=(e,k,ms=380,o)=>e&&e.animate&&!still()?e.animate(k,{duration:ms,easing:'cubic-bezier(.2,.75,.3,1)',...o}):null,
 ORDER=['home','plan','mode','farm','go','mart','duel','cook','set','judge','end'],
 rectOf=e=>{const r=e&&e.getBoundingClientRect();return r&&r.width&&r.bottom>0&&r.top<innerHeight?r:null},
 gone=(e,k,ms,o)=>{const x=mo(e,k,ms,{fill:'forwards',...o});if(x)x.onfinish=x.oncancel=()=>e.remove();else if(e)e.remove()},
 ghostOf=(e,css)=>{const g=e.cloneNode(true);g.removeAttribute('id');g.setAttribute('aria-hidden','true');g.inert=true;g.querySelectorAll('button,[role]').forEach(b=>{[...b.attributes].forEach(t=>/^(data-|role$)/.test(t.name)&&b.removeAttribute(t.name));b.tabIndex=-1});g.style.cssText=css;return g},
 /* r0 자리에서 지금 자리로 날아옴 */
 flyFrom=(e,r0,ms=420)=>{const r=rectOf(e);if(!r||!r0)return mo(e,[{scale:.6,opacity:0},{scale:1.08,opacity:1,offset:.7},{scale:1}],320);
  const dx=r0.left+r0.width/2-r.left-r.width/2,dy=r0.top+r0.height/2-r.top-r.height/2,z=r0.width/r.width;e.style.zIndex=6;const x=mo(e,[{translate:`${dx}px ${dy}px`,scale:z},{translate:`${dx*.12}px ${dy*.12-26}px`,scale:1.1,offset:.72},{translate:'0px 0px',scale:1}],ms);if(x)x.onfinish=()=>e.style.zIndex='';else e.style.zIndex='';return x};
let SH=null,FLY=null;
function draw(top){
 const was=SH,fly=FLY,bar=top?[]:[...app.querySelectorAll('.bars .v')].map(e=>e.style.width),osc=$('#scene')||app.querySelector('.scene'),r0=app.getBoundingClientRect();FLY=null;let gh=null,sg=null;
 if(!still()&&app.firstChild&&was){if(top)gh=ghostOf(app,`position:fixed;left:0;right:0;top:${r0.top}px;min-height:0;z-index:4;pointer-events:none;background:var(--p)`);
  else if(osc&&(was.st=='farm'&&was.ei!=(S.gd||{}).ei||C&&was.ph!='done'&&C.ph=='done'||was.ph=='rinse'&&C&&C.ph=='cut'))sg=ghostOf(osc,'position:absolute;inset:0;z-index:2;pointer-events:none;height:100%')}
 cancelAnimationFrame(raf);const i=STEPS.findIndex(s=>s[0]==({go:'mart',farm:'mart',mode:'mart',duel:'cook'}[S.stage]||S.stage));
 $('#top').hidden=S.stage=='home';
 $('#steps').innerHTML=STEPS.map((s,j)=>`<li class="${j==i?'on':j<i||S.stage=='end'||S.stage=='judge'?'ok':''}" ${j==i?'aria-current="step"':''}>${s[1]}</li>`).join('');
 const act=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.f:null;
 app.innerHTML=V[S.stage]();document.querySelectorAll('.snd').forEach(e=>e.innerHTML=sndBtns());
 cookSound(S.stage=='cook'&&C&&C.ph=='heat'&&(C.fire||C.on)?{pan:'sizzle',fryer:'sizzle'}[TL()]||'boil':null);
 if(top){scrollTo(0,0);app.focus({preventScroll:true})}else if(act){const e=app.querySelector(`[data-f="${act}"]`);e&&e.focus({preventScroll:true})}
 if(S.stage=='cook'&&C&&C.ph=='heat'&&(C.fire||C.on))tick();if(S.stage=='end')eat();
 document.documentElement.style.setProperty('--ph',-(performance.now()%2200)+'ms');
 SH={st:S.stage,ph:C&&C.ph,n:C?C.in.length:0,ei:S.gd&&S.gd.ei,bi:S.gd&&S.gd.bi};if(still())return;
 const sc=app.querySelector('.scene');
 if(gh){/* 화면 전체가 바뀔 때: 앞 단계로 가면 오른쪽에서, 되돌아가면 왼쪽에서 들어옴 */
  const d=ORDER.indexOf(S.stage)<ORDER.indexOf(was.st)?-1:1;document.body.append(gh);gone(gh,[{opacity:1,translate:'0px 0px'},{opacity:0,translate:`${-28*d}px 0px`}],170,{easing:'ease-out'});
  [...app.children].forEach(e=>mo(e,e.matches('.foot')?[{opacity:0},{opacity:1}]:[{opacity:0,translate:`${44*d}px 0px`},{opacity:1,translate:'0px 0px'}],400,{delay:110,fill:'backwards'}))}
 if(sg&&sc){sc.append(sg);gone(sg,[{opacity:1},{opacity:0}],C&&C.ph=='done'?260:520,{easing:'ease-in-out'})}
 app.querySelectorAll('.bars .v').forEach((e,i)=>{const w=bar[i]||(S.stage=='end'&&top?'0%':'');if(w&&w!=e.style.width)mo(e,[{width:w},{width:e.style.width}],500)});
 if(S.stage=='farm'&&!top&&was&&was.st=='farm'&&was.ei!=S.gd.ei&&sc){const s=document.createElement('i');s.className='night';sc.append(s);gone(s,[{opacity:0},{opacity:.62,offset:.3},{opacity:.62,offset:.5},{opacity:0}],1000,{easing:'linear'})}
 if(S.stage=='cook'&&C&&was&&!top){
  if(was.ph=='tool'&&C.ph=='put'||was.ph=='wash'&&C.ph=='soak')mo($('#ves'),was.ph=='tool'?[{transform:'translate(0px,-150px)',opacity:0},{transform:'translate(0px,6px)',opacity:1,offset:.7},{transform:'translate(0px,0px)'}]:[{opacity:1},{opacity:1}],460);
  else if(C.in.length>was.n&&was.n!=null&&C.ph!='wash')mo($('#inn'),[{transform:'translate(0px,-16px)'},{transform:'translate(0px,4px)',offset:.55},{transform:'translate(0px,0px)'}],320);
  if(C.ph=='done'&&was.ph!='done'){mo($('#plate'),[{transform:'translate(0px,-90px) scale(.72)',opacity:0},{transform:'translate(0px,8px) scale(1.04)',opacity:1,offset:.68},{transform:'none'}],620)}}
 if(S.stage=='judge'&&top){app.querySelectorAll('.jb .v').forEach((e,i)=>mo(e,[{width:'0%'},{width:e.style.width}],800,{delay:250+(i>>1)*160,fill:'backwards'}));
  app.querySelectorAll('.tot b').forEach(b=>{const v=+b.textContent,t0=performance.now();b.style.minWidth='1.3em';const f=t=>{if(!b.isConnected)return;const q=Math.min(1,Math.max(0,(t-t0-250)/1100));b.textContent=Math.round(v*(1-(1-q)**3));if(q<1)requestAnimationFrame(f)};f(t0)})}
 if(fly&&fly.to)flyFrom(app.querySelector(fly.to),fly.r,fly.ms);
 if(fly&&fly.bag){const c=app.querySelector('.memo .on'),a=fly.r,b=c&&c.getBoundingClientRect();if(a&&b){const g=fly.bag;g.className='ghost';g.style.cssText=`left:${a.left+a.width/2}px;top:${a.top+a.height/2}px;width:${a.width}px;margin:${-a.height/2}px 0 0 ${-a.width/2}px`;document.body.append(g);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=Math.max(30,b.top+b.height/2)-a.top-a.height/2;gone(g,[{transform:'none',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-70}px) scale(.55)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.12)`,opacity:.5}],640,{easing:'ease-in-out'});mo(c,[{scale:1},{scale:1.22},{scale:1}],320,{delay:560})}}
 if(fly&&fly.no)mo(app.querySelector(fly.no),[{translate:'0px'},{translate:'-9px'},{translate:'8px'},{translate:'-5px'},{translate:'0px'}],360)}
const V={};
const say=(t,p,m)=>`<div class="in lead"><img class="${m?'m':''}" src="${m?MART:CHEF}" alt="${m?'장 보는 구마씨':'요리사 구마씨'}"><div><h2>${t}</h2><p>${p}</p></div></div>`;
V.home=()=>`<section class="hero"><div class="snd hs"></div><div class="in"><h1>요리왕 구마</h1><p><span>안녕하세요, 요리사 구마씨예요!</span> <span>오늘 우리 모둠의 점심을 함께 책임져요.</span> <span>식단을 짜고, 재료를 구하고, 요리해서 밥상까지 차려 봐요.</span></p>${S.back?'<button class="go" data-a="resume">이어서 하기</button> <button class="go alt" data-a="again">처음부터 다시</button>':'<button class="go" data-a="start">앞치마 두르기</button>'}</div>
<div class="pic">${homeArt()}</div></section>`;
/* 재료 구하는 방법 고르기 */
const ways=(a,cur,L)=>`<div class="ways">${L.map(([k,t,d,g])=>`<button data-a="${a}" data-v="${k}" data-f="m${k}" aria-pressed="${cur==k}">${g}<b>${t}</b><span>${d}</span></button>`).join('')}</div>`;
V.mode=()=>`${say('재료를 어떻게 구할까요?','식단에 필요한 재료를 구하러 가요. 한 가지를 골라요.')}
<div class="in mode">${ways('src',S.src,[['farm','텃밭에서 기르기','채소를 직접 심고 돌보고 거두어요. 텃밭에 없는 재료는 마트에서 사요.',`<div class="w">${gardenArt([['cabbage',4,1],['lettuce',3,1],['radish',4,1]],'','')}</div>`],['mart','마트에서 장보기','진열대를 꼼꼼히 살펴 좋은 재료를 골라요.',`<div class="w"><img src="${MART}" alt=""></div>`]])}
<p class="mid"><button class="go" data-a="toMart" data-f="go">${S.src=='farm'?'텃밭으로 가기':'마트로 가기'}</button> <button class="txt" data-a="toPlan">식단 다시 보기</button></p></div>`;
/* 재료를 다 모은 뒤: 혼자 요리하기, 요리 대결하기 */
V.duel=()=>{const R=RIVAL[S.rv],bg=c=>pa('M-900 0H1800V440H-900Z',c)+pa('M-900 340H1800V440H-900Z','#D9752B')+pa('M-900 340H1800V352H-900Z','#F6AA5C');
 return`${say('재료가 모두 모였어요!','이제 요리할 차례예요. 혼자 할까요, 다른 요리사와 겨룰까요?')}
<div class="in mode">${ways('duel',S.duel?'1':'0',[['0','혼자 요리하기','구마씨와 함께 여섯 가지 요리를 차근차근 만들어요.',`<div class="w">${svg('0 0 900 440',bg('#FFE08A')+guma(230,40,350)+el(560,392,120,10,'#1C1614','opacity=".25"')+spr('t_pot',560,396,240))}</div>`],['1','요리 대결하기',`${jo(R.n,'과','와')} 솜씨를 겨뤄요. 영양 균형, 맛의 어울림, 재료 고르기, 조리 과정을 심사해요.`,`<div class="w">${svg('0 0 900 440',bg('#FFC72C')+guma(172,64,320)+`<g transform="translate(442 58) scale(1.38)">${rival(S.rv,'smile')}</g>`)}</div>`]])}
${S.duel?`<div class="versus"><p class="say"><b>${R.n}</b> ${R.hi}</p><button class="txt" data-a="rival" data-f="rv">다른 상대 부르기</button></div>`:''}
<p class="mid"><button class="go" data-a="toCook" data-f="go">${S.duel?'대결 시작하기':'요리하러 가기'}</button></p></div>`};
/* 1. 식단 */
V.plan=()=>{const c=check(S.plan),s=S.slot,cur=S.plan[s],k=SLOTS.findIndex(x=>x[0]==s);
 const spot={rice:'rice',soup:'soup',main:'b',veg:'a',side:'d',dessert:'c'};
 return`${say('오늘 점심, 무엇을 차릴까요?','여섯 자리를 채워 초록 구간에 맞는 한 끼를 만들어요. 다섯 가지 맛이 반찬마다 하나씩 들어가고, 조리법은 세 가지 이상 써야 해요.')}
<div class="in plan"><div><div class="sang">${SLOTS.map(([a,l])=>{const p=POS[spot[a]];return S.plan[a]?`<button class="pl" data-a="slot" data-v="${a}" style="left:${p[0]}%;top:${p[1]}%;width:${WD(spot[a])}%" aria-label="${l} 바꾸기">${pic(a)}</button>`:`<button class="ring ${a==s?'cur':''}" data-a="slot" data-v="${a}" style="left:${p[0]}%;top:${p[1]}%;width:21%">${l}</button>`}).join('')}<div class="pl" style="left:79%;top:70%;width:28%">${SPOON}</div></div>
<div class="taste" aria-label="들어간 맛">${Object.entries(TASTES).map(([t,x])=>`<span class="${c.t.has(t)?'on':''}" style="--c:${x}">${t}</span>`).join('')}</div>${bars(c)}
<p class="src">음식별 수치는 식품의약품안전처 식품영양성분 데이터베이스의 전국 대표값을 한 번에 담는 무게(g)로 바꾼 것이에요. 달걀토마토볶음과 요구르트는 재료 성분을 더해 계산했어요. 집집마다 만드는 방법이 달라 실제와 차이가 날 수 있어요. 한 끼 목표는 학교급식 기준을 참고한 수업용 범위예요.</p></div>
<div><div class="tabs" role="tablist">${SLOTS.map(([a,l])=>`<button role="tab" aria-selected="${a==s}" class="${S.plan[a]?'f':''}" data-f="t${a}" data-a="slot" data-v="${a}">${l}</button>`).join('')}</div>
${s=='soup'&&oneBowl(S.plan)?`<p class="note">${jo(info('rice').name,'은','는')} 이미 간이 되어 있어서 국을 <b>반 그릇</b>만 담아요. 나트륨을 줄이는 방법이에요.</p>`:''}
${[...new Set(DISH.filter(d=>slotOf(d,s)).map(d=>d.c))].map((c,_,a)=>`${a.length>1?`<h4 class="ct">${c}</h4>`:''}${DISH.filter(d=>slotOf(d,s)&&d.c==c).map(d=>{const f=Object.values(d.m)[0],on=cur&&cur.id==d.id,one=Object.keys(d.m).length==1,hf=s=='soup'&&oneBowl(S.plan)?.5:1;const dup=(s=='veg'&&S.plan.side||s=='side'&&S.plan.veg||{}).id==d.id;return`<div class="opt${dup?' dup':''}">${svg('0 0 200 150',dish((on?d.m[cur.m]:f).look||d.look))}<div><h3>${d.name||(one?f.name:d.ing)}${dup?` <small>${s=='veg'?'둘째':'첫째'} 채소로 이미 골랐어요</small>`:''}</h3><div class="ms">${Object.entries(d.m).map(([m,o])=>`<button data-a="pick" data-id="${d.id}" data-v="${m}" data-f="${d.id+m}" aria-pressed="${!!on&&cur.m==m}" ${dup?'disabled':''}><span>${m}</span><i>${o.t||'담백한 맛'}</i><small>${o.name&&!one?o.name+' ':''}${o.g*hf}g, ${Math.round(o.n[0]*hf)}kcal, 나트륨 ${Math.round(o.n[4]*hf)}mg</small></button>`).join('')}</div></div></div>`}).join('')}`).join('')}</div></div>
<div class="foot"><div class="in"><p role="status">${S.msg||planMsg(c)}</p><div><button class="txt" data-a="advice">조언 듣기</button>${c.ok||k==5||c.full?`<button class="go" data-a="toMode" data-f="nx" ${c.ok?'':'disabled'}>${S.src=='farm'?'텃밭으로 가기':'장보러 가기'}</button>`:`<button class="go" data-a="next" data-f="nx" ${cur?'':'disabled'}>다음 자리</button>`}</div></div></div>`};
const bars=c=>`<div class="bars">${GOALS.map((g,i)=>{const v=Math.round(c.n[g.k]*(g.k&&g.k!=4?10:1))/(g.k&&g.k!=4?10:1);return`<div class="bar ${c.g[i]?'ok':''}"><span>${g.n}</span><div class="t"><div class="z" style="left:${g.lo/g.max*100}%;right:${Math.max(0,100-g.hi/g.max*100)}%"></div><div class="v" style="width:${Math.min(100,v/g.max*100)}%"></div></div><span><b>${v}</b>${g.u} <small>${g.lo?g.hi==99?g.lo+' 이상':g.lo+'~'+g.hi:g.hi+' 이하'}</small></span></div>`}).join('')}</div>`;
function planMsg(c){const rc=S.plan.rice,big=rc&&rc.m=='큰 공기'?info('rice'):null;
 if(big&&(S.slot=='rice'||c.full&&!c.ok&&(c.n[1]>GOALS[1].hi||c.n[0]>GOALS[0].hi)))return`밥 큰 공기(${big.g}g)에는 탄수화물이 ${Math.round(big.n[1])}g 들어 있어요. 한 끼 최대 목표 ${GOALS[1].hi}g의 ${Math.round(big.n[1]/GOALS[1].hi*100)}%예요. ${c.full?`그래서 ${[c.n[0]>GOALS[0].hi&&'열량',c.n[1]>GOALS[1].hi&&'탄수화물'].filter(Boolean).join('과 ')}이 넘쳤어요. 밥을 줄이거나 튀김, 고구마처럼 열량이 높은 음식을 바꿔요.`:'많이 먹는 날에는 반찬과 후식을 가볍게 골라야 해요.'}`;
 if(!c.full)return`아직 ${SLOTS.filter(([s])=>!S.plan[s]).map(x=>x[1]).join(', ')} 자리가 비어 있어요.`;
 if(c.ok)return'<b>훌륭한 식단이에요!</b> 이제 재료를 사러 가요.';
 const m=[];GOALS.forEach((g,i)=>{if(!c.g[i])m.push(jo(g.n,'이','가')+(c.n[g.k]<g.lo?' 모자라요':' 많아요'))});
 const no=Object.keys(TASTES).filter(t=>!c.t.has(t));if(no.length)m.push(no.join(', ')+'이 빠졌어요');if(c.w.size<3)m.push('조리법이 세 가지보다 적어요');return m.join('. ')+'.'}
/* 2. 장보기 */
const dist=c=>{const[a,b]=CITY['충남 홍성군'],[x,y]=CITY[c],q=Math.PI/180;return Math.max(5,Math.round(Math.hypot((x-a)*111,(y-b)*111*Math.cos(a*q))))};
const T_=k=>FRESH[k]||PACK[k];
const farWhy=(T,from,km)=>`${T.serv?`원재료명을 보면 주재료인 ${jo(T.m,'이','가')} ${from}에서 왔어요`:'신선하지만 '+from+'에서 왔어요'}(약 ${km.toLocaleString()}km). ${T.farWhy||(CITY[from]?'우리 학교와 더 가까운 고장에서도 나는 식품이에요.':'우리나라에서도 나는 식품이에요.')} 멀리서 올수록 운반할 때 온실가스가 많이 나와요.`;
function makeShelf(k){const T=T_(k);let a=[],i=0;const at=shuf(T.at),ad=()=>({mk:Math.random()<.5?'맛보장':'프리미엄',tag:'인증 마크',why:FRESH[k]?'붙어 있는 표시는 가게에서 만든 광고 스티커예요. 나라에서 정한 식품 인증 마크가 있는지 확인해요.':'붙어 있는 표시는 광고 스티커예요. HACCP(안전관리인증) 같은 식품 인증 마크를 찾아요.'});
 if(S.gs.includes(k)){const f=FRESH[k],b=()=>({gd:1,sp:f.sp[0],from:'우리 학교 텃밭',km:0,date:TODAY,d:''});
  a=[{...b(),ok:1},...f.bad.slice(0,2).map(([d,why])=>({...b(),d,why,tag:'신선도'})),{...b(),d:'small',tag:'거두는 때',why:'아직 덜 자랐어요. 작은 것은 조금 더 키운 뒤에 거두어요.'},{...b(),d:'bug',tag:'벌레 먹은 자리',why:'벌레가 파먹은 구멍이 많아요. 조금 먹은 것은 도려내고 먹을 수 있지만, 상처가 많으면 빨리 상해요.'}]}
 else if(FRESH[k]){const f=T,crew=shuf(CREW[f.cat]||FARM),base=()=>{const c=at[i%at.length],w=crew[i%crew.length];i++;return{sp:f.sp[0],from:c+' '+w,km:dist(c),date:f.good,mk:f.cert,d:''}};
  a.push({...base(),ok:1});
  f.bad.forEach(([d,why,date])=>a.push({...base(),d,why,date:date||f.good,tag:'신선도'}));
  const km=f.far[1]||dist(f.far[0]);a.push({...base(),from:f.far[0]+(f.far[1]?'':' '+crew[4%crew.length]),km,date:f.farDate||f.good,tag:'가까운 식품',why:farWhy(f,f.far[0],km)});
  if(f.off){const[o,mo]=f.off[Math.random()*f.off.length|0],b=base();a.push({...b,sp:o,from:b.from+' (난방 온실)',tag:'제철 식품',why:`${jo(o,'은','는')} ${mo}이 제철이에요. 지금은 ${TODAY}! 제철이 아니면 온실을 데우느라 에너지를 많이 써요.`})}
  else a.push({...base(),...ad()});
 }else{const p=T,crew=shuf(CREW.가공),b=()=>{const c=at[i%at.length],w=crew[i%crew.length];i++;return{pk:1,n:p.n,ing:p.ing.replace('@',c),from:c+' '+w,org:c,km:dist(c),date:'11월 2일',mk:p.cert,d:''}},[mk,og,fk]=p.far,km=fk||dist(og);
  a=[{...b(),ok:1},{...b(),n:p.hiN,tag:'영양 성분',why:`1회 제공량(${p.serv})에 든 ${jo(p.hi,'이','가')} 다른 제품보다 훨씬 많아요. 영양정보를 견주어 ${jo(p.hi,'이','가')} 적은 것을 골라요.`},{...b(),date:'10월 9일',tag:'소비기한',why:`소비기한이 10월 9일까지예요. 오늘은 ${TODAY}이니 이미 지났어요.`},{...b(),ing:p.farIng,from:mk+(mk==og&&fk?'':' '+crew[5]),org:og,km,tag:'가까운 식품',why:farWhy(p,og,km)},{...b(),...ad()}]}
 return shuf(a).map((x,i)=>({...x,v:i}))}
function toMart(){let need=[...new Set(SLOTS.map(([s])=>D(S.plan[s].id).shelf))];const cat=k=>FRESH[k]?FRESH[k].cat:'가공',extra=[];S.gs=[];
 if(S.src=='farm'){S.gs=need.filter(k=>GROW[k]).slice(0,4);if(!S.gs.length){S.gs=['lettuce'];S.gift=1}need=[...S.gs,...need.filter(k=>!S.gs.includes(k))];
  S.gd={beds:S.gs.map(k=>({k,st:0,ok:0})),bi:0,evs:['dry',...shuf(['weed','bug','shade','food']).slice(0,3)],ei:-1,did:'',msg:'',err:0};S.gd.evs=shuf(S.gd.evs)}
 else [['과일','pear'],['채소','cabbage'],['달걀','egg'],['육류','pork'],['생선','mackerel'],['가공','tofu']].forEach(([c,k])=>{if(!need.some(n=>cat(n)==c))extra.push(k)});
 S.q=[...need,...extra];S.need=need.length;S.qi=0;S.sel=null;S.buy={};S.wrong=[];S.shelves={};S.q.forEach(k=>S.shelves[k]=makeShelf(k));S.msg=null}
/* 2-1. 텃밭 */
const WHEN=['9월 초','9월 중순','9월 말','10월 초'];
V.farm=()=>{const g=S.gd,ev=g.ei>=0&&g.ei<g.evs.length?g.evs[g.ei]:'',care=g.ei>=0,b=g.beds[g.bi],end=care&&g.did&&g.ei==g.evs.length-1;
 const msg=g.msg||(care?`<b>${WHEN[g.ei]}</b> ${CARE[ev][0]} 무엇을 할까요?`:`<b>${GROW[b.k].n} 심기</b> ${jo(GROW[b.k].n,'은','는')} 무엇으로 심으면 좋을까요? 배추와 상추는 잎을, 무와 고구마는 땅속 부분을 먹어요.`);
 const btn=(k,a)=>`<button data-a="${a}" data-v="${k}" data-f="${a+k}">${ftool(k)}${k=='줄기'?'줄기(순)':k}</button>`;
 return`<div class="in lead"><div><h2>${care?'텃밭 돌보기':'텃밭에 심기'}</h2><p>${care?'밭의 모습을 잘 살피고 알맞은 도구를 골라요.':'작물마다 심는 방법이 달라요.'} ${S.gift?'오늘 식단에는 텃밭 채소가 없어서, 내일 먹을 상추를 길러요.':''}</p></div></div>
<div class="scene">${gardenArt(g.beds.map(x=>[x.k,x.st,x.ok]),g.did?'':ev,g.did)}</div><div class="counter"><div class="in"><p class="rs" aria-label="텃밭 과정">${['심기','돌보기','거두기'].map((x,j)=>`<span class="${j==(care?1:0)?'on':j<(care?1:0)?'ok':''}">${x}</span>`).join('')}</p><div class="talk"><img src="${CHEF}" alt=""><p class="say ${g.err?'bad':g.did||g.ok?'good':''}" role="status">${msg}</p></div>
${g.did?`<div class="fire"><button class="go act" data-a="${end?'harvest':'later'}" data-f="gn">${end?'거두러 가기':'며칠 뒤'}</button></div>`:g.ok?`<div class="fire"><button class="go act" data-a="bed" data-f="gn">${g.bi+1<g.beds.length?`다음: ${GROW[g.beds[g.bi+1].k].n} 심기`:'텃밭 돌보기'}</button></div>`:`<div class="ings tools">${care?Object.values(CARE).map(x=>btn(x[1],'care')).join(''):PLANT.map(k=>btn(k,'sow')).join('')}</div>`}</div></div>`};
const sprite=(k,x)=>svg('0 0 120 100',x.pk?packArt(k,PACK[k],x.v):x.gd?crop(x.sp,x.d):veg(x.sp,x.d,k=='egg'?x.date:''));
V.go=()=>`<div class="in trip"><img src="${MART}" alt="밀짚모자를 쓴 구마씨가 마트에서 장바구니 수레를 밀고 있는 그림"><div><h2>${S.gs.length?'나머지 재료는 마트에서 사요':'구마씨와 장 보러 왔어요'}</h2><p>${S.gs.length?'텃밭에서 나지 않는 재료를 사러 왔어요. ':''}진열대마다 다섯 개가 놓여 있어요. 이 가운데 구마씨의 약속을 모두 지키는 것을 하나씩 골라요.</p><ul><li><b>신선한가요?</b> 겉모습과 날짜를 살펴요.</li><li><b>가까운 곳에서 왔나요?</b> 우리 학교는 ${HOME}에 있어요. 다섯 개의 생산지와 거리를 견주어요.</li><li><b>제철인가요?</b> 오늘은 ${TODAY}이에요.</li><li><b>인증 마크가 있나요?</b> 광고 스티커에 속지 않아요.</li><li><b>가공식품이라면?</b> 영양정보와 원재료명을 읽어요.</li></ul><p>살 것: <b>${S.q.slice(S.qi,S.need).map(q=>T_(q).t).join(', ')}</b>${S.q.length>S.need?`<br>내일 요리할 모둠을 위해 함께 살 것: <b>${S.q.slice(S.need).map(q=>(FRESH[q]||PACK[q]).t).join(', ')}</b>`:''}</p><button class="go" data-a="enter">진열대로 가기</button></div></div>`;
V.mart=()=>{const k=S.q[S.qi],T=T_(k),gd=S.gs.includes(k),it=S.shelves[k],x=S.sel!=null?it[S.sel]:null,got=S.buy[k];
 let p='';if(!x)p=`<div class="in" style="padding-block:28px 60px"><p style="font-size:18px">${gd?'밭에서 하나를 골라 자세히 살펴보세요. 다섯 개 가운데 지금 거두어 먹기 좋은 것은 하나뿐이에요.':'진열대에서 하나를 집어 자세히 살펴보세요. 다섯 개 가운데 조건에 모두 맞는 것은 하나뿐이에요.'}</p>${tip(k,T,gd)}</div>`;
 else p=`<div class="in look"><div class="big">${sprite(k,x)}</div><div><h3>${x.pk?T.t:x.sp}</h3>
<dl><dt>${gd?'기른 곳':x.pk?'만든 곳':'생산지'}</dt><dd>${x.from}</dd><dt>${x.pk?'주재료':'이동 거리'}</dt><dd>${gd?'텃밭에서 주방까지 걸어서 1분':x.pk?`${T.m}, ${x.org}에서 약 ${x.km.toLocaleString()}km`:`약 ${x.km.toLocaleString()}km`}</dd><dt>${gd?'거둔 날':x.pk?'소비기한':T.date}</dt><dd>${x.date}${x.pk?'까지':''}</dd></dl>
${x.pk?label(T,x):''}${gd?'<p class="src">우리가 직접 길러서 어떻게 키웠는지 잘 알아요. 겉모습만 꼼꼼히 살펴요.</p>':`<div class="marks">${mark(x.mk)}<p>${got?'':'이 표시는 식품 인증 마크일까요?'}</p></div>`}
${got?`<p class="say good" role="status"><b>잘 골랐어요!</b> ${gd?'알맞게 자랐고, 상처 없이 싱싱해요. 정성껏 돌본 덕분이에요.':`${x.pk?'소비기한이 넉넉하고':'신선하고'}, ${T.near||'가까운 고장에서 왔고'}, ${T.off?'제철이고, ':''}${x.mk} 인증 마크도 있어요.`}</p>`:''}${got?'':tip(k,T,gd)}</div></div>`;
 return`${say(T.t+(gd?' 거두기':' 고르기'),gd?`오늘은 ${TODAY}, 거두는 날이에요. 크기와 색, 벌레 먹은 자리와 상처를 살펴 좋은 것을 골라요.`:`오늘은 ${TODAY}, 우리 학교는 ${HOME}에 있어요. ${T.serv?'영양정보와 원재료명, 소비기한, 인증 마크':'겉모습, 생산지, '+(T.off?'제철, ':'')+'인증 마크'}를 꼼꼼히 보고 골라요.`,!gd)}
<div class="in memo" aria-label="장보기 목록">${S.q.map((q,i)=>`<span class="${i==S.qi?'on':S.buy[q]?'ok':''}">${(FRESH[q]||PACK[q]).t}${S.gs.includes(q)?'(텃밭)':i>=S.need?'(내일 재료)':''}</span>`).join('')}</div>
<div class="mart ${gd?'soil':''}"><div class="in shelf">${it.map((y,i)=>`<button data-a="sel" data-v="${i}" data-f="s${i}" class="${y.no?'no':''}" aria-pressed="${S.sel===i}" ${got?'disabled':''} aria-label="${i+1}번 ${y.pk?T.t:y.sp}">${sprite(k,y)}<em>${y.pk?T.t+' '+'가나다라마'[i]:y.sp}</em></button>`).join('')}</div></div>${p}
<div class="foot ${x&&x.no?'no':''}"><div class="in"><p role="status">${got?`<b>${jo(T.t,'을','를')} 담았어요!</b> ${S.qi+1<S.q.length?`이제 ${S.q.length-S.qi-1}가지 남았어요.`:'재료를 모두 구했어요.'}`:!x?gd?'밭에서 하나를 눌러 보세요.':'진열대에서 하나를 눌러 보세요.':x.no?`<b>${jo(x.tag,'을','를')} 다시 봐요.</b> ${x.why}`:'꼼꼼히 살펴봤나요? 이것으로 정했다면 담아요.'}</p>${got?`<button class="go" data-a="nextShelf" data-f="b">${S.qi+1<S.q.length?gd&&!S.gs.includes(S.q[S.qi+1])?'마트로 가기':'다음: '+T_(S.q[S.qi+1]).t+(gd?' 거두기':' 고르기'):'주방으로 가기'}</button>`:`<button class="go" data-a="${x&&x.no?'other':'buy'}" data-f="b" ${x?'':'disabled'}>${x&&x.no?'다른 것 고르기':gd?'이것으로 거두기':'장바구니에 담기'}</button>`}</div></div>`};
const tip=(k,T,gd)=>gd?`<details><summary>고르는 방법 보기</summary><p>${T.tip}</p></details>`:`<details><summary>고르는 방법 보기</summary><p>${T.tip||'1회 제공량을 확인하고 나트륨과 당류를 견주어 봐요. 원재료명은 많이 들어간 순서로 적혀 있어요. 소비기한이 남았는지, HACCP 마크가 있는지도 확인해요.'}</p><p>식품 인증 마크: 유기농, 무농약, GAP(우수관리), 무항생제, 동물복지, HACCP(안전관리). 그림은 알아보기 쉽게 단순하게 그렸어요.</p></details>`;
const label=(T,x)=>{const n=x.n,r=[['나트륨',n[1],'mg',2000],['탄수화물',n[2],'g',324],['당류',n[3],'g',100],['지방',n[4],'g',54],['단백질',n[5],'g',55]];return`<div class="nut"><h4><span>영양정보 1회 제공량 ${T.serv}</span><span>${n[0]}kcal</span></h4><table>${r.map(q=>`<tr><td>${q[0]}</td><td><b>${q[1]}${q[2]}</b></td><td>${Math.round(q[1]/q[3]*100)}%</td></tr>`).join('')}</table><p>%는 1일 영양성분 기준치에 대한 비율</p><p><b>원재료명</b> ${x.ing}</p><p><b>알레르기 유발 물질</b> ${T.al}</p></div>`};
/* 3. 요리 */
const E=[450,292,128,38];
function newCook(){const i=info(SLOTS[S.ci][0]);
 C={ph:'tool',g:i.ck[1],gi:0,in:[],d:0,fire:0,st:0,arm:0,lid:0,wet:0,err:0,msg:`<b>${i.way}</b> ${i.act[3]} 어떤 도구를 쓸까요?`};C.all=shuf([...C.g.flat(),...i.ck[2]]);
 if(i.ck[0]=='cooker'){C.ph='wash';C.in=[i.d.ing,'물'];C.msg=`<b>밥 짓기</b> ${i.act[3]} 먼저 ${jo(i.d.ing,'을','를')} 씻어요. 첫 물은 얼른 헹궈 버려요.`}
 if(i.m=='씻어 썰기'){C.ph='rinse';C.msg=`<b>과일 손질하기</b> 흐르는 물에 ${jo(bought(i.d),'을','를')} 돌려 가며 겉을 문질러 씻어요.`}}
/* 재료 그림: 양념은 s_, 썬 재료는 빈 그릇(t_white)에 조각 p_ 을 담음. [날것, 익은 것, 넣는 개수, 크기] */
const SI={식용유:'oil',물:'water','멸치·다시마 육수':'broth',간장:'soy','간장 양념':'soymix','매콤 양념':'spicy',식초:'vinegar',들기름:'perilla',참기름:'sesameoil',올리브유:'olive',된장:'doenjang',미소된장:'miso',고추장:'gochujang',고춧가루:'gochugaru',소금:'salt',설탕:'sugar',참깨:'sesame',조청:'syrup','식초·설탕·소금':'pickle',케첩:'ketchup',짜장소스:'jajang',두반장:'doubanjiang',토마토소스:'tomato',딸기잼:'jam',콜라:'cola',우유:'milk',달걀물:'egg',요구르트:'yogurt',흰쌀:'rice',현미:'brown','불린 흰쌀':'rice','불린 현미':'brown'};
const PI={버터:['butter',,2,44],초콜릿:['choco'],대파:['scal',,6,40],양파:['onion'],당근:['carrot'],감자:['potato'],토마토:['tomato'],'사과 조각':['acube',,6,42],쇠고기:['beefR','beefC'],'다진 돼지고기':['mince',,5,54],배추:['cabbage',,7,68],무:['mu'],배추김치:['kimchi'],표고버섯:['shiitake'],양송이버섯:['button'],고등어:['mackR','mackC',4,92],돼지고기:['porkR','porkC',7,64],닭고기:['chickR','chickC',6,64],'고기 반죽':['pattyR','pattyC',1,128],달걀프라이:['yolk',,1,104],두부:['tofu','tofuC'],도라지:['dora',,12,50],연근:['lotus',,7,62],치커리:['chicory',,9,64],상추:['lettuce',,8,70],시금치:['spinach',,9,62],'데친 시금치':['spinach',,8,58],김:['gim',,4,84],어묵:['fishcake',,7,60],떡국떡:['tteok',,8,52],'삶은 면':['noodle',,4,96],'불린 당면':['dangmyeon',,4,92],유부:['yubu',,5,74],고구마:['gcoin',,6,66],배:['pear'],사과:['apple'],'튀김옷 입힌 고등어':['battR','crisp',6,70],'튀김옷 입힌 돼지고기':['battR','crisp',7,60],'빵가루 입힌 돼지고기':['cutR','cutC',1,140],'부침옷 입힌 표고버섯':['jeon',,6,70],'물기 닦은 고구마':['gogu','mattang',7,56]};
function itemArt(n){const t=ITEM[n],s=SI[n];let g=sh(34);
 if(n=='밥')g+=spr('d_whiteN',60,96,106);else if(s){g+=spr('s_'+s,60,96,t.k=='bottle'?80:100,t.k=='bottle'?94:82);if(t.k=='bottle'){const w=n.length;g+=`<text x="${s=='syrup'?57:60}" y="${{oil:69,syrup:73,ketchup:72}[s]||70}" text-anchor="middle" font-size="${w>3?7:w>2?9:12}" font-weight="700" fill="#3A1D0A">${w>3?n.split(' ').length>1?n.split(' ').map((x,i)=>`<tspan x="60" dy="${i?9:-4}">${x}</tspan>`).join(''):n:n}</text>`}}
 else g+=spr('t_white',60,96,106)+(PI[n]?heap([['p_'+PI[n][0],{1:1}[PI[n][2]]||(PI[n][3]>80?2:4),{1:62}[PI[n][2]]||(PI[n][3]>80?48:38)]],60,30,PI[n][2]==1?0:28,8,5):heap([['grain',60,1.1,t.c]],60,32,38,9,9));
 return svg('0 0 120 100',g)}
function inside(){ /* 도구 안의 내용물 */
 let liq=null;const ps=[],q=C.d/72,kc=TL()=='cooker'?1:TL()=='bowl'?.95:TL()=='pan'?.95:TL()=='steamer'?.92:.8;C.in.forEach(n=>{const t=ITEM[n],p=PI[n];if(t.liq&&!(TL()=='steamer'&&n=='물')&&!(TL()=='bowl'&&t.k!='cup'))liq=liq&&n=='식용유'?liq:t.liq;
  const burn=q>1.17,wet=TL()=='pot'||TL()=='steamer',f=Math.max(0,Math.min(1,(q-.25)/.6));
  if(p&&wet&&p[1])ps.push(['p_'+p[0],p[2]||8,(p[3]||52)*kc,burn?'filter="url(#f-burn)"':n!='두부'&&q>.45?'filter="url(#f-boil)"':'']);
  else if(p)ps.push(['p_'+p[0],p[2]||8,(p[3]||52)*kc,burn?'filter="url(#f-burn)"':!p[1]&&q>.6?'filter="url(#f-cook)"':'',p[1]&&'p_'+p[1],f]);
  else if(t.s){const c=q<=1?mix(t.c,t.cc||t.c,Math.max(0,q)):mix(t.cc||t.c,'#2B1409',burn?.7:0);ps.push([t.s=='grain'?'grain':'dot',t.s=='grain'?90:18,t.s=='grain'?(n.startsWith('불린')?1.6:1.3):1.5,c])}});
 if(C.ph=='wash'&&C.st<3)liq=mix('#F1EFE2','#CFEAF2',C.st/3);const[x,y,rx,ry]=box(),oil=liq==ITEM.식용유.liq,fo=oil&&TL()=='fryer';
 return(liq&&!fo?el(x,y,rx,ry,q>1.17?dk(liq,.4):liq,oil?'opacity=".4"':'stroke="#3A1512" stroke-width="2" stroke-opacity=".35"')+el(x-rx*.3,y-ry*.35,rx*.35,ry*.16,lt(liq,.6),'opacity=".6"'):'')+heap(ps,x,y-3,rx*(TL()=='cooker'?.95:.74),ry*(TL()=='cooker'?.9:.62),TL()=='cooker'?3:C.st&&TL()=='pan'?4:8)}
const TL=()=>C.ph=='wash'||C.ph=='soak'?'bowl':info(SLOTS[S.ci][0]).ck[0];
/* 도구 그림: [가운데 x, 바닥 y, 너비, 안쪽 타원의 x·y·rx·ry(그림 크기에 대한 비율)] */
const VS={pan:[506,380,390,.364,.52,.29,.2],pot:[456,382,286,.5,.36,.375,.17],fryer:[460,382,316,.488,.4,.35,.18],steamer:[450,382,330,.494,.27,.34,.14],bowl:[456,396,290,.493,.35,.375,.17],cooker:[462,390,236,.455,.46,.33,.075]};
const box=()=>{const t=TL(),[x,y,w,a,b,c,d]=VS[t],[iw,ih]=IM['t_'+t],h=w*ih/iw;return[x-w/2+a*w,y-h+b*h,c*w,d*h]};
function vessel(){const t=TL(),[x,y,w]=VS[t],shut=C.lid&&(t=='steamer'||t=='cooker');
 if(shut)return(t=='steamer'?spr('t_steamerL',x,y,w):spr('t_cookerL',450,y,w))+(t=='cooker'?LCD(452,364):'')+'<g id="inn" hidden style="display:none"></g>';
 return spr('t_'+t,x,y,w)+(t=='steamer'&&C.in.includes('물')?el(450,344,0,0,'#BFE3EE'):'')+`<g id="inn">${inside()}</g>`+(t=='cooker'?LCD(456,370):'')
  +(C.lid&&t!='steamer'?(([bx,by,rx])=>ink(pa(`M${bx-rx-10} ${by-6}Q${bx-rx+4} ${by-70} ${bx} ${by-74}Q${bx+rx-4} ${by-70} ${bx+rx+10} ${by-6}Q${bx} ${by+44} ${bx-rx-10} ${by-6}Z`,'#E4F1F5','fill-opacity=".62"')+pa(`M${bx-16} ${by-90}h32v18h-32Z`,'#3A2A22')))(box()):'')}
const LCD=(x,y)=>ink(pa(`M${x-30} ${y-26}h72v30h-72Z`,'#D7EBC4'),3)+`<text id="lcd" x="${x+6}" y="${y-4}" text-anchor="middle" font-size="18" font-weight="700" fill="#1F3A1A">${lcd()}</text>`;
const lcd=()=>C.on?C.d<70?'취사':'뜸':C.water?'준비':'대기';
/* 벽시계: 불리는 동안 바늘이 돌아가요 */
const clock=()=>{const m=C.soak=='30분'?180:C.soak=='4시간'?1440:C.soak=='10분'?60:0;return el(570,82,38,38,'#7E3A10')+el(570,82,32,32,'#FFFFFF')+[0,90,180,270].map(a=>`<g transform="rotate(${a} 570 82)">${ln('M570 54v6','#3A1D0A',3)}</g>`).join('')+`<g transform="rotate(-60 570 82)"><g class="${C.soak?'spin':''}" style="--a:${m/12}deg">${ln('M570 82V65','#3A1D0A',5)}</g></g><g class="${C.soak?'spin':''}" style="--a:${m}deg">${ln('M570 82V57','#D93A26',3)}</g>`+el(570,82,3,3,'#3A1D0A')};
function flames(){if(!C.fire)return'';const h=[0,16,28,42][C.fire];return`<g class="fl">${[-90,-60,-30,0,30,60,90].map(a=>pa(`M${450+a-13} 392Q${450+a-16} ${388-h*.5} ${450+a} ${388-h}Q${450+a+16} ${388-h*.5} ${450+a+13} 392Z`,'#F0641E')+pa(`M${450+a-7} 392Q${450+a-8} ${390-h*.3} ${450+a} ${390-h*.6}Q${450+a+8} ${390-h*.3} ${450+a+7} 392Z`,'#FFD23F')).join('')}</g>`}
/* 구마씨의 자리와 자세. 자리가 바뀌면 걸어가고(통통), 도구 앞에서는 젓기·무치기 자세, 과일 손질은 정면 자세. → [도구 뒤, 도구 앞, 움직이는지] */
const STIRS={pan:1,pot:1,fryer:1,bowl:1};let GX=null;
function cookGuma(t,near){const face=C.ph=='rinse'||C.ph=='cut'?C.ph:'',work=near&&!C.lid,x=face?330:!t?90:near?172:104,still=calm(),d=GX==null||GX==x||still?0:GX-x;GX=x;
 const on=C.arm&&!still?[face=='cut'?.75:1,STEP]:0,W=face?front(face,on):work?worker('guma',t=='bowl'?'m':'s',t=='bowl'?146:180,4,330,0,box(),on):[near?chef(x,4,330,1):chef(x,72,280,!!t),''],
  go=g=>d&&g?`<g><animateTransform attributeName="transform" type="translate" values="${[0,1,2,3,4,5,6].map(i=>`${(d*(1-i/6)).toFixed(1)} ${i%2?-12:0}`).join(';')}" dur=".75s"/>${g}</g>`:g;
 return[go(W[0]),go(W[1]),on]}
function kitchen(){const t=C.ph=='tool'?null:TL(),me=cookGuma(t,!!STIRS[t]),bowl=t=='bowl',rc=t=='cooker';
 const vs=S.duel?rivalCook(S.rv,S.ci):null,out=g=>svg(vs?'-25 -120 1160 560':'0 0 900 440',g+(vs?vs.front:'')).replace('<svg','<svg preserveAspectRatio="xMidYMax slice"');
 let g=pa('M-900 -200H1800V340H-900Z','#FFE08A')+[...Array(6)].map((_,r)=>r-2).map(r=>ln(`M-900 ${r*76+30}H1800`,'#F7CB5B',3)+[...Array(27)].map((_,c)=>ln(`M${c*100-900+(r&1)*50} ${r*76+30}v76`,'#F7CB5B',3)).join('')).join('');
 g+='<g transform="translate(-46)">'+ink(pa('M60 26H250V130H60Z','#FFFFFF')+pa('M68 34H242V122H68Z','#BFE3EE'))+pa('M68 98Q110 78 150 98T242 90V122H68Z','#7DB860')+ln('M155 30V126','#FFFFFF',7)+'</g>'+me[0];
 if(C.ph=='wash'||C.ph=='soak')g+=clock();
 g+=`<g transform="translate(34 ${vs?-118:-30})">`+ln('M650 50H862','#7E3A10',8)+[[690,'l'],[746,'s'],[806,'w']].map(([x,k])=>ln(`M${x} 50V120`,'#8E989E',6)+(k=='l'?pa(`M${x-20} 116H${x+20}Q${x+18} 144 ${x} 146Q${x-18} 144 ${x-20} 116Z`,'#C9D0D4'):k=='s'?pa(`M${x-15} 114H${x+15}V152H${x-15}Z`,'#D9752B'):el(x,136,15,25,'none','stroke="#8E989E" stroke-width="4"')+ln(`M${x} 112V160`,'#8E989E',3))).join('')+'</g>';
 if(vs)g+=vs.back;
 g+=pa('M-900 326H1800V440H-900Z','#D9752B')+pa('M-900 326H1800V338H-900Z','#F6AA5C');
 if(C.ph=='rinse'||C.ph=='cut'){const sp=bought(info(SLOTS[S.ci][0]).d);g+=C.ph=='rinse'?rinseArt(sp,me):cutArt(sp,C.st,me);return out(g)}
 if(rc);else if(bowl)g+=narrow(ink(pa('M210 356H690L720 398H180Z','#EBC588')+pa('M180 398H720V412H180Z','#B9823F')));
 else g+=narrow(ink(pa('M250 366H650L690 420H210Z','#5B514D')+pa('M210 420H690V440H210Z','#3A3230'))+el(450,392,128,17,'#2C2624')+[-1,1].map(s=>el(450+s*190,404,14,6,'#D93A26')).join(''));
 if(t){if(!bowl&&!rc)g+=flames()+ln('M318 374H582M345 374V392M555 374V392','#1C1614',9);
  g+=el(450,rc?391:bowl?380:372,rc?140:bowl?120:100,rc?9:7,'#1C1614','opacity=".3"')+`<g id="ves">${vessel()}</g>`;
  if((C.fire||C.on)&&C.d>25&&t!='bowl')g+=`<g>${(rc?[500]:[410,460,510]).map(x=>`<g class="st">${ln(`M${x} ${rc?180:box()[1]-60}q-14 -18 0 -34t0 -34`,'#FFFFFF',11,'opacity=".75"')}</g>`).join('')}</g>`;
  g+=me[1]}
 return out(g)}
V.cook=()=>{if(!C)newCook();const[s,l]=SLOTS[S.ci],i=info(s);let b='',steps='';
 if(i.ck[0]=='cooker'&&C.ph!='done'){const k=C.ph=='wash'?0:C.ph=='soak'?1:C.on?C.d<70?3:4:C.lid?3:2;steps=`<p class="rs" aria-label="밥 짓기 과정">${RICE.map((x,j)=>`<span class="${j==k?'on':j<k?'ok':''}" ${j==k?'aria-current="step"':''}>${x}</span>`).join('')}</p>`}
 if(i.m=='씻어 썰기'){const k=C.ph=='rinse'?0:C.ph=='cut'?1:3;steps=`<p class="rs" aria-label="과일 손질 과정">${FRUIT.map((x,j)=>`<span class="${j==k?'on':j<k?'ok':''}" ${j==k?'aria-current="step"':''}>${x}</span>`).join('')}</p>`}
 const ck=C.ph=='heat'&&TL()=='cooker';
 if(C.ph=='rinse'||C.ph=='cut')b=`<div class="fire"><button class="go act" data-a="${C.ph}" data-f="act" ${C.st>=3?'disabled':''}>${C.ph=='rinse'?'문질러 씻기':'썰기'} ${C.st}/3</button></div>`;
 else if(C.ph=='wash')b=`<div class="fire"><button class="go act" data-a="wash" data-f="act">쌀 씻기 ${C.st}/3</button></div>`;
 else if(C.ph=='soak')b=`<div class="fire">${['10분','30분','4시간'].map(x=>`<button class="lv" data-a="soak" data-v="${x}" data-f="${x}" aria-pressed="${C.soak==x}" ${C.soak?'disabled':''}>${x} 불리기</button>`).join('')}</div>`;
 else if(ck&&!C.water)b=`<div class="fire">${[2,4,6].map(x=>`<button class="lv" data-a="water" data-v="${x}" data-f="w${x}">물 눈금 ${x}</button>`).join('')}</div>`;
 else if(ck)b=`<div class="fire"><button class="lv" data-a="lid" data-f="lid" aria-pressed="${!!C.lid}" ${C.on?'disabled':''}>${C.lid?'뚜껑 열기':'뚜껑 닫기'}</button><button class="go act" data-a="on" data-f="on" ${C.on?'disabled':''}>${C.on?C.d<70?'취사 중':'뜸 들이는 중':'취사 누르기'}</button></div>`;
 else if(C.ph=='tool')b=`<div class="ings tools">${Object.entries(TOOLS).map(([t,n])=>`<button data-a="tool" data-v="${t}" data-f="${t}">${toolArt(t)}${n}</button>`).join('')}</div>`;
 else if(C.ph=='put')b=`<div class="ings">${C.all.map(n=>`<button class="${C.in.includes(n)?'used':''}" ${C.in.includes(n)?'disabled':''} data-drag="${n}" data-f="${n}">${itemArt(n)}${n}</button>`).join('')}</div>`;
 else if(C.ph=='heat'){const cold=!i.act[2];b=`${cold?'':`<div class="gauge"><div class="t"><div class="n" id="ndl" style="left:${C.d}%"></div></div><div class="gl"><span>덜 익음</span><span>알맞게 익음</span><span>탐</span></div></div>`}<div class="fire">${cold?'':['약불','중불','센불'].map((f,j)=>`<button class="lv" data-a="fire" data-v="${j+1}" data-f="v${j}" aria-pressed="${C.fire==j+1}">${f}</button>`).join('')}<button class="go act" data-a="act" data-f="act" ${(!cold&&!C.fire&&i.act[1]>1)||(i.act[1]==1&&C.lid)?'disabled':''}>${i.act[0]}${i.act[1]>1?` ${Math.min(C.st,i.act[1])}/${i.act[1]}`:''}</button>${cold?'':`<button class="go" data-a="off" data-f="off" ${C.fire?'':'disabled'}>불 끄기</button>`}</div>`}
 else b=`<div class="fire"><button class="go act" data-a="nextDish" data-f="nd">${S.ci<5?`다음 요리: ${info(SLOTS[S.ci+1][0]).name}`:'상 차리러 가기'}</button></div>`;
 return`<div class="in lead"><div><h2>${i.name}</h2><p>${l}, 여섯 가지 중 ${S.ci+1}번째 요리. ${C.ph=='tool'?'':TIPS[C.ph=='cut'?'cut':TL()]}</p></div></div><div class="scene" id="scene">${C.ph=='done'?plated(s):kitchen()}</div><div class="counter"><div class="in">${steps}<div class="talk"><img src="${CHEF}" alt=""><p class="say ${C.err?'bad':C.ph=='done'?'good':''}" role="status">${C.msg}</p></div>${b}</div></div>`};
const plated=s=>{const i=info(s);return svg('0 0 900 440',pa('M-900 0H1800V440H-900Z','#FFC72C')+el(450,250,380,230,'#FFDC75')+guma(20,84,258)+pa('M-900 318H1800V440H-900Z','#E98A38')+pa('M-900 318H1800V330H-900Z','#F6AA5C')+`<g transform="translate(250 82) scale(2)"><g id="plate">${dish(i.look)}</g></g>`,'',i.name).replace('<svg','<svg preserveAspectRatio="xMidYMax slice"')};
const toolArt=t=>svg('0 0 120 100',sh(40)+spr('t_'+(t=='cooker'?'cookerL':t),60,96,t=='pan'?118:108,86));
let last=0;
function tick(){last=performance.now();const i=info(SLOTS[S.ci][0]),step=t=>{if(!C||C.ph!='heat'||!(C.fire||C.on)||S.stage!='cook')return;const dt=Math.min(.1,(t-last)/1000);last=t;const o=C.d;C.d+=dt*(C.on?18:[0,6,10,18][C.fire]);
  if(C.on){if(C.d>=100)return done();if(o<70&&C.d>=70){C.msg='밥이 다 익었어요. 이제 뚜껑을 열지 않고 뜸을 들여요. 남은 김이 쌀알 속까지 고루 퍼져요.';return draw()}}
  const n=$('#ndl');if(n)n.style.left=Math.min(100,C.d)+'%';
  if(C.d>=100)return burnt('앗, 타 버렸어요! 초록 구간에서 불을 꺼야 해요. 새 재료로 다시 해 봐요.');
  if((o/5|0)!=(C.d/5|0)){const e=$('#inn');if(e)e.innerHTML=inside();if(o<=25&&C.d>25){$('#scene').innerHTML=kitchen()}}
  raf=requestAnimationFrame(step)};cancelAnimationFrame(raf);raf=requestAnimationFrame(step)}
const oops=(w=1)=>{C.err=1;S.miss+=w;sfx('bad')};
function burnt(m){S.burn++;S.miss+=2;sfx('burn');C.d=0;C.fire=0;C.st=0;C.lid=0;C.err=1;C.msg=m;draw()}
function add(n){if(C.ph!='put'||C.in.includes(n))return;C.err=0;const g=C.g[C.gi];
 if(!C.g.flat().includes(n)){oops();C.msg=n=='물'&&TL()=='fryer'?'<b>위험해요!</b> 뜨거운 기름에 물이 닿으면 기름이 사방으로 튀어요.':`${jo(n,'은','는')} 이 요리에 어울리지 않아요. 다른 재료를 골라요.`}
 else if(!g.includes(n)){oops();C.msg=`순서를 생각해 봐요. ${jo(g.filter(x=>!C.in.includes(x)).join(', '),'을','를')} 먼저 넣어요.`}
 else{C.in.push(n);sfx({bottle:'water',cup:'water'}[ITEM[n].k]||'put');if(g.every(x=>C.in.includes(x)))C.gi++;C.msg=`${jo(n,'을','를')} 넣었어요. ${C.gi<C.g.length?'다음에는 무엇을 넣을까요?':''}`;
  if(C.gi>=C.g.length){C.ph='heat';if(TL()=='cooker'){C.msg='우리 모둠은 네 명이라 쌀을 4컵 넣었어요. 물은 밥솥 안쪽의 어느 눈금까지 부을까요?';return draw()}const a=info(SLOTS[S.ci][0]).act;C.msg=a[2]?a[1]==1?`재료가 다 들어갔어요. ${jo(a[0].split(' ')[0],'을','를')} 덮고 ${a[2]}로 익히다가 초록 구간에서 불을 꺼요.`:`재료가 다 들어갔어요. ${a[2]}로 켜고 ‘${a[0]}’를 ${a[1]}번 하면서 초록 구간에서 불을 꺼요.`:`‘${a[0]}’를 ${a[1]}번 눌러 완성해요.`}}
 draw()}
function done(){const i=info(SLOTS[S.ci][0]);sfx(C.on?'cooker':'done');C.ph='done';C.fire=0;C.on=0;C.err=0;C.msg=`<b>${i.name} 완성!</b> ${i.ck[3]}${i.t?` 이 음식에서 느낄 맛은 <b>${i.t}</b>이에요.`:' 밥은 담백해서 여러 반찬의 맛을 받쳐 줘요.'}`;draw()}
/* 4. 상 차리기 */
const BITS=['spoon','dessert','main','rice','side','soup','veg'];
const bitPic=b=>b=='spoon'?SPOON:pic(b,'',EA&&EA.n&&EA.n[b]),bitName=b=>b=='spoon'?'수저':info(b).name;
V.set=()=>{const at=p=>Object.keys(S.put).find(b=>S.put[b]==p),left=BITS.filter(b=>!S.put[b]);
 return`${say('밥상을 차려요','음식을 고른 다음 상의 빈자리를 눌러 놓거나, 끌어다 놓아요. 먹는 사람은 상의 아래쪽에 앉아요. 밥과 국, 수저는 어디에 놓을까요?')}
<div class="in set"><div class="sang" id="sang">${Object.entries(POS).map(([p,[x,y]])=>{const b=at(p);return b?`<button class="pl" data-a="back" data-v="${b}" style="left:${x}%;top:${y}%;width:${WD(p)}%" aria-label="${bitName(b)} 다시 들기">${bitPic(b)}</button>`:`<button class="ring" data-a="spot" data-v="${p}" data-spot="${p}" data-f="p${p}" style="left:${x}%;top:${y}%;width:21%" aria-label="${p in{rice:1,soup:1,spoon:1}?'앞줄':'뒷줄'} 빈자리"></button>`}).join('')}</div>
<div><p class="say ${S.err?'bad':''}" role="status">${S.msg||'놓을 음식을 골라요.'}</p>${left.length?`<div class="bits">${left.map(b=>`<button data-bit="${b}" data-f="b${b}" aria-pressed="${S.hold==b}">${bitPic(b)}${bitName(b)}</button>`).join('')}</div>`:'<button class="go" data-a="finish" data-f="fin">잘 먹겠습니다!</button>'}</div></div>`};
function place(b,p,at){const fix={rice:'밥이나 한 그릇 음식은 먹는 사람의 왼쪽 앞에 놓아요.',soup:'국은 밥의 오른쪽에 놓아요.',spoon:'수저는 국의 오른쪽에 놓아요.'};S.err=0;sfx((fix[b]?b!=p:fix[p])?'bad':Object.keys(S.put).length==6?'done':'plate');
 if(fix[b]?b!=p:fix[p]){S.err=1;S.msg=fix[b]||'앞줄에는 밥과 국, 수저를 놓아요. 반찬과 후식은 뒷줄에 놓아요.'}
 else{const o=app.querySelector(`[data-bit="${b}"] svg`);FLY={to:`.set .pl[data-v="${b}"]`,r:at||rectOf(o),ms:at?260:420};S.put[b]=p;S.hold=null;S.msg=Object.keys(S.put).length==7?'<b>한 상이 차려졌어요!</b> 우리나라 밥상차림대로 잘 놓았어요.':`${jo(bitName(b),'을','를')} 놓았어요.`}draw()}
/* 5. 완성 */
const BITE={짠맛:'짭조름해요. 밥과 함께 먹으니 간이 딱 맞아요.',단맛:'은은하게 달콤해요. 혀끝부터 기분이 좋아져요.',신맛:'새콤해요! 침이 고이고 입맛이 돌아요.',감칠맛:'입안에 오래 남는 깊은 맛, 감칠맛이에요.',쓴맛:'쌉쌀해요. 천천히 씹으니 향이 올라와요.'};
/* 구마씨 먹기: EA.b 지금 먹는 음식, EA.q 남은 음식 */
let EA=null;const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const eatSay=()=>{if(!EA||!EA.b)return'구마씨가 숟가락을 들었어요.';if(EA.end)return'<b>잘 먹었습니다!</b> 음식을 누르면 구마씨가 한 입 더 먹어요.';const i=info(EA.b);return`<b>${i.name}</b> ${i.t?i.t+'. '+BITE[i.t]:'담백해요. 꼭꼭 씹으면 은은한 단맛도 나요.'}`};
const eatDish=()=>{$('#eDish').innerHTML=`<g transform="translate(297 276) scale(.83)">${dish(info(EA.b).look,EA.n[EA.b])}</g>`};
function eatPose(t){if(t>.3&&!EA.pk){EA.pk=1;EA.n[EA.b]=(EA.n[EA.b]||0)+1;eatDish();const x=document.querySelector(`.end .pl[data-v="${EA.b}"]`);if(x)x.innerHTML=bitPic(EA.b)}const i=info(EA.b),l=i.look,deep=l.v=='rice'||l.v=='bowl',D=[312,deep?640:712],M=[322,452],s=x=>x<0?0:x>1?1:x*x*(3-2*x),up=s((t-.5)/.8)-s((t-1.75)/.7),dip=t<.5?Math.sin(t/.5*Math.PI)*12:0;
 const tx=D[0]+(M[0]-D[0])*up,ty=D[1]+(M[1]-D[1])*up+dip,m=t<1.5?s((t-.8)/.35):1-s((t-1.5)/.25),ch=t>1.75&&t<3.5?Math.sin((t-1.75)*11):null;
 $('#eFace').innerHTML=eatFace(m,ch,t>1.75);$('#eArm').innerHTML=eatArm(up,tx,ty,!deep,t>.3&&t<1.5?eatBit(l):'')}
function eatServe(b){const old=EA.b;EA.b=b;EA.t=0;EA.pk=0;EA.n=EA.n||{};EA.q=EA.q.filter(x=>x!=b);EA.end=0;const e=$('#eDish');if(old&&old!=b&&e.firstChild&&!still()){const g=e.cloneNode(true);g.removeAttribute('id');e.after(g);gone(g,[{transform:'translate(0px,0px)',opacity:1},{transform:'translate(-150px,0px)',opacity:0}],340,{easing:'ease-in'});eatDish();mo(e,[{transform:'translate(170px,0px)',opacity:0},{transform:'translate(0px,0px)',opacity:1}],420,{delay:120,fill:'backwards'})}else eatDish();$('#say').innerHTML=eatSay();
 document.querySelectorAll('.end .pl').forEach(x=>x.classList.toggle('out',x.dataset.v==b))}
function eatLoop(){cancelAnimationFrame(raf);let o=performance.now();const f=n=>{if(S.stage!='end'||!EA||!$('#eArm'))return;{const q=EA.t;EA.t+=Math.min(.1,(n-o)/1000);if(q<1.75&&EA.t>=1.75)sfx('bite')}o=n;
  if(EA.t>=3.9){if(EA.q.length)eatServe(EA.q[0]);else{EA.end=1;$('#say').innerHTML=eatSay();eatPose(3.9);return}}
  eatPose(EA.t);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function eat(b){if(!EA)EA={q:SLOTS.map(x=>x[0])};if(b||!EA.b)eatServe(b||EA.q[0]);else{const t=EA.t,e=EA.end;eatServe(EA.b);EA.t=t;EA.pk=t>.3;if(e){EA.end=1;$('#say').innerHTML=eatSay();return eatPose(3.9)}}
 if(still()){eatPose(1.3);return}eatLoop()}
/* 4-1. 요리 대결 심사 */
function score(){const c=check(S.plan),sh=SLOTS.map(([s])=>D(S.plan[s].id).shelf),o={};const rate=(b,l)=>({v:b+l.reduce((a,x)=>a+(x[1]?x[0]:0),0),up:l.filter(x=>x[1]).map(x=>x[2]),dn:l.filter(x=>!x[1]).map(x=>x[3])});
 o.a=rate(14,[[4,c.n[4]<=900,'나트륨을 900mg 아래로 줄였어요','나트륨을 더 줄이면 좋아요'],[3,c.n[5]>=9,'식이섬유가 넉넉해요','채소나 현미로 식이섬유를 늘려 봐요'],[2,c.n[0]>=590&&c.n[0]<=690,'열량이 알맞아요','열량을 가운데로 맞춰 봐요'],[2,!S.adv,'조언 없이 스스로 짰어요','다음에는 조언 없이 짜 봐요']]);
 o.b=rate(15,[[4,c.w.size>=4,`조리법을 ${c.w.size}가지나 썼어요`,'조리법을 네 가지 넘게 써 봐요'],[2,c.w.size>=5,'씹는 느낌도 여러 가지예요',''],[4,new Set(sh).size==6,'주재료가 모두 달라요','같은 주재료가 두 번 나왔어요']]);
 const w=S.wrong.length+S.gm;o.c={v:Math.max(10,25-2*w),up:w<4?[w?`다시 고른 것이 ${w}번뿐이에요`:'한 번에 모두 잘 골랐어요']:['끝까지 좋은 재료를 찾아냈어요'],dn:w>3?[`다시 고른 것이 ${w}번이에요. 고르기 전에 한 번 더 살펴요`]:[]};
 o.d={v:Math.max(10,Math.round(25-1.5*S.miss)),up:S.miss<4?[S.miss?'실수가 거의 없었어요':'실수 없이 요리했어요']:['포기하지 않고 여섯 가지를 완성했어요'],dn:S.miss>3?[S.burn?'태운 음식이 있어요. 초록 구간을 잘 봐요':'넣는 순서와 도구를 미리 생각해요']:[]};return o}
function judge(){const R=RIVAL[S.rv],q=(a,b)=>a+(Math.random()*(b-a+1)|0),me=score(),ri={};for(const k in JUDGE)ri[k]=k==R.s?q(20,24):k==R.w?q(12,16):q(15,20);
 const sum=o=>Object.values(o).reduce((a,x)=>a+(x.v||x),0),A1=sum(me),B1=sum(ri);S.rs={me,ri,a:A1,b:B1,r:A1>B1?'win':A1<B1?'lose':'draw'}}
V.judge=()=>{const R=RIVAL[S.rv],q=S.rs,ks=Object.keys(JUDGE),mine=ks.filter(k=>q.me[k].v>=q.ri[k]),best=ks.slice().sort((a,b)=>q.me[b].v-q.me[a].v)[0],pr=mine.length?mine:[best];
 return`<div class="in lead"><div><h2>${{win:'우리 모둠이 이겼어요!',lose:`이번에는 ${jo(R.n,'이','가')} 이겼어요!`,draw:'똑같은 점수, 무승부예요!'}[q.r]}</h2><p>${{win:`${R.n}: “정말 맛있는 한 끼네요. 저도 배웠어요!”`,lose:`${R.n}: “${q.b-q.a<6?'아슬아슬했어요. 다음에 또 겨뤄요!':'재료 보는 눈과 솜씨가 점점 늘던데요. 다음에 또 겨뤄요!'}”`,draw:`${R.n}: “다음에는 꼭 승부를 내요!”`}[q.r]}</p></div></div><div class="scene">${stageArt(S.rv,q.r)}</div>
<div class="in judge"><p class="tot"><span>우리 모둠 <b>${q.a}</b>점</span><span>${R.n} <b>${q.b}</b>점</span></p>
<p class="say good"><b>우리 모둠이 받은 상: ${pr.map(k=>JUDGE[k].p).join(', ')}</b> ${mine.length?'이 부분은 상대보다 뛰어났어요.':'점수는 뒤졌지만 가장 잘한 부분이에요.'}</p>
${ks.map(k=>{const J=JUDGE[k],m=q.me[k],v=q.ri[k];return`<div class="jr"><h3>${J.t}</h3><div class="jb"><span>우리</span><div class="t"><div class="v" style="width:${m.v*4}%"></div></div><b>${m.v}</b></div><div class="jb ri"><span>${R.j}</span><div class="t"><div class="v" style="width:${v*4}%"></div></div><b>${v}</b></div><p>${[...m.up,...m.dn.filter(Boolean)].join('. ')}.</p><p class="src">${R.n}: ${v>=18?J.hi:J.lo}</p></div>`}).join('')}
<p class="src">${R.n}의 식단에는 ${R.menu.join(', ')} 등이 있었어요. 점수는 네 부분을 25점씩 매겼고, 상대 점수는 잘하는 것과 서툰 것에 따라 판마다 달라져요.</p><p class="mid"><button class="go" data-a="toEnd" data-f="te">구마씨와 맛있게 먹기</button></p></div>`};
V.end=()=>{const c=check(S.plan),w={};S.wrong.forEach(x=>(w[x.tag]=w[x.tag]||[]).push(x));
 return`<div class="end"><div class="in"><h2>구마씨와 함께 맛있게 냠냠!</h2><p role="status" id="say">${eatSay()}</p></div>
${eatScene('')}<div class="tb"><div class="sang">${Object.entries(S.put).map(([b,p])=>b=='spoon'?'':`<button class="pl" data-a="bite" data-v="${b}" data-f="e${b}" aria-label="구마씨에게 ${bitName(b)} 먹여 주기" style="left:${POS[p][0]}%;top:${POS[p][1]}%;width:${WD(p)}%">${bitPic(b)}</button>`).join('')}</div></div></div>
<div class="in"><div style="padding-top:34px"><h3>오늘의 식단표</h3><table class="rec"><thead><tr><th>음식</th><th>맛</th><th>조리법</th><th>주재료와 온 곳</th><th>인증</th></tr></thead><tbody>${SLOTS.map(([s])=>{const i=info(s),b=S.buy[i.d.shelf];return`<tr><td><b>${i.name}</b></td><td>${i.t||'담백한 맛'}</td><td>${i.way}</td><td>${b.sp||PACK[i.d.shelf].t}, ${b.gd?b.from:`${b.org||b.from} (약 ${b.km}km)`}</td><td>${b.mk||'직접 길렀어요'}</td></tr>`}).join('')}</tbody></table></div>
<div class="two"><div><h3>한 끼 영양</h3>${bars(c)}</div><div><h3>재료를 고르며 다시 살펴본 것</h3>${S.wrong.length?`<ul>${Object.entries(w).map(([t,a])=>`<li><b>${t}</b> ${[...new Set(a.map(x=>x.n))].join(', ')}</li>`).join('')}</ul>`:'<p style="margin-top:10px">모든 재료를 한 번에 골랐어요. 눈썰미가 대단해요!</p>'}
<h3 style="margin-top:22px">모둠 친구들과 이야기해요</h3><ul><li>식단을 짤 때 가장 맞추기 어려운 영양소는 무엇이었나요?</li><li>지역 식품과 제철 식품을 고르면 나와 환경에 어떤 점이 좋을까요?</li><li>오늘 배운 것 중 집에서 해 볼 수 있는 요리는 무엇인가요?</li></ul></div></div>
<p class="mid last"><button class="go" data-a="again" data-f="again">처음부터 다시 시작하기</button></p></div>`};
/* 누르기 */
const A={
 start(){S.stage='plan';draw(1)},toMode(){S.stage='mode';draw(1)},toCook(){S.stage='cook';S.ci=0;C=null;draw(1)},toPlan(){S.stage='plan';draw(1)},src(e){S.src=e.v;draw()},duel(e){S.duel=+e.v;draw()},rival(){const o=Object.keys(RIVAL).filter(k=>k!=S.rv);S.rv=o[Math.random()*o.length|0];draw()},
 snd(e){if(e.v=='fx'){SND.fx=SND.fx?0:1;if(SND.fx)sfx('good');else cookSound(null)}else bgm(!SND.bgm);document.querySelectorAll('.snd').forEach(x=>x.innerHTML=sndBtns());const b=document.querySelector(`#app [data-f="snd${e.v}"],#top:not([hidden]) [data-f="snd${e.v}"]`);b&&b.focus({preventScroll:true})},
 sow(e){const g=S.gd,b=g.beds[g.bi],w=GROW[b.k];if(e.v==w.how){g.err=0;g.ok=1;b.ok=1;g.msg=`<b>${w.when}에 심었어요.</b> ${w.why}`;sfx('dig')}else{g.err=1;S.gm++;g.msg=w.no[e.v];sfx('bad')}draw()},
 bed(){const g=S.gd;g.ok=0;g.msg='';if(++g.bi>=g.beds.length){g.bi=0;g.ei=0;g.beds.forEach(b=>b.st=1)}draw()},
 care(e){const g=S.gd,k=g.evs[g.ei],c=CARE[k];if(e.v==c[1]){g.err=0;g.did=k;g.msg='<b>잘했어요!</b> '+c[2];g.beds.forEach(b=>b.st=[2,2,3,4][g.ei]);sfx(k=='dry'?'water':k=='weed'?'dig':'grow')}else{g.err=1;S.gm++;g.msg=c[3];sfx('bad')}draw()},
 later(){const g=S.gd;g.ei++;g.did='';g.msg='';sfx('grow');draw()},harvest(){S.stage='mart';draw(1)},toEnd(){S.stage='end';EA=null;draw(1)},home(){if(S.stage=='home')return;S.back=S.stage;S.stage='home';draw(1)},resume(){S.stage=S.back;S.back=null;draw(1)},again(){S=fresh();C=null;draw(1)},
 slot(e){S.slot=e.v;S.msg=null;draw()},
 pick(e){const o=app.querySelector(`[data-f="${e.id+e.v}"]`),n=S.plan[S.slot];S.plan[S.slot]={id:e.id,m:e.v};S.msg=null;if(!n||n.id!=e.id||n.m!=e.v)FLY={to:`.plan .pl[data-v="${S.slot}"]`,r:rectOf(o&&o.closest('.opt').querySelector('svg'))};draw()},
 next(){const k=SLOTS.findIndex(x=>x[0]==S.slot);S.slot=(SLOTS.slice(k+1).concat(SLOTS).find(([s])=>!S.plan[s])||SLOTS[k])[0];S.msg=null;draw()},
 advice(){S.adv=1;const a=advice();S.slot=a?a.s:S.slot;S.msg=a.txt;draw()},
 toMart(){toMart();S.stage=S.src=='farm'?'farm':'go';draw(1)},enter(){S.stage='mart';draw(1)},
 sel(e){S.sel=+e.v;draw();if(innerWidth<821)$('.look').scrollIntoView({block:'nearest'})},
 buy(){const k=S.q[S.qi],x=S.shelves[k][S.sel];const im=app.querySelector('.look .big svg');if(x.ok){S.buy[k]=x;sfx('good');if(im&&!still()){const g=document.createElement('div');g.append(im.cloneNode(true));FLY={bag:g,r:rectOf(im)}}}else{FLY={no:'.look .big svg'};x.no=1;sfx('bad');S.wrong.push({tag:x.tag,n:x.sp||PACK[k].t})}draw()},
 other(){S.sel=null;draw();$('.mart').scrollIntoView({block:'center'})},
 nextShelf(){S.sel=null;const g=S.gs.includes(S.q[S.qi]);if(++S.qi>=S.q.length){S.stage='duel'}else if(g&&!S.gs.includes(S.q[S.qi]))S.stage='go';draw(1)},
 tool(e){const t=TL();if(e.v!=t){oops();C.msg=t=='cooker'&&e.v=='pot'?'냄비로도 밥을 지을 수 있지만 불 조절이 어려워요. 오늘은 밥 짓는 전용 도구를 써 봐요.':`${jo(TOOLS[e.v],'은','는')} ‘${info(SLOTS[S.ci][0]).way}’에 알맞지 않아요. 다시 골라요.`}else{C.ph='put';C.err=0;C.msg=t=='cooker'?'밥솥에 쌀을 안쳐요. 무엇을 먼저 넣을까요? 재료를 끌어다 넣거나 눌러서 넣어요.':'재료를 끌어다 넣거나 눌러서 넣어요. 무엇을 가장 먼저 넣을까요?'}draw()},
 rinse(){const me=C;if(C.st>=3)return;C.st++;C.arm=1;C.msg=['','꼭지 둘레의 움푹한 곳도 꼼꼼히 씻어요.','물에 담가만 두는 것보다 흐르는 물에 문질러야 잘 씻겨요.','깨끗해졌어요. 물기를 닦고 도마로 옮겨요.'][C.st];draw();C.arm=0;if(C.st==3)setTimeout(()=>{if(C!=me)return;C.ph='cut';C.st=0;C.msg='도마에 올렸어요. 과일이 구르지 않게 잡고 먼저 반으로 썰어요.';draw()},1300)},
 cut(){const me=C;if(C.st>=3)return;C.st++;C.arm=1;C.msg=['','반으로 썰었어요. 자른 면을 도마에 두면 흔들리지 않아요.','씨가 있는 가운데를 도려내고 먹기 좋은 크기로 썰어요.','다 썰었어요. 이제 접시에 담아요.'][C.st];draw();C.arm=0;if(C.st==3)setTimeout(()=>{if(C==me)done()},1300)},
 wash(){C.st++;C.arm=1;C.err=0;C.msg=C.st<3?'살살 저어 씻고 뿌연 물을 따라 버려요. 새 물로 다시 헹궈요.':`물이 맑아졌어요. 이제 ${jo(info('rice').d.ing,'을','를')} 불려요. 얼마나 불리면 좋을까요?`;if(C.st>=3){C.ph='soak';C.arm=0}draw();C.arm=0},
 soak(e){const id=S.plan.rice.id,q=SOAK[id],ing=D(id).ing;if(e.v!=q.ok){oops();C.msg=q.no[e.v];return draw()}
  C.err=0;C.soak=e.v;C.msg=`${e.v} 동안 불리는 중이에요. 쌀알이 물을 머금어 통통해져요.`;draw();const me=C;setTimeout(()=>{if(C!=me)return;C.ph='tool';C.in=[];C.st=0;C.soak=0;C.msg=`<b>${jo(ing,'이','가')} 잘 불었어요.</b> 체에 밭쳐 물기를 뺐어요. 밥은 어떤 도구로 지을까요?`;draw()},2300)},
 water(e){if(e.v=='4'){C.water=4;C.err=0;C.msg='쌀 4컵에 눈금 4, 딱 맞아요! 이제 뚜껑을 닫고 취사를 눌러요.'}else{oops();C.msg=e.v=='2'?'물이 적으면 밥이 설익고 딱딱해요. 쌀을 몇 컵 넣었는지 떠올려 봐요.':'물이 너무 많으면 밥이 죽처럼 질어져요. 쌀을 몇 컵 넣었는지 떠올려 봐요.'}draw()},
 lid(){C.lid=C.lid?0:1;C.err=0;C.msg=C.lid?'뚜껑을 딸깍 소리가 나게 닫았어요.':'뚜껑을 열었어요.';draw()},
 on(){if(!C.lid){oops();C.msg='뚜껑이 열려 있어요. 뚜껑을 닫아야 김이 새지 않고 밥이 익어요.';return draw()}C.on=1;C.err=0;C.msg='취사가 시작됐어요. 밥솥이 알아서 불을 조절해요.';draw()},
 fire(e){const i=info(SLOTS[S.ci][0]);C.fire=+e.v;C.err=0;const w=['','약불','중불','센불'][C.fire];C.msg=w==i.act[2]?`${w}로 알맞게 익고 있어요.`:`${w}로 켰어요. 이 요리에는 ${jo(i.act[2],'이','가')} 더 알맞아요.`;draw()},
 act(){const a=info(SLOTS[S.ci][0]).act;if(a[1]==1)C.lid=1;C.st++;C.arm=a[1]>1;C.err=0;if(!a[2]&&C.st>=a[1]){C.msg='거의 다 됐어요!';draw();const me=C;setTimeout(()=>{if(C==me)done()},700);return}draw();C.arm=0},
 off(){const a=info(SLOTS[S.ci][0]).act;if(C.d>84)return burnt('조금 타 버렸어요. 탄 음식은 몸에 좋지 않아요. 새 재료로 다시 해 봐요.');
  if(C.d<60){C.fire=0;oops();C.msg='아직 덜 익었어요. 불을 다시 켜고 초록 구간까지 기다려요.';return draw()}
  if(C.st<a[1]){oops();C.d=40;C.fire=0;C.msg=a[1]==1?'뚜껑을 덮지 않아 김이 다 빠져나갔어요. 뚜껑을 덮고 다시 익혀요.':`한쪽만 익었어요. ‘${a[0]}’를 ${a[1]}번 채우며 골고루 익혀요.`;return draw()}
  done()},
 nextDish(){C=null;if(++S.ci>5){S.stage='set';S.msg=null}draw(1)},
 spot(e){if(!S.hold){S.msg='먼저 놓을 음식을 골라요.';return draw()}place(S.hold,e.v)},
 back(e){delete S.put[e.v];S.msg=null;S.err=0;draw()},
 finish(){EA=null;if(S.duel){judge();S.stage='judge';sfx(S.rs.r=='lose'?'lose':'win')}else S.stage='end';draw(1)},bite(e){eat(e.v)}
};
/* 누를 때 나는 소리. '' 는 동작 안에서 따로 낸다 */
const SFX={pick:'pop',buy:'',snd:'',sow:'',care:'',later:'',finish:'',spot:'',rinse:'water',wash:'water',water:'water',soak:'water',cut:'cut',lid:'lid',on:'click',fire:'fire',off:'click',bite:'',
 act:()=>{const n=info(SLOTS[S.ci][0]).act[0];return/썰기/.test(n)?'cut':/뒤집|뒤적/.test(n)?'toss':/뚜껑/.test(n)?'lid':'mixs'}};
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.a){const f=SFX[d.a];f!==''&&sfx(typeof f=='function'?f():f||'tap');A[d.a](d)}else if(ev.detail===0){if(d.drag)add(d.drag);if(d.bit){S.hold=d.bit;S.msg=`${jo(bitName(d.bit),'을','를')} 어디에 놓을까요?`;S.err=0;draw()}}});
/* 끌기: 살짝 누르면 자동으로 넣고, 끌면 손을 따라와요 */
let G=null;
document.addEventListener('pointerdown',ev=>{const b=ev.target.closest('[data-drag],[data-bit]');if(!b||b.disabled||ev.button||G)return;ev.preventDefault();b.focus({preventScroll:true});
 const g=document.createElement('div');g.className='ghost';g.innerHTML=b.querySelector('svg').outerHTML;G={g,b,x:ev.clientX,y:ev.clientY,id:ev.pointerId,mv:0}});
document.addEventListener('pointermove',ev=>{if(!G||ev.pointerId!=G.id)return;if(!G.mv&&Math.hypot(ev.clientX-G.x,ev.clientY-G.y)<8)return;if(!G.mv){G.mv=1;document.body.append(G.g);G.b.style.opacity=.3}G.g.style.left=ev.clientX+'px';G.g.style.top=ev.clientY+'px'});
const drop=ev=>{if(!G||ev.pointerId!=G.id)return;const{g,b,mv,x,y}=G,d=b.dataset;G=null;b.style.opacity='';
 if(ev.type=='pointercancel'){g.remove();return}
 if(d.drag){const r=$('#scene').getBoundingClientRect();
  if(mv){g.remove();if(ev.clientY<r.bottom&&ev.clientY>r.top)add(d.drag);return}
  document.body.append(g);const bx=box(),k=r.height/440,tx=r.left+r.width/2,ty=Math.max(60,r.bottom-(440-bx[1])*k);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){g.remove();return add(d.drag)}
  g.style.left=x+'px';g.style.top=y+'px';const me=C;g.animate([{transform:'none'},{transform:`translate(${tx-x}px,${ty-y-40}px)`,offset:.75},{transform:`translate(${tx-x}px,${ty-y}px) scale(.8)`}],{duration:420,easing:'ease-in-out'}).onfinish=()=>{g.remove();if(C==me)add(d.drag)};
 }else{g.remove();if(!mv){S.hold=d.bit;S.err=0;S.msg=`${jo(bitName(d.bit),'을','를')} 어디에 놓을까요?`;return draw()}
  const t=document.elementsFromPoint(ev.clientX,ev.clientY).find(e=>e.dataset&&e.dataset.spot);if(t)place(d.bit,t.dataset.spot,{left:ev.clientX-48,top:ev.clientY-36,width:96,height:72})}};
document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);
const h=window.claude&&window.claude.hot;
if(h&&h.snapshot)h.snapshot(()=>S);
const boot=d=>{if(d&&d.stage)S=d;draw()};
h&&h.ready?h.ready(boot):boot(h&&h.data);
