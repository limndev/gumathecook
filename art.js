/* 그림: 모두 SVG 문자열을 돌려주는 함수 */
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.25)=>mix(c,'#4A1E08',t),lt=(c,t=.4)=>mix(c,'#FFFFFF',t);
const el=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const pa=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(d,c,w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
/* 그림 파일(img/) 붙이기. build.py가 <symbol>과 크기표 IM을 만들어 둠. x 가운데, y 바닥, w·h 안에 맞춤 */
const spr=(n,x,y,w,h=9999,o='')=>{const[a,b]=IM[n],k=Math.min(w/a,h/b);return`<use href="#i-${n}" x="${(x-a*k/2).toFixed(1)}" y="${(y-b*k).toFixed(1)}" width="${(a*k).toFixed(1)}" height="${(b*k).toFixed(1)}" ${o}/>`};
const spc=(n,x,y,w,r=0,o='')=>{const[a,b]=IM[n];return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})">${spr(n,0,w*b/a/2,w,9999,o)}</g>`};
const ink=(g,w=3.5)=>`<g stroke="#3A1512" stroke-width="${w}" stroke-linejoin="round">${g}</g>`;
const sh=(w=44,x=60)=>el(x,94,w,5,'#7A3410','opacity=".25"');
/* 타원 안에 조각 모아 담기. ps: [그림, 개수, 크기, 덧붙일 속성, 익은 그림, 익은 정도] 또는 ['dot'|'grain', 개수, 크기, 색] */
function heap(ps,cx,cy,rx,ry,up=0){const a=[];
 ps.forEach(([s,n,k,c,s2,t],j)=>{const dot=s=='dot'||s=='grain';for(let q=0;q<n;q++){
  const f=n==1?0:Math.sqrt((q+.5)/n)*(dot?.92:.82),th=q*2.4+j*1.3,x=cx+f*rx*Math.cos(th),y=cy+f*ry*Math.sin(th)-up*(1-f),r=n==1?0:((q*47+j*31)%60)-30;
  a.push([y+(s=='dot'?60:0)+j*4,dot?(s=='dot'?el(x,y+.8,3.4*k,2.6*k,dk(c,.45))+el(x,y,2.8*k,2*k,c):`<g transform="rotate(${r} ${x} ${y})">${el(x,y,5*k,2.8*k,dk(c,.3))+el(x,y-.4*k,4.2*k,2*k,c)}</g>`)
   :s2&&t>0?(t<1?spc(s,x,y,k,r,c):'')+spc(s2,x,y,k,r,(c||'')+(t<1?` opacity="${t.toFixed(2)}"`:'')):spc(s,x,y,k,r,c)])}});
 return a.sort((p,q)=>p[0]-q[0]).map(v=>v[1]).join('')}
/* 완성 음식 (200x150, 바닥 y=140) */
const DK={white:'',brown:'',fish:{굽기:'G',조리기:'J',튀기기:'T'},pork:{볶기:'B',찌기:'J'},egg:{찌기:'J',부치기:'R'},namul:{볶기:'B',무치기:'M'},pyogo:{볶기:'B',부치기:'J'},goguma:{찌기:'J',튀기기:'T'}},SZ={'작은 공기':'S','보통 공기':'N','큰 공기':'L'};
DISH.forEach(d=>{for(const m in d.m){const l=d.m[m].look={...(d.m[m].look||d.look)};l.k='d_'+d.id+(SZ[m]||(DK[d.id]||{})[m]||'');l.id=d.id;l.m=m}});
/* 생선을 뜯어 먹은 자국. 접시 그림 좌표로 [x, y, 기울기, 크기], n: 먹은 횟수(4번째에는 가시가 보임) */
const TORN={d_fishG:[[166,113,-27,1],[122,134,-27,.95],[210,88,-29,.85],[144,124,-27,1.2]],d_fishJ:[[136,122,50,.8],[96,146,52,.85],[70,118,58,.7],[128,92,-24,.95]],d_fishT:[[150,108,-46,.95],[96,92,-26,.95],[172,76,-50,.8],[124,132,-40,.95]]};
const FLESH={d_fishG:['#8A5427','#D9AE78','#F6E2BF'],d_fishJ:['#5E2712','#B9713F','#EBC193'],d_fishT:['#9A5A17','#DDB57C','#F8E9CB']};
function torn(k,n){const P=TORN[k].slice(0,n),[ed,md,lt]=FLESH[k],at=([x,y,r,q],g)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${q})">${g}</g>`,
 hole='M-31 2C-33 -8 -24 -9 -21 -14C-15 -21 -8 -14 -1 -17C8 -22 13 -15 20 -15C28 -14 27 -6 32 -1C35 6 27 9 23 14C17 20 10 13 3 17C-5 21 -11 15 -18 15C-27 14 -28 8 -31 2Z',
 bone=(c,m)=>ln('M-24 1Q0 -3 25 0',c,m+1.6)+ln('M-17 -9Q-11 -4 -14 0Q-14 5 -19 10M-6 -12Q0 -6 -3 -1Q-3 5 -8 11M6 -12Q12 -6 9 -1Q9 5 4 11M17 -9Q21 -5 19 0Q19 4 15 9',c,m);
 return`<g>`+P.map(p=>at(p,pa(hole,ed,`stroke="${ed}" stroke-width="5" stroke-linejoin="round"`))).join('')+P.map(p=>at(p,pa(hole,md))).join('')
  +P.map((p,i)=>at(p,[[-22,1,.72],[-12,-1,1],[-1,1,1.05],[10,-1,1.02],[21,0,.76]].map(([x,y,q],j)=>pa(`M${x-3} ${y-13*q}Q${x+8} ${y-9*q} ${x+6} ${y+1}Q${x+6} ${y+9*q} ${x-2} ${y+13*q}Q${x-6} ${y+7*q} ${x-3.5} ${y}Q${x-7} ${y-7*q} ${x-3} ${y-13*q}Z`,lt,`opacity="${(i+j)%3?1:.8}"`)).join(''))).join('')
  +(n>3?at(P[3],bone(ed,4)+bone('#FFFBF0',2.2)):'')+'</g>'}
/* 먹을수록 줄어드는 모습. 좌표는 모두 접시 그림(img/d_*) 크기 기준이고, img/u_*는 음식을 걷어 낸 빈 접시
   img/e_이름1~4가 있는 음식은 단계마다 새로 그린 그림을 씀. STK 층이 낮아지는 음식 [왼,뒤,오른,앞 모서리, 밑 왼,앞,오른, 한 층], BWL 그릇 안쪽 [x,y,rx,ry]와 내용물 [x,y,rx,ry] */
const STK={gim:[[40,82],[152,12],[269,69],[163,152],[38,134],[160,205],[272,126],13]},
 SB=[[171,119,153,106],[171,130,149,96]],BWL={cabsoup:SB,cream:SB,eggJ:SB,kimsoup:SB,miso:SB,musoup:SB,pyosoup:SB,yogurt:SB,bibim:[[163,115,143,103],[163,121,140,98]],dak:[[160,116,143,102],[160,124,140,95]],jjajang:[[161,113,143,100],[161,123,140,91]],oyako:[[182,109,162,91],[182,116,157,84]],tteokguk:[[161,116,146,103],[161,125,142,94]]};
let egN=0;
function eaten(l,n){const k=l.k.slice(2),id='eg'+(++egN),[w,h]=IM[l.k],img=(o='')=>`<use href="#i-${l.k}" width="${w}" height="${h}" ${o}/>`,clip=(i,g)=>`<clipPath id="${id+i}">${g}</clipPath>`,cp=i=>`clip-path="url(#${id+i})"`,pg=(p,o='')=>`<polygon points="${p}" ${o}/>`,oval=([x,y,a,b],o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${o}/>`,
  wall=`<linearGradient id="${id}w" x1="0" x2="1" y1=".1" y2=".5"><stop offset="0" stop-color="#C2B5A6"/><stop offset=".45" stop-color="#E3D9CB"/><stop offset="1" stop-color="#F1E9DD"/></linearGradient>`;
 if(TORN[l.k])return[w,h,img()+torn(l.k,n)];
 if(l.v=='rice'){/* 큰 공기 → 보통 → 작은 공기 그림으로 줄고, 그다음은 밥 더미만 작아짐 */
  const b=l.k.slice(0,-1),z=l.k.slice(-1),f={L:[0,1.24,1,.7],N:[1.24,1,.74,.5],S:[.8,.62,.46,.32]}[z][n-1];if(!f)return[...IM[b+'N'],`<use href="#i-${b}N" width="${IM[b+'N'][0]}" height="${IM[b+'N'][1]}"/>`];
  const[W,H]=IM[b+'S'],E=[W/2,83,137,70],s=`<use href="#i-${b}S" width="${W}" height="${H}"/>`;
  return[W,H,`<defs>${wall+clip('a',oval(E))+clip('b','<path d="M50 160V128Q62 112 84 100Q110 84 154 81Q200 84 226 100Q248 112 260 128V160Z"/>')}</defs>`+s+oval(E,`fill="url(#${id}w)"`)+`<g ${cp('a')}><ellipse cx="${W/2}" cy="150" rx="${112*f+8}" ry="${50*f+6}" fill="#8A7460" opacity=".22"/><g transform="translate(${W/2} 156) scale(${f}) translate(${-W/2} -156)"><g ${cp('b')}>${s}</g></g></g>`]}
 if(BWL[k]){const[E,F]=BWL[k],f=1-.085*n,d=13*n,G=[F[0],F[1]+d,F[2]*f,F[3]*f];
  return[w,h,`<defs>${wall+clip('a',oval(E))+clip('b',oval(G))}</defs>`+img()+oval(E,`fill="url(#${id}w)"`)+`<g ${cp('a')}>${oval([G[0],G[1]+1,G[2]+7,G[3]+6],'fill="#8A7460" opacity=".28"')}<g ${cp('b')}><g transform="translate(${F[0]} ${G[1]}) scale(${1-.045*n}) translate(${-F[0]} ${-F[1]})">${img()}</g></g>${oval(G,'fill="none" stroke="#5A3A22" stroke-width="2.5" opacity=".55"')}</g>`]}
 if(IM[`e_${k}${n}`])return[w,h,`<use href="#i-e_${k}${n}" width="${w}" height="${h}"/>`];/* 단계마다 새로 그린 접시 */
 const plate=`<use href="#i-u_${k}" width="${w}" height="${h}"/>`;
 if(STK[k]){const[L,T,R,B,l2,b2,r2,q]=STK[k],d=q*n,m=p=>[p[0],p[1]+d],j=a=>a.map(p=>p.join()).join(' ');
  return[w,h,`<defs>${clip('a',pg(j([l2,b2,r2,m(R),m(T),m(L)])))+clip('b',pg(j([L,T,R,B])))}</defs>`+plate+pg(j([l2,b2,r2,m(T)]),'fill="#8A7460" opacity=".3" transform="translate(7 5)"')+`<g ${cp('a')}>${img()}</g><g transform="translate(0 ${d})"><g ${cp('b')}>${img()}</g></g>`]}
 return[w,h,img()]}
const dish=(l,n)=>{if(!l)return'';const rice=l.v=='rice',bowl=l.v=='bowl',sm=l.v=='small',w=rice?122:bowl?146:sm?150:186,sh=el(100,137,w*.36,7,'#7A3410','opacity=".28"'),y=rice||bowl?141:142;if(!n)return sh+spr(l.k,100,y,w,rice?999:136);
 const[a,b,g]=eaten(l,Math.min(n,4)),s=Math.min(w/a,(rice?999:136)/b);return sh+`<g transform="translate(${100-a*s/2} ${y-b*s}) scale(${s})">${g}</g>`};
/* 장보기·거두기용 재료 그림 (120x100, 바닥 y=94). d: 상태 */
const VN={배추:'cabbage',무:'radish',표고버섯:'shiitake',양송이버섯:'button',상추:'lettuce',시금치:'spinach',연근:'lotus',치커리:'chicory',고구마:'goguma',도라지:'dora',배:'pear',사과:'apple'},VO={두릅:'v_dureup',씀바귀:'v_sseum',수박:'v_melon',참외:'v_chamoe',딸기:'v_berry',자두:'v_plum'};
const vkey=(s,d)=>VN[s]?'v_'+VN[s]+(!d||d=='old'?'':d=='spot'||d=='crack'?'_spot':'_old'):VO[s]||({고등어:'m_mack','돼지고기 안심':'m_pork',닭고기:'m_chicken',달걀:'m_egg'}[s]+({dark:'_dark',drip:'_drip',eye:'_eye',wilt:'_old',crack:'_crack'}[d]||''));
const veg=(s,d,no)=>{
 if(s=='쌀'||s=='현미')return sh(34)+spr(s=='쌀'?'bag_rice':'bag_brown',60,96,84,94)+(d=='broken'?[[50,66],[62,60],[70,70],[56,76],[66,80],[47,73],[73,62]].map(([x,y],i)=>`<g transform="rotate(${i*50} ${x} ${y})">${el(x,y,3.6,2,'#6B4310')+el(x,y-.4,2.8,1.3,i%2?'#B07A2A':'#8A5A22')}</g>`).join(''):'');
 return sh(d=='small'?24:44)+spr(vkey(s,d),60,s=='달걀'&&no?80:96,s=='고등어'?118:112,90)+(s=='달걀'&&no?ink(pa('M6 77H114L108 96H12Z','#D2BFA8'),2.5)+`<text x="60" y="91" text-anchor="middle" font-size="11" font-weight="700" fill="#A3201A">${no}</text>`:'')};
/* 텃밭에서 거둘 때만 나오는 상태: small 덜 자람, bug 벌레 먹음 */
const crop=(s,d)=>d=='small'?sh(22)+spr(vkey(s,''),60,96,52,44):d=='bug'?veg(s,'')+[[46,44,4.6],[70,38,3.8],[60,60,4.8],[75,58,3.4]].map(([x,y,q],i)=>`<g transform="rotate(${i*40} ${x} ${y})">${el(x,y,q+1.2,q*.8+1,'#8A6A34')+el(x,y+.4,q,q*.8,'#3B2A14')+el(x+q*.8,y,q*.6,q*.5,'#3B2A14')}</g>`).join('')+spc('g_bug',66,46,36,-14):veg(s,d);
const PK={kimchi:['p_kimchi',3,24],tofu:['p_tofu',3,22],gim:['p_gim',2,28],fishcake:['p_fishcake',3,25],yogurt:['s_yogurt',1,30],tteok:['p_tteok',4,20],noodle:['p_noodle',2,30],tomsauce:['p_tomato',3,24],yubu:['p_yubu',3,24],dangmyeon:['p_dangmyeon',2,30]};
const packArt=(k,p,v)=>sh(38)+`<use href="#i-k_${v}" x="19" y="4" width="82" height="92"/>`+`<text x="60" y="38" text-anchor="middle" font-size="${p.t.length>7?9:p.t.length>5?11:p.t.length>4?14:16}" font-weight="700" fill="${v==3?'#4A2412':'#FFFFFF'}">${p.t}</text>`+heap([PK[k]],60,72,17,6);
/* 인증 마크: 실제 마크를 알아보기 쉽게 단순화 */
function mark(m){
 const T=(t,y,s,c='#FFF')=>`<text x="50" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
 const eco=(t,o)=>pa('M10 14H40Q50 26 60 14H90V86H10Z','#1E8A3C')+pa('M17 21H37Q50 35 63 21H83V79H17Z','#FFFFFF')+T(t,54,t.length>3?15:19,'#1E8A3C')+T(o,70,9,'#1E8A3C');
 const M={유기농:()=>eco('유기농','농림축산식품부'),무농약:()=>eco('무농약','농림축산식품부'),무항생제:()=>eco('무항생제','농림축산식품부'),GAP:()=>eco('GAP','우수관리인증'),
  동물복지:()=>eco('동물복지','농림축산식품부'),
  HACCP:()=>el(50,50,43,40,'#1C5FA8')+el(50,50,37,34,'#FFFFFF')+T('HACCP',49,18,'#1C5FA8')+T('안전관리인증',63,10,'#1C5FA8')+T('식품의약품안전처',73,6.6,'#1C5FA8'),
  맛보장:()=>pa('M50 4L61 20L80 14L82 34L98 44L86 58L92 78L72 78L62 95L50 80L36 95L28 78L8 78L14 58L2 44L18 34L20 14L39 20Z','#E9A21B')+T('맛 보장',48,16)+T('100%',66,15),
  프리미엄:()=>el(50,50,43,43,'#8E3B1B')+el(50,50,38,38,'none','stroke="#F7D66B" stroke-width="2"')+T('프리미엄',48,16,'#F7D66B')+T('특선',66,14,'#F7D66B')};
 return !M[m]?'':`<svg viewBox="0 0 100 100" role="img" aria-label="${m} 표시">${M[m]()}</svg>`}
/* 구마씨 (그림 파일은 build.py가 CHEF, MART 로 넣음) */
const guma=(x,y,h)=>`<image href="${CHEF}" x="${x}" y="${y}" width="${h*.786}" height="${h}"/>`;
const svg=(vb,g,c='',l='')=>`<svg viewBox="${vb}" class="${c}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}>${g}</svg>`;

/* 첫 화면 주방 (1200x800, 좌우로 더 넓게 그려 둠). 조리대 윗면 y=640 */
function homeArt(){
 const o=g=>`<g stroke="#3A1512" stroke-width="3.5" stroke-linejoin="round">${g}</g>`;
 const box=(x,y,w,h,f)=>pa(`M${x} ${y}h${w}v${h}h${-w}Z`,f);
 const jar=(x,c,h=54)=>pa(`M${x} ${462-h}h38q5 0 5 7v${h-7}h-48v${7-h}q0 -7 5 -7Z`,c)+box(x+2,450-h,34,12,'#C4562A');
 let g=box(-1400,0,4000,660,'#FFC72C');
 for(let y=350;y<640;y+=58)g+=ln(`M-1400 ${y}H2600`,'#F3B416',3);
 for(let q=0;q<5;q++)for(let x=-1400+(q%2)*50;x<2600;x+=100)g+=ln(`M${x} ${350+q*58}v58`,'#F3B416',3);
 /* 냉장고, 창문, 선반, 걸이 */
 g+=o(box(-330,330,210,330,'#FFF3D6')+box(-330,330,210,118,'#FFF9E8'))+ln('M-146 380v44M-146 474v70','#C4562A',8);
 g+=o(box(70,370,270,176,'#FFFFFF')+box(84,384,242,148,'#BFE3EE')+pa('M84 500Q150 456 210 490T326 474V532H84Z','#7DB860'))+el(276,416,17,17,'#FFE08A')+ln('M205 384V532','#FFFFFF',9)+o(box(56,546,298,14,'#E98A38'));
 g+=o(pa('M96 546l6 -34h34l6 34Z','#D93A26'))+ln('M119 512q-14 -22 -26 -22M119 512q0 -26 4 -34M119 512q12 -20 26 -20','#3E8E41',7);
 g+=o(jar(862,'#E4512A')+jar(920,'#F7D66B',68)+jar(978,'#5FA544',46)+jar(1036,'#F6E3BC',60)+box(836,462,270,14,'#E98A38')+pa('M862 476v22l22 -22ZM1080 476v22l-22 -22Z','#C96C26'));
 g+=o(box(1210,330,250,230,'#E98A38')+box(1224,344,106,202,'#F6AA5C')+box(1340,344,106,202,'#F6AA5C'))+el(1318,450,5,5,'#7E3A10')+el(1352,450,5,5,'#7E3A10');
 g+=ln('M376 392H474','#7E3A10',8)+ln('M396 392V446M426 392V446M456 392V446','#8E989E',6)+o(pa('M382 444h28q-1 22 -14 23q-13 -1 -14 -23Z','#C9D0D4')+box(415,444,22,30,'#D9752B'))+el(456,460,10,18,'none','stroke="#8E989E" stroke-width="4"');
 /* 구마씨는 조리대 뒤에 */
 g+=guma(487,418,262);
 /* 조리대 */
 g+=o(box(-1400,640,4000,34,'#F6AA5C')+box(-1400,674,4000,140,'#D9752B'))+[-420,-170,80,330,580,830,1080,1330,1580].map(x=>o(box(x,694,220,120,'#E98A38'))+ln(`M${x+90} 716h40`,'#7E3A10',8)).join('');
 /* 냄비와 화구 */
 g+=o(pa('M735 646l14 -14h170l14 14Z','#4B4340'))+spr('t_pot',834,638,186)+el(834,548,64,18,'#C98A3A')+el(834,549,60,15,'#E2A652')+heap([['p_cabbage',3,30],['p_tofu',2,24],['p_scal',2,20]],834,545,44,8);
 g+=[806,836,866].map(x=>`<g class="st">${ln(`M${x} 532q-12 -16 0 -30t0 -30`,'#FFFFFF',9,'opacity=".8"')}</g>`).join('');
 /* 조리대 위 음식 */
 [['white','작은 공기',330,558,.72],['fish','굽기',192,566,.78],['namul','볶기',36,570,.74],['chicory','무치기',925,574,.66],['goguma','찌기',1062,574,.66]].forEach(([id,m,x,y,k])=>{const d=DISH.find(q=>q.id==id);g+=`<g transform="translate(${x} ${y}) scale(${k})">${dish(d.m[m].look||d.look)}</g>`});
 return svg('0 0 1200 800',g,'','햇살이 드는 주방, 조리대 뒤에 선 요리사 구마씨와 갓 만든 음식들')}

/* 일하는 자세 그림(img/w_*): 몸(0)과, 몸에서 이어진 팔(1 멀리, 2 세움, 3 중간 / 무치기는 1 하나). 팔은 몸 뒤에 깔고, 도구를 그린 다음 도구 위로 한 번 더 그림 */
const chef=(x,y,h,flip)=>{const k=h/820;return`<g transform="translate(${flip?x+644*k:x} ${y}) scale(${flip?-k:k} ${k})"><image href="${CHEF}" width="644" height="820"/></g>`};
/* [몸 높이, 팔이 붙은 자리의 위 x,y 아래 x,y] (그림 크기 기준) */
const WK={guma_s:[705,404,362,414,455],potato_s:[498,279,263,284,323],carrot_s:[495,264,272,266,328],onion_s:[499,285,287,287,346],tomato_s:[460,282,241,288,299],broccoli_s:[475,292,292,300,338],corn_s:[485,278,279,274,338],carrot_m:[475,238,289,240,365],onion_m:[472,255,269,256,338],tomato_m:[458,248,265,253,324],broccoli_m:[486,279,307,283,367],corn_m:[435,240,257,243,315],guma_m:[698,372,420,379,518]};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const wim=(n,o='')=>`<use href="#i-w_${n}" width="${IM['w_'+n][0]}" height="${IM['w_'+n][1]}" ${o}/>`;
/* 그림을 번갈아 보이기. vis: 그림마다 때에 따라 보이는지(1/0) */
const flipBook=(gs,vis,t)=>gs.map((g,i)=>`<g opacity="${vis[i][0]}">${t?`<animate attributeName="opacity" calcMode="discrete" values="${vis[i].join(';')}" keyTimes="${t[1]}" dur="${t[0]}s" ${t[2]||''}/>`:''}${g}</g>`).join('');
const spin=(v,cx,cy,t)=>t?`<animateTransform attributeName="transform" type="rotate" values="${v.map(a=>`${a} ${cx} ${cy}`).join(';')}" dur="${t[0]}s" calcMode="spline" keySplines="${v.slice(1).map(()=>'.42 0 .58 1').join(';')}" ${t[2]||''}/>`:'';
const STEP='0;.18;.4;.62;.82',SEE=[[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0]];
/* 도구 속에 잠긴 부분을 가리는 틀. b: 도구 안쪽 [x,y,rx,ry], d: 잠기는 깊이 */
const dip=(id,[x,y,rx,ry],d)=>`<clipPath id="${id}"><path d="M-900 -300H1800V${y-ry*.2}H${x+rx}Q${x} ${y+ry*d*2} ${x-rx} ${y-ry*.2}H-900Z"/></clipPath>`;
/* who: 캐릭터, k: 's' 젓기 'm' 무치기, (x,y): 그림 왼쪽 위, h: 몸 높이, flip: 왼쪽을 봄, b: 도구 안쪽, t: [초, 시각, 반복] 또는 없음 → [도구 뒤, 도구 앞] */
let wkN=0;
function worker(who,k,x,y,h,flip,b,t){const w=WK[who+'_'+k],s=h/w[0],id='wk'+(++wkN),X0=flip?x+IM[`w_${who}_${k}0`][0]*s:x,at=`transform="translate(${X0} ${y}) scale(${flip?-s:s} ${s})"`,px=x+w[1]*s*.45,
  lean=g=>`<g>${spin([0,flip?-3:3,0],px,y+h,t)}<g ${at}>${g}</g></g>`,
  jx=(w[1]+w[3])/2,jy=(w[2]+w[4])/2,
  arm=n=>k=='m'?`<g transform="rotate(${who=='guma'?2:13} ${jx} ${jy})"><g>${spin([0,-11,3,-9,0],jx,jy,t)}${wim(who+'_m1')}</g></g>`:flipBook([2,3,1].map(i=>wim(`${who}_${n}${i}`)),SEE,t),
  cut=`<clipPath id="${id}c"><path d="M${w[1]+3} -200V${w[2]}L${w[3]+3} ${w[4]}V1200H1200V-200Z"/></clipPath>`;
 return[lean(arm('s')+wim(who+'_'+k+'0')),`<defs>${k=='s'?dip(id+'d',b,.48):''}${cut}</defs><g ${k=='s'?`clip-path="url(#${id}d)"`:''}>${lean(`<g clip-path="url(#${id}c)">${arm(who=='guma'?'h':'s')}</g>`)}</g>`]}
/* 정면에서 씻기·썰기: 그림 두 장을 번갈아 보이고, 조리대 앞으로 나온 팔은 재료 위에 다시 그림. FA: 팔 테두리 */
const FA={rinse:[342,82,350/857,[['0,480 0,600 20,625 45,655 105,670 140,667 175,655 196,630 194,595 175,578 150,560 150,480','576,480 576,610 555,640 540,655 500,670 440,662 405,660 382,630 382,600 400,583 430,580 440,570 490,560 490,480'],['0,480 0,600 20,625 45,652 90,662 125,652 150,632 172,622 188,590 185,555 165,543 140,540 110,550 110,480','576,480 576,610 555,635 530,652 500,677 460,686 400,674 380,645 382,605 410,592 430,590 440,575 490,560 490,480']]],
 cut:[330,80,.47,[['0,420 36,440 48,470 62,495 77,520 88,525 93,545 100,565 100,588 92,606 70,617 48,610 32,592 15,580 5,555 0,540','502,440 502,500 480,542 458,557 445,568 428,576 420,576 395,583 370,579 355,569 330,569 320,568 318,583 230,589 180,586 150,577 128,563 123,550 180,546 325,541 352,536 359,515 378,502 383,487 400,480 418,468 440,440 460,418'],['0,420 36,440 48,470 62,495 77,520 88,525 93,545 100,565 100,588 92,606 70,617 48,610 32,592 15,580 5,555 0,540','502,440 502,530 486,560 484,582 470,599 455,599 440,607 415,615 395,613 378,607 348,606 347,621 270,626 210,626 180,619 160,607 152,593 270,582 350,577 376,574 377,560 389,540 398,522 415,510 420,490 432,470 445,440 460,418']]]};
function front(k,t){const[x,y,s,P]=FA[k],[w,h]=IM[`w_${k}1`],W=k=='rinse'?580:502,H=k=='rinse'?860:716,im=i=>`<use href="#i-w_${k}${i+1}" width="${W}" height="${H}"/>`,g=q=>`<g transform="translate(${x} ${y}) scale(${s})">${flipBook([0,1].map(q),[[1,0,1,0,1],[0,1,0,1,0]],t)}</g>`;
 return[g(im),`<defs>${P.map((p,i)=>`<clipPath id="fa${k}${i}">${p.map(q=>`<polygon points="${q}"/>`).join('')}</clipPath>`).join('')}</defs>`+g(i=>`<g clip-path="url(#fa${k}${i})">${im(i)}</g>`)]}
/* 대결 때는 상대 자리를 위해 우리 조리대 받침을 좁힘 */
const narrow=g=>S.duel?`<g transform="translate(76) scale(.83 1)">${g}</g>`:g;
/* 대결 상대가 옆에서 요리하는 모습. 요리: [도구, 국물 색, 조각들] */
const RCOOK={potato:[['pot','#F3E2B0',['p_potato',5,30]],['pan','',['p_potato',6,30]],['pan','',['p_potato',4,38]]],carrot:[['bowl','',['p_carrot',7,34]],['pot','#FBF3E0',['p_carrot',4,30]],['bowl','#F2C98A',['p_carrot',3,30]]],onion:[['pot','#D9A35A',['p_onion',5,30]],['bowl','#7A4A22',['p_onion',5,32]],['fryer','',['p_onion',5,30]]],tomato:[['pan','',['p_noodle',3,44],['p_tomato',4,28]],['bowl','',['p_lettuce',4,34],['p_tomato',4,28]],['pot','#E8743A',['p_tomato',4,28],['p_scal',2,20]]],broccoli:[['pot','#A9C77A',['p_button',3,28],['p_scal',2,20]],['bowl','',['p_spinach',6,34]],['pan','',['p_chickC',4,38]]],corn:[['bowl','',['p_lettuce',4,34],['grain',26,1.3,'#F6C928']],['pot','#FBF3E0',['grain',40,1.3,'#F6C928']],['pan','#F9E08A',['grain',40,1.4,'#F6B91C']]]};
const RVS={pan:[790,372,176,.364,.52,.29,.2],pot:[764,372,150,.5,.36,.375,.17],fryer:[764,372,164,.488,.4,.35,.18],bowl:[764,380,158,.493,.35,.375,.17]};
function rivalCook(k,ci){const m=ci>>1,[t,liq,...ps]=RCOOK[k][m],[x,y,w,a,b,c,d]=RVS[t],[iw,ih]=IM['t_'+t],h=w*ih/iw,bx=x-w/2+a*w,by=y-h+b*h,rx=c*w,ry=d*h,bowl=t=='bowl',
  q=bowl?'m':'s',wd=IM[`w_${k}_${q}0`][0]*294/WK[k+'_'+q][0],W=worker(k,q,bx+(bowl?-34:-24),42,294,1,[bx,by,rx,ry],calm()?0:[1.4,STEP,`begin="-${(performance.now()/1000%1.4).toFixed(2)}s" repeatCount="indefinite"`]);
 return{back:W[0],
  front:(bowl?ink(pa('M692 362H836L850 386H678Z','#EBC588')+pa('M678 386H850V395H678Z','#B9823F'),3):ink(pa('M694 366H834L850 392H678Z','#5B514D')+pa('M678 392H850V403H678Z','#3A3230'),3)+[-36,-12,12,36].map(q=>pa(`M${764+q-8} 382Q${764+q-9} 372 ${764+q} 364Q${764+q+9} 372 ${764+q+8} 382Z`,'#F0641E')).join('')+ln('M716 372H812','#1C1614',6))
   +spr('t_'+t,x,y,w)+(liq?el(bx,by,rx,ry,liq,'stroke="#3A1512" stroke-width="1.5" stroke-opacity=".35"'):'')+heap(ps,bx,by-2,rx*.72,ry*.6,4)+W[1]
   +(bowl?'':[742,784].map(q=>`<g class="st">${ln(`M${q} ${by-40}q-9 -12 0 -22t0 -22`,'#FFFFFF',7,'opacity=".7"')}</g>`).join(''))
   +ink(pa('M676 408H916Q924 408 924 416V430Q924 438 916 438H676Q668 438 668 430V416Q668 408 676 408Z','#FFF3D6'),2.5)+`<text x="796" y="430" text-anchor="middle" font-size="18" font-weight="700" fill="#4A2412">${RIVAL[k].n}: ${RIVAL[k].menu[m]}</text>`}}

/* 과일 씻기와 썰기 (주방 장면 좌표) */
function rinseArt(sp,arms){
 let g=ink(pa('M262 344H638L676 424H224Z','#8E989E')+pa('M276 350H624L656 418H244Z','#C9D0D4'))+pa('M276 352H624L630 362H270Z','#A9B3B8')+el(460,402,52,8,'#BFE3EE')+el(460,402,20,3.5,'#6E787E');
 g+=ln('M460 312V402','#A9DCEC',15)+ln('M456 314V400','#E4F5FA',4);
 g+=`<g class="${arms[2]?'rub':''}">${spr(vkey(sp),460,384,96,88)}</g>`+arms[1];
 const tap='M578 340V312Q578 280 519 280Q460 280 460 302';g+=ink(pa('M552 338h52v10h-52Z','#6E787E'))+ln('M588 326H612','#3A1512',16)+ln('M588 326H612','#8E989E',9)+ln(tap,'#3A1512',27)+ln(tap,'#8E989E',20)+ln('M574 334V312Q574 285 519 285Q466 285 464 297','#DDE3E6',6)+ink(pa('M446 298h28v12h-28Z','#6E787E')+el(616,326,9,9,'#D93A26'));
 return g+pa('M453 312H467V322Q484 326 490 344Q478 332 460 332Q442 332 430 344Q436 326 453 322Z','#CDEDF6','opacity=".72"')+[[424,372],[498,388],[414,396],[488,402]].map(([x,y])=>el(x,y,3.5,5.5,'#CDEDF6')).join('')}
function cutArt(sp,n,arms){const k=VN[sp],w=a=>a.map(([x,y,q])=>spc('p_'+k,x,y,64,q)).join(''),half=x=>spr(k+'H',x,382,92);
 let g=el(450,404,270,8,'#7A3410','opacity=".3"')+narrow(ink(pa('M210 350H690L720 394H180Z','#EBC588')+pa('M180 394H720V408H180Z','#B9823F'))+ln('M240 362H660M226 382H676','#DDB06C',2));
 g+=n==0?el(400,378,50,7,'#9A6A30','opacity=".5"')+spr('v_'+k,400,384,112,96):n==1?half(384)+half(474):n==2?half(384)+w([[462,346,-12],[504,358,10],[456,374,4]]):w([[366,344,-14],[430,340,8],[492,344,-6],[396,374,6],[458,376,-10],[518,374,12]]);
 return g+arms[1]}
/* 구마씨가 먹는 장면. 몸(w_eat0), 몸에서 이어진 팔(w_eat1 배, 2 가슴, 3 목, 4 턱, 5 입 높이), 숟가락(w_eats). 좌표는 구마씨 원본 그림(644x820) 기준 */
const SKIN='#904459',INK='#2B1218';
const eatScene=(food)=>{const tb=pa('M-3000 318H4000V402H-3000Z','#D8742A')+pa('M-3000 318H4000V328H-3000Z','#F0A258');
 return`<svg class="eat" viewBox="100 0 560 400" role="img" aria-label="밥상에 앉아 음식을 맛있게 먹는 구마씨"><defs><clipPath id="eTb"><path d="M-400 -100H1200V648H-400Z"/></clipPath><clipPath id="eSc"><path d="M-900 -900H99V486Q150 512 215 534L900 560V1200H-900Z"/></clipPath></defs>
 <g transform="translate(223 2) scale(.488)">${wim('eat0','x="-60"')}<g id="eFace"></g></g>${tb}<g id="eDish">${food}</g><g id="eArm" transform="translate(223 2) scale(.488)"></g></svg>`};
/* m: 입 벌림 0~1, chew: 씹는 정도 -1~1 또는 null, joy: 웃는 눈 */
function eatFace(m,chew,joy){let g='';
 if(joy)g+=[[231,328],[429,328]].map(([x,y])=>`<rect x="${x-54}" y="${y-29}" width="108" height="58" rx="14" fill="${SKIN}"/>`+ln(`M${x-36} ${y+12}Q${x} ${y-30} ${x+36} ${y+12}`,'#1F2A5C',13)).join('');
 if(m>.05||chew!=null||joy)g+=el(326,448,68,47,SKIN);
 if(m>.05)g+=el(326,446,30+8*m,8+28*m,INK)+el(326,446,25+8*m,4+27*m,'#7E3A24')+el(326,446,17+8*m,1+20*m,'#4A1018')+el(326,449+13*m,12+5*m,8*m,'#D9626A');
 else if(chew!=null){const q=chew*5;g+=[[226,1],[426,-1]].map(([x,s])=>el(x,432+q*.5,36+q,31,'#A0506A')+ln(`M${x-s*28} ${418+q}q${-s*9} 16 ${s*3} 32`,INK,4)).join('')+pa(`M292 ${444+q}Q326 ${424+q} 360 ${444+q}Q326 ${470-q} 292 ${444+q}Z`,'#7E3A24',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+ln(`M296 ${445+q}Q326 ${452+q} 356 ${445+q}`,INK,4)}
 else if(joy)g+=pa('M280 432Q326 448 372 432Q360 482 326 482Q292 482 280 432Z','#7E3A24',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+pa('M296 442Q326 451 356 442Q348 468 326 468Q304 468 296 442Z','#D9626A');
 return g}
/* up: 0 그릇 ~ 1 입, tx,ty: 숟가락(젓가락) 끝이 향하는 곳, bit: 집은 음식. 팔은 그림 세 장을 바꿔 가며 조금씩 옮기고, 도구는 늘 곧은 채 손에서 돌아감 */
/* 팔 다섯 자세(배, 가슴, 목, 턱, 입)의 손 위치. 손이 이 점들을 잇는 길을 따라가고, 가장 가까운 자세의 그림을 씀 */
const EH=[[114,672],[130,574],[85,509],[99,455],[93,434]];
function eatArm(up,tx,ty,stick,bit){const Y=672-238*Math.max(0,Math.min(1,up)),i=Math.max(0,EH.findIndex((p,j)=>j&&Y>=p[1])-1),[p,q]=[EH[i],EH[i+1]],X=p[0]+(q[0]-p[0])*(p[1]-Y)/(p[1]-q[1]),n=Y>(p[1]+q[1])/2?i:i+1,[hx,hy]=EH[n],x=(X-hx)*.6+(n==4?8:0),y=Y-hy,r=Math.atan2(ty-hy-y,tx-hx-x)*180/Math.PI,L=208;
 return`<g transform="translate(${x} ${y})"><g transform="rotate(${r} ${hx} ${hy})">${stick?[INK,'#D9A05E'].map((c,i)=>ln(`M${hx-28} ${hy-7}L${hx+L+6} ${hy-3}M${hx-28} ${hy+9}L${hx+L+6} ${hy+5}`,c,i?6:12)).join(''):`<use href="#i-w_eats" x="${hx+22}" y="${hy-29}" width="${L+20}" height="58"/>`}
 ${bit?`<g transform="translate(${hx+L-(stick?0:22)} ${hy-(stick?0:6)}) rotate(${-r})">${bit}</g>`:''}</g></g><g clip-path="url(#${n>1?'eTb':'eSc'})"><g transform="${n?`translate(${x} ${y})`:`translate(${x} 485) scale(1 ${(Y-485)/187}) translate(0 -485)`}">${wim('eat'+(n+1),'x="-60" y="380"')}</g></g>${el(hx+x,Y,41,43.5,'#904459','stroke="#1E0A10" stroke-width="5"')}`}
const EB={bibim:'spinach',tteokguk:'tteok',spag:'noodle',omu:'yolk',udon:'noodle',inari:'yubu',oyako:'chickC',jjajang:'noodle',fried:'yolk',cabsoup:'cabbage',musoup:'mu',kimsoup:'kimchi',pyosoup:'shiitake',cream:'button',miso:'tofu',fish:'mackC',pork:'porkC',dak:'chickC',egg:'butter',tofu:'tofuC',hamburg:'pattyC',cutlet:'cutC',tangsu:'crisp',mapa:'tofu',tomegg:'tomato',namul:'dora',spin:'spinach',pyogo:'shiitake',lotus:'lotus',salad:'lettuce',kimchi:'kimchi',chicory:'chicory',gim:'gim',fishcake:'fishcake',japchae:'dangmyeon',pear:'pear',apple:'apple',yogurt:'acube',goguma:'gcoin'};
const eatBit=l=>l.v=='rice'?pa('M-27 4Q-24 -24 0 -25Q24 -24 27 4Q0 12 -27 4Z',l.p,'stroke="#3A1512" stroke-width="4"')+[[-10,-8],[4,-14],[12,-4],[-2,-2]].map(([x,y])=>el(x,y,5,2.4,dk(l.p,.15))).join(''):spc('p_'+(l.k=='d_gogumaT'?'mattang':l.k=='d_fishT'?'crisp':l.k=='d_pyogoJ'?'jeon':EB[l.id]),0,-6,58);
/* 우리 학교 텃밭 (900x440). beds: [작물, 자란 정도 0~4, 심었는지], ev: 지금 생긴 일 */
const GN={cabbage:'cabbage',radish:'radish',lettuce:'lettuce',chicory:'chicory',spinach:'spinach',sweetpotato:'goguma'};
function plantArt(k,st,ev){const n=GN[k],f=ev=='dry'?'filter="url(#f-dry)"':ev=='food'||ev=='shade'?'filter="url(#f-pale)"':'';
 if(st==0)return GROW[k].how=='씨앗'?spr('g_seeds',0,2,26):GROW[k].how=='줄기'?spr('g_slip',0,4,38,40):spr('g_'+n+'1',0,4,34,32);
 const g=st<3?spr('g_'+n+'1',0,5,28+st*13,26+st*13,f):spr('g_'+n+'2',0,8,k=='sweetpotato'?92:st<4?62:72,st<4?58:68,f);
 return ev=='dry'?`<g transform="translate(0 4) scale(1.08 .72) translate(0 -4)">${g}</g>`:g}
function gardenArt(beds,ev,did){const n=beds.length,nar=innerWidth<700,gap=n==4?8:18,R=nar?[138,762]:[172,884],W=Math.min(n==1?440:320,(R[1]-R[0]-gap*(n-1))/n),x0=(R[0]+R[1]-W*n-gap*(n-1))/2;
 let g=pa('M-900 0H1800V270H-900Z','#BFE6F2')+el(760,70,38,38,'#FFD23F')+[[120,60],[520,44],[980,80],[-300,70]].map(([x,y])=>el(x,y,46,17,'#FFFFFF')+el(x+26,y-12,30,17,'#FFFFFF')).join('');
 g+=pa('M-900 210Q-300 150 200 200T1000 185T1800 200V300H-900Z','#A9D18E');
 g+=ink(pa('M560 96H850V222H560Z','#F6E3BC')+pa('M548 82H862V100H548Z','#D9643A')+[580,634,688,742,796].map(x=>pa(`M${x} 116h36v30h-36ZM${x} 162h36v30h-36Z`,'#8FC7DC')).join(''),3);
 g+=ln('M-900 230H1800M-900 254H1800','#3A1512',11)+ln('M-900 230H1800M-900 254H1800','#EBD9B0',6)+ink([...Array(46)].map((_,i)=>pa(`M${-880+i*58} 214l9 -10l9 10v58h-18Z`,'#FFF3D6')).join(''),2.5);
 g+=pa('M-900 264H1800V440H-900Z','#8FBF5A')+pa('M-900 264H1800V274H-900Z','#7DB04C')+guma(...(nar?[150,96,236]:[10,120,230]));
 beds.forEach(([k,st,ok],i)=>{const x=x0+i*(W+gap),dr=ev=='dry';g+=el(x+W/2,406,W/2+6,12,'#5E8A38')+ink(pa(`M${x+14} 330H${x+W-14}L${x+W} 396Q${x+W/2} 412 ${x} 396Z`,dr?'#B98A58':'#7E4A24'))+pa(`M${x+14} 330H${x+W-14}L${x+W-10} 350H${x+10}Z`,dr?'#CDA170':'#96602F')+(dr?ln(`M${x+40} 372l16 -12l12 14l18 -10M${x+W-80} 378l14 -14l16 10l12 -10`,'#8E6338',3):ln(`M${x+24} 368H${x+W-24}M${x+18} 384H${x+W-18}`,'#6B3C1B',3));
  const cnt=W>400?5:W>300?4:W>190?3:2;if(ok)for(let j=0;j<cnt;j++){const px=x+W*(j+.5)/cnt;g+=`<g transform="translate(${px} ${j%2?372:362})">${plantArt(k,st,ev)}</g>`;
   if(ev=='weed')g+=[-26,28].map(a=>spr('g_weed',px+a,j%2?394:388,34,40)).join('');
   if(ev=='bug')g+=spr('g_bug',px-4,356-st*6,34)}
  g+=pa(`M${x+W/2-34} 398h68v24h-68Z`,'#FFF3D6','stroke="#7E3A10" stroke-width="3"')+`<text x="${x+W/2}" y="416" text-anchor="middle" font-size="16" font-weight="700" fill="#3A1D0A">${GROW[k].n}</text>`});
 if(ev=='shade')g+=pa('M170 250L910 236L940 300L150 316Z','#5E6B52','opacity=".9"')+pa('M150 316L940 300L960 440H140Z','#1E2A18','opacity=".34"')+ln('M172 252V420M912 238V420','#7E3A10',8);
 if(did=='dry')g+=`<g class="rain">${[...Array(26)].map((_,i)=>ln(`M${200+i*27} ${286+i*37%50}v14`,'#4FA9CE',4)).join('')}</g>`;
 if(did)g+=[[300,300],[520,286],[740,304]].map(([x,y])=>pa(`M${x} ${y-13}L${x+4} ${y-4}L${x+13} ${y}L${x+4} ${y+4}L${x} ${y+13}L${x-4} ${y+4}L${x-13} ${y}L${x-4} ${y-4}Z`,'#FFF3B0')).join('');
 return svg('0 0 900 440',g).replace('<svg','<svg preserveAspectRatio="xMidYMax slice"')}
/* 돌보기 도구 (120x100) */
const FTOOL={물뿌리개:'can',호미:'homi','벌레잡이 집게':'tongs','가림막 걷기':'shade',퇴비:'compost',씨앗:'seed',모종:'pot',줄기:'slip'};
const ftool=k=>svg('0 0 120 100',sh(34)+spr('g_'+FTOOL[k],60,96,104,90)+(k=='씨앗'?spr('g_seeds',60,62,24):k=='가림막 걷기'?ink(el(99,18,11,11,'#FFD23F'),2.5)+[0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a} 99 18)">${ln('M99 3v-3','#F2A02B',4)}</g>`).join(''):''));
/* 대결 상대 (200x240, 발 y=232). mood: smile, win, sad */
const rival=(k,mood='smile')=>el(100,230,62,7,'#7A3410','opacity=".28"')+spr(`rv_${k}_${mood}`,100,233,214,230);
/* 대결 무대. r: 'win' 우리 승, 'lose', 'draw' */
function stageArt(k,r){let g=pa('M-900 0H1800V440H-900Z','#FFC72C')+[-4,-3,-2,-1,0,1,2,3,4].map(a=>pa(`M450 330L${450+a*230-60} -40H${450+a*230+60}Z`,'#FFD75E')).join('');
 g+=ln('M-900 4Q-450 56 0 4Q450 56 900 4Q1350 56 1800 4','#7E3A10',3)+[...Array(34)].map((_,i)=>{const x=-880+i*80,u=((x+900)%900)/900,y=4+104*u*(1-u);return pa(`M${x-15} ${y}h30l-15 26Z`,['#D93A26','#FFFFFF','#3E8E41'][i%3])}).join('');
 g+=pa('M-900 352H1800V440H-900Z','#C4622A')+pa('M-900 352H1800V362H-900Z','#E98A38');
 g+=el(262,362,150,12,'#8A3F18','opacity=".5"')+el(650,362,150,12,'#8A3F18','opacity=".5"');
 g+=guma(150,86,276)+`<g transform=\"translate(526 82) scale(1.2)\">${rival(k,r=='lose'?'win':r=='win'?'smile':'win')}</g>`;
 g+=r=='draw'?'':(x=>pa(`M${x-24} 34L${x-28} 4L${x-12} 18L${x} -4L${x+12} 18L${x+28} 4L${x+24} 34Z`,'#F6A21C','stroke="#7E3A10" stroke-width="4" stroke-linejoin="round"')+el(x,24,4,4,'#D93A26'))(r=='win'?258:646).replace(/^/,'<g transform="translate(0 46)">')+'</g>';
 return svg('0 0 900 440',g,'','구마씨와 '+RIVAL[k].n+'의 요리 대결 무대').replace('<svg','<svg preserveAspectRatio="xMidYMax slice"')}
