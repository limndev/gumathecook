/* 그림: 모두 SVG 문자열을 돌려주는 함수 */
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.25)=>mix(c,'#4A1E08',t),lt=(c,t=.4)=>mix(c,'#FFFFFF',t);
const el=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const pa=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(d,c,w=2,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
/* 음식 조각 */
function piece(s,x,y,c,k=1,r=0){
 const d=dk(c),l=lt(c);let g='';
 if(s=='chunk'||s=='meat')g=pa('M-13 -3Q-10 -9 0 -8Q12 -9 14 -1Q13 7 2 8Q-11 8 -13 -3Z',d)+pa('M-13 -4Q-10 -10 0 -9Q12 -10 14 -2Q12 4 2 4Q-11 5 -13 -4Z',c)+ln('M-7 -4Q0 -6 7 -4',l,2);
 else if(s=='strip')g=ln('M-14 3Q-3 -5 14 1',d,6)+ln('M-14 2Q-3 -6 14 0',c,4.6);
 else if(s=='leaf')g=pa('M-16 3Q-10 -11 3 -9Q17 -8 16 2Q8 10 -3 7Q-10 9 -16 3Z',d)+pa('M-16 1Q-10 -12 3 -10Q17 -9 16 0Q8 7 -3 5Q-10 7 -16 1Z',c)+ln('M-12 1Q0 -3 12 -3',l,2);
 else if(s=='cube')g=pa('M-12 -4L-1 -9L12 -5L12 5L1 10L-12 5Z',d)+pa('M-12 -4L-1 -9L12 -5L1 0Z',l)+pa('M-12 -4L1 0L1 10L-12 5Z',c);
 else if(s=='ring')g=el(0,2,17,10,d)+el(0,0,17,10,c)+[0,1,2,3,4,5].map(i=>el(9*Math.cos(i*1.05),5*Math.sin(i*1.05),2.7,1.7,dk(c,.5))).join('')+el(0,0,2,1.4,dk(c,.5));
 else if(s=='coin')g=pa('M-16 0V6Q0 18 16 6V0Z','#9C3357')+el(0,0,16,9,'#B4436B')+el(0,0,13.5,7,c)+el(-3,-1,5,2,l);
 else if(s=='fillet')g=pa('M-46 4Q-30 -16 6 -13Q34 -10 48 0Q32 14 2 13Q-32 14 -46 4Z',dk(c,.4))+pa('M-46 1Q-30 -19 6 -16Q34 -13 48 -3Q32 9 2 9Q-32 11 -46 1Z',c)+ln('M-24 -8L-14 5M-6 -11L4 6M14 -10L23 4',dk(c,.45),3)+ln('M-34 -5Q0 -17 34 -8',l,2);
 else if(s=='crisp')g=pa('M-16 2Q-18 -8 -7 -9Q-1 -14 6 -9Q18 -10 16 0Q19 8 8 8Q0 13 -7 8Q-17 10 -16 2Z',d)+pa('M-16 -1Q-17 -10 -7 -11Q-1 -16 6 -11Q17 -12 15 -2Q16 4 7 4Q0 8 -7 4Q-16 7 -16 -1Z',c)+el(-5,-5,3,1.6,l)+el(6,-6,2.4,1.4,l)+el(1,0,2.4,1.3,l);
 else if(s=='wedge')g=pa('M-19 -4Q0 -15 19 -4Q12 13 0 13Q-12 13 -19 -4Z',c)+pa('M-14 -3Q0 -10 14 -3Q8 6 0 6Q-8 6 -14 -3Z',mix(c,'#FFF8DC',.75));
 else if(s=='shroom')g=pa('M-4 -1Q-5 9 -3 11H4Q5 8 4 -1Z','#F3E0C0')+pa('M-15 1Q-14 -12 0 -12Q14 -12 15 1Q8 5 0 3Q-8 5 -15 1Z',c)+ln('M-7 -6L6 -6M0 -10L0 -2','#F3E0C0',2.4);
 else if(s=='sheet')g=pa('M-20 0L2 -10L21 -1L-1 10Z',dk(c,.5))+pa('M-20 -2L2 -12L21 -3L-1 8Z',c)+ln('M-10 -2L4 -8M-4 3L12 -4',lt(c,.18),1.6);
 else if(s=='roll')g=pa('M-12 -6V8Q0 17 12 8V-6Z',d)+el(0,-6,12,8,c)+ln('M7 -6Q6 -10 0 -10Q-7 -10 -7 -6Q-6 -2 0 -2Q3 -3 2 -6',dk(c,.35),1.8)+el(-3,-8,1.3,.9,'#4F9A3C')+el(4,-4,1.3,.9,'#EE7A28');
 else if(s=='noodle')g=[-7,-3.5,0,3.5,7].map((q,i)=>{const e=`M-19 ${q+2}C-10 ${q-9-i%2*3} 2 ${q+9} 10 ${q-2}S19 ${q-4+i} 20 ${q+3}`;return ln(e,d,4.4)+ln(e,i%2?c:l,2.8)}).join('');
 else if(s=='ovalet')g=el(0,2,15,8,dk(c,.22))+el(0,0,15,8,c)+el(-4,-2,5,2,'#FFFFFF');
 else if(s=='inari')g=pa('M-18 7Q-17 -13 0 -14Q17 -13 18 7Q0 15 -18 7Z',d)+pa('M-18 4Q-17 -14 0 -15Q17 -14 18 4Q0 11 -18 4Z',c)+el(0,-9,10,4.5,'#FFFDF4')+el(-3,-10,2.4,1.2,'#E8DCC0')+el(4,-8,2.4,1.2,'#E8DCC0')+ln('M-12 1Q0 6 12 1',l,1.8);
 else if(s=='jeon')g=el(0,2,18,10,d)+el(0,0,18,10,c)+pa('M-9 1Q-9 -6 0 -6Q9 -6 9 1Q0 4 -9 1Z','#8A5630')+ln('M-4 -3L4 -3','#F3E0C0',1.8);
 else if(s=='patty')g=el(0,6,43,20,dk(c,.45))+el(0,0,43,20,c)+el(-14,-8,12,4,l,'opacity=".6"')+pa('M-30 -3Q-20 -15 0 -13Q26 -14 32 -2Q34 8 26 9Q22 2 14 6Q10 15 4 8Q-4 4 -12 8Q-20 13 -22 4Q-32 6 -30 -3Z',mix(c,'#D3381C',.6))+el(-6,-7,8,2.4,'#F08A6A','opacity=".7"');
 else if(s=='katsu')g=[-34,-17,0,17,34].map((x,i)=>{const h=i==0||i==4?13:17;return `<g transform="translate(${x} 0) skewX(-12)">`+pa(`M-7.5 ${-h}h15v${h*2}q-8 4 -15 0Z`,dk(c,.35))+pa(`M-7.5 ${-h-3}h15v${h*2}q-8 4 -15 0Z`,c)+pa(`M4 ${-h-2}h3.5v${h*2-2}h-3.5Z`,'#F6E3CC')+el(-3,-6,2,1.4,l)+el(-2,3,2,1.4,dk(c))+'</g>'}).join('')+ln('M-38 -4Q-20 -12 -4 -3T34 -5','#6B2A12',5);
 else if(s=='omelet')g=pa('M-50 10Q-48 -28 0 -30Q48 -28 50 10Q0 26 -50 10Z',dk(c,.3))+pa('M-50 6Q-48 -30 0 -32Q48 -30 50 6Q0 20 -50 6Z',c)+pa('M-36 -8Q-20 -25 4 -25Q-18 -18 -28 -4Z',l)+ln('M-24 -8Q-14 -20 -6 -8T12 -9T30 -10','#C9281C',7);
 else if(s=='yolk')g=pa('M-23 1Q-22 -11 -8 -10Q2 -16 12 -10Q26 -8 23 3Q18 13 4 11Q-14 14 -23 1Z','#FFFFFF')+el(0,-1,9,6.5,dk(c,.2))+el(0,-2.5,9,6.5,c)+el(-3,-5,2.6,1.5,'#FFF0B8');
 else if(s=='grain')g=el(0,1,5,2.6,dk(c,.18))+el(0,0,5,2.6,c);
 else g=el(0,1,3.4,2.4,d)+el(0,0,3.4,2.4,c);
 return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${k})">${g}</g>`}
/* 타원 안에 조각 모아 담기 */
const BIG={omelet:4,patty:4,katsu:4};
function heap(ps,cx,cy,rx,ry,up=0){
 const a=[];let i=0;const tot=ps.reduce((s,p)=>s+p[2],0);
 ps.forEach(([s,c,n,k=1],j)=>{for(let q=0;q<n;q++,i++){
  if(BIG[s]){a.push([cy+BIG[s],piece(s,cx+(tot>8?-4:0),cy-2,c,k,0)]);continue}
  const top=s=='dot',f=n==1&&!top?0:Math.sqrt((q+.5)/n)*(top?.8:.86),t=q*2.4+j*1.3;
  const x=cx+(n==1&&tot>2?rx*.72:f*rx*Math.cos(t)),y=cy+(n==1&&tot>2?ry*.45:f*ry*Math.sin(t))-up*(1-f);
  a.push([y+(top?60:0)+j*4,piece(s,x,y,c,k,s=='fillet'?(q%2?-8:6):((q*47+j*31)%50)-25)])}});
 return a.sort((p,q)=>p[0]-q[0]).map(v=>v[1]).join('')}
/* 완성 음식 (200x150, 바닥 y=140) */
function dish(look,tint){
 if(!look)return'';let p=typeof look.p=='string'?look.p:look.p.map(a=>a.slice());if(tint&&p[0])p[0][1]=tint;
 let g='';const v=look.v;
 if(v=='rice'||v=='bowl'){
  g+=el(100,137,52,9,'#7A3410','opacity=".28"');
  g+=pa('M32 66Q36 124 74 134H126Q164 124 168 66Z','#E9DDCB')+pa('M32 66Q36 124 74 134H92Q56 118 50 66Z','#FFFFFF')+ln('M38 92Q100 116 162 92',v=='rice'?'#3E8E41':'#D93A26',4);
  g+=el(100,66,68,25,'#FFFFFF')+el(100,67,61,20.5,'#D9C9B2');
  if(v=='rice')g+=`<g transform="translate(0 66) scale(1 ${look.s||1}) translate(0 -66)">`+pa('M41 66Q46 26 100 24Q154 26 159 66Q140 78 100 78Q60 78 41 66Z',dk(p,.1))+pa('M41 64Q46 26 100 24Q154 26 157 62Q126 76 96 72Q58 74 41 64Z',p)+[...Array(26)].map((_,i)=>{const t=i*2.4,f=Math.sqrt((i+.5)/26);return el((100+f*48*Math.cos(t)).toFixed(1),(53+f*20*Math.sin(t)).toFixed(1),4.4,2.1,i%2?lt(p,.7):dk(p,.12),`transform="rotate(${i*37%80-40} ${(100+f*48*Math.cos(t)).toFixed(1)} ${(53+f*20*Math.sin(t)).toFixed(1)})"`)}).join('')+'</g>';
  else g+=el(100,69,58,18,look.l)+el(84,63,26,5,lt(look.l,.4),'opacity=".6"')+heap(p,100,68,44,11);
 }else{
  const sm=v=='small',rx=sm?72:92,ry=sm?31:39,cy=sm?100:94;
  g+=el(100,cy+ry*.45+8,rx*.86,ry*.8,'#7A3410','opacity=".28"')+el(100,cy+5,rx,ry,'#D8C7AE')+el(100,cy,rx,ry,'#FFFFFF')+el(100,cy,rx-5,ry-3.5,'none',`stroke="${sm?'#F2A02B':'#E56A1F'}" stroke-width="2.5"`)+el(100,cy+1,rx*.76,ry*.72,'#F4EADB');
  if(look.l)g+=el(100,cy+1,rx*.68,ry*.62,look.l);
  g+=heap(p,100,cy-3,rx*.56,ry*.5,sm?13:17)}
 return g}
/* 텃밭에서 거둘 때만 나오는 상태: small 덜 자람, bug 벌레 먹음 */
const crop=(sp,d)=>d=='small'?sh(24)+`<g transform="translate(60 94) scale(.5) translate(-60 -94)">${SP[sp]('')}</g>`:d=='bug'?SP[sp]('')+[[44,40,5],[70,34,4.5],[60,54,6],[78,58,5],[42,66,4.5]].map(([x,y,q])=>el(x,y,q+1.5,q,'#5A3A1C')+el(x,y+.6,q,q-1.2,'#2E1A0C')).join('')+`<g transform="translate(66 46) rotate(-18)">${[-9,-3,3,9].map((a,i)=>el(a,i%2*-1.5,4.6,4.4,i%2?'#C7DE6A':'#A9C64A')).join('')+el(14,-2,4,4,'#6B4A1C')}</g>`:SP[sp](d);
/* 장보기용 재료 그림 (120x100, 바닥 y=94). d: 상태 */
const LEAFY={wilt:'#B9A548',spot:'#6FA843'};
const spots=(pts,c='#4B2A17')=>pts.map(([x,y,r=4])=>el(x,y,r,r*.75,c,'opacity=".85"')).join('');
const wr=(x,y,w,h)=>[0,1,2,3].map(i=>ln(`M${x+w*i/4} ${y+(i%2)*h*.4}q${w*.1} ${h*.2} 0 ${h*.45}`,'#5A2D12',1.6,'opacity=".7"')).join('');
const sh=(w=44,x=60)=>el(x,94,w,5,'#7A3410','opacity=".25"');
function round(c,d,o={}){let k=d=='wilt'?mix(c,'#8A6A45',.4):c,w=o.w||34,h=o.h||32,y=92-h;
 return sh(w)+el(60,y,w,h,dk(k,.25))+el(57,y-2,w-4,h-4,k)+(d=='wilt'?wr(34,y-14,54,34):el(47,y-13,9,6,lt(k,.75),'opacity=".8"'))+(o.x||'')+(d=='spot'?el(76,y+6,13,11,'#7B4A22')+el(77,y+7,8,6,'#4E2A12'):'')}
const SP={
 쌀:d=>bag('#E9A21B','쌀',d,'#FFFDF4'),현미:d=>bag('#C9782A','현미',d,'#DDBF86'),
 배추:d=>{const g=d=='wilt'?'#BFAE50':'#79B041',i=d=='wilt'?'#E8DFA0':'#EDF3B4';return sh(40)+(d=='wilt'?pa('M34 58Q8 62 10 92Q30 96 48 90Z','#A8923C')+pa('M86 58Q112 62 110 92Q90 96 72 90Z','#A8923C'):'')+pa('M26 56Q18 26 40 14Q50 2 62 8Q82 4 88 22Q104 34 94 62Q92 94 60 94Q28 94 26 56Z',dk(g,.2))+pa('M34 52Q28 26 46 18Q60 8 76 20Q92 34 86 56Q82 92 60 92Q38 92 34 52Z',g)+pa('M46 60Q42 34 60 26Q78 34 74 60Q72 92 60 92Q48 92 46 60Z',i)+ln('M60 90V44M60 70Q50 60 49 46M60 70Q70 60 71 46','#FFFFFF',4)+(d=='spot'?spots([[38,40,6],[82,48,7],[44,72,5],[78,76,6],[66,18,4]]):'')},
 무:d=>{const w=d=='wilt';return sh(34)+[[-16,6],[0,0],[16,6]].map(([a,b])=>w?ln(`M60 36Q${60+a*1.2} 14 ${60+a*2.6} 40`,'#A59A45',7):ln(`M60 36Q${60+a*.6} 18 ${60+a*1.5} ${4+b}`,'#4F9A3C',8)).join('')+pa('M36 46Q38 30 60 30Q82 30 84 46Q88 78 64 93Q60 96 56 93Q32 78 36 46Z',w?'#D9CDA8':'#F6F6EA')+pa('M36 46Q38 30 60 30Q82 30 84 46Q85 54 83 58Q60 66 37 58Q35 54 36 46Z',w?'#B9B377':'#A9CF6B')+(w?wr(42,52,40,34):'')+(d=='crack'?pa('M58 40L64 56L58 68L63 84L55 70L60 57Z','#6B4A2C'):'')+ln('M46 74h9M66 78h8','#CFCDB5',2)},
 표고버섯:d=>{const m=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+(d=='flat'?pa('M-6 0V26H6V0Z','#CDB48C')+pa('M-34 -2Q-30 -12 0 -12Q30 -12 34 -2L26 3L18 -1L8 5L-4 0L-16 5L-24 0Z','#6A4226')+ln('M-20 -7L-10 -3M4 -9L14 -3','#4B2A17',2):pa('M-7 4Q-8 24 -6 27H7Q9 22 7 4Z','#F3E3C6')+pa('M-26 6Q-26 -22 0 -22Q26 -22 26 6Q12 12 0 10Q-12 12 -26 6Z','#8E5A33')+ln('M-10 -10L10 -10M0 -17V-3M-17 -1L-9 2M12 1L18 -2','#E9CDA0',3)+(d=='spot'?spots([[-12,-6,7],[13,-2,6]],'#23130A'):''))+'</g>';return sh(46)+m(38,58,.95)+m(84,60,.9)+m(60,68,.95)},
 양송이버섯:d=>{const m=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+(d=='flat'?pa('M-8 0V24H8V0Z','#E6D8C0')+el(0,-2,31,13,'#D8C6A8')+el(0,1,26,9,'#4A332A')+[-18,-9,0,9,18].map(a=>ln(`M0 1L${a} ${8-Math.abs(a)*.2}`,'#7A5A4A',1.4)).join('')+el(0,3,8,4,'#E6D8C0'):pa('M-8 6V22Q0 27 8 22V6Z','#E9DCC6')+pa('M-25 8Q-27 -20 0 -21Q27 -20 25 8Q0 16 -25 8Z','#DCCDB2')+pa('M-25 5Q-27 -20 0 -21Q24 -20 21 5Q0 11 -25 5Z','#FBF6EB')+el(-9,-9,7,4,'#FFFFFF')+(d=='spot'?spots([[-10,-4,8],[12,-1,6]],'#8A5A30'):''))+'</g>';return sh(46)+m(36,60,.95)+m(86,60,.95)+m(60,70,1)},
 상추:d=>{const w=d=='wilt',g=w?'#BDB255':'#8CC152';return sh(40)+(w?[-31,-17,0,17,31]:[-34,-18,0,18,34]).map((a,i)=>{const y=w?60+Math.abs(a)*.45:20+Math.abs(a)*.7,x=60+a;return pa(`M60 92Q${x-22} ${y+34} ${x-19} ${y+14}q-5 -9 5 -12q2 -9 12 -6q9 -5 13 4q9 1 6 11Q${x+20} ${y+36} 60 92Z`,i%2?g:dk(g,.14))+ln(`M60 90Q${60+a*.6} ${y+34} ${x} ${y+12}`,'#EEF7D2',3.2)}).join('')+(d=='spot'?spots([[30,44,6],[84,40,7],[60,28,5],[48,62,5]],'#2A2012'):'')},
 시금치:d=>{const w=d=='wilt',g=w?'#A9A046':'#2F7D34';return sh(36)+[-36,-22,-8,8,22,36].map((a,i)=>{const x=60+a*(w?1.35:1.1),y=w?52+Math.abs(a)*.8:16+Math.abs(a)*.7;return ln(`M60 84Q${60+a*.4} 60 ${x} ${y+12}`,w?'#B9AE62':'#8CC46A',4.5)+`<g transform="translate(${x} ${y+8}) rotate(${a*(w?2.4:.8)})">`+pa('M0 -17Q13 -10 13 3Q11 14 0 15Q-11 14 -13 3Q-13 -10 0 -17Z',i%2?g:dk(g,.18))+ln('M0 12V-9M0 4L-6 -2M0 4L6 -2',lt(g,.35),1.6)+'</g>'}).join('')+pa('M52 80H68L64 94H56Z','#C9566A')+(d=='spot'?spots([[34,38,6],[86,40,6],[54,28,5],[70,54,5]],'#1E1A10'):'')},
 닭고기:d=>{const c=d=='dark'?'#B5A184':'#F9CDBB';return sh(50)+pa('M8 46H112L106 92H14Z','#FFFFFF')+pa('M8 46H112L110 56H10Z','#E7DFD6')+(d=='drip'?pa('M14 72H106L104 90H16Z','#B4202A','opacity=".8"')+el(60,74,46,6,'#C93742'):'')+[[36,58,-14],[80,56,12],[58,68,-4]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">`+pa('M-28 2Q-26 -17 -4 -17Q22 -18 27 -2Q24 15 0 15Q-24 15 -28 2Z',dk(c,.2))+pa('M-28 -1Q-26 -18 -4 -18Q22 -19 27 -4Q22 10 0 10Q-22 11 -28 -1Z',c)+ln('M-16 -6Q-2 -12 14 -7M-12 2Q2 -3 16 1',lt(c,.55),2.4)+(d=='dark'?spots([[-8,-4,5],[10,0,5]],'#6F6148'):'')+'</g>').join('')},
 연근:d=>{const c=d=='spot'?'#CDB182':'#EFD9AE';return sh(50)+pa('M10 60Q10 42 28 42H74V88H28Q10 88 10 70Z',dk(c,.2))+pa('M10 60Q10 42 28 42H74V76H28Q12 76 10 62Z',c)+ln('M26 44Q22 60 26 86','#A9854F',2)+el(78,65,22,26,dk(c,.25))+el(80,65,20,24,d=='hole'?'#E3CFA5':'#FFF6E0')+[0,1,2,3,4,5,6].map(i=>el(80+11*Math.cos(i*.9),65+14*Math.sin(i*.9),3.6,4.4,d=='hole'?'#17100B':'#C9A97A')).join('')+(d=='hole'?el(80,65,5,6,'#17100B'):el(80,65,2.5,3,'#C9A97A'))+(d=='spot'?spots([[30,58,8],[52,72,7],[58,52,5],[20,72,4]]):'')},
 치커리:d=>{const g=d=='wilt'?'#B7A84A':'#4F9E38';return sh(36)+[-34,-20,-7,7,20,34].map((a,i)=>{const y=d=='wilt'?54+Math.abs(a)*.7:12+Math.abs(a)*.6;const x=60+a*(d=='wilt'?1.5:1.1);return ln(`M60 90Q${60+a*.5} 60 ${x} ${y}`,i%2?g:dk(g,.18),13)+ln(`M60 88Q${60+a*.5} 60 ${x} ${y}`,'#E4F0BE',3)}).join('')+pa('M46 76H74V84H46Z','#F2A02B')+(d=='spot'?spots([[34,40,6],[84,38,6],[62,26,5],[50,54,5]],'#2A2012'):'')},
 고구마:d=>{const c=d=='wilt'?'#8E5A5E':'#B23F66';const m=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">`+pa('M-42 4Q-30 -18 0 -17Q28 -16 42 0Q28 19 0 19Q-28 18 -42 4Z',dk(c,.3))+pa('M-42 2Q-30 -18 0 -17Q28 -16 42 0Q26 13 0 12Q-28 13 -42 2Z',c)+(d=='wilt'?wr(-24,-12,50,26):ln('M-22 -8Q-4 -13 12 -11',lt(c),3))+(d=='spot'?spots([[-18,0,7],[8,-6,6],[22,4,6],[-2,7,5]],'#1E120E'):'')+'</g>';return sh(48)+m(54,44,-8)+m(66,74,5)},
 도라지:d=>{const c=d=='wilt'?'#B99A6A':'#FBF1D9';return sh(44)+[[34,-14],[60,0],[86,13]].map(([x,a])=>`<g transform="rotate(${a} ${x} 90)">`+(d=='wilt'?'':ln(`M${x} 16V8`,'#6FA843',5))+pa(`M${x-10} 20Q${x} 12 ${x+10} 20Q${x+11} 50 ${x+3} 90H${x-3}Q${x-11} 52 ${x-10} 20Z`,dk(c,.22))+pa(`M${x-10} 20Q${x} 12 ${x+7} 20Q${x+6} 50 ${x} 88H${x-3}Q${x-11} 52 ${x-10} 20Z`,c)+ln(`M${x-7} 34h9M${x-6} 48h8M${x-4} 62h6`,'#C7AE7F',1.6)+(d=='wilt'?wr(x-7,26,15,40):ln(`M${x+5} 58q7 6 6 14M${x-5} 62q-6 5 -6 12`,'#E3D2A8',2))+(d=='spot'?spots([[x,40,6],[x-1,66,4]],'#23130A'):'')+'</g>').join('')},
 두릅:d=>sh(44)+[36,60,84].map((x,i)=>pa(`M${x-7} 92L${x-9} 62H${x+9}L${x+7} 92Z`,'#8B5A3A')+[-22,-8,8,22].map(a=>ln(`M${x} 66Q${x+a*.4} 40 ${x+a*.8} ${22+Math.abs(a)*.7+i%2*5}`,Math.abs(a)>10?'#5C9A3C':'#7FB84B',9)).join('')).join(''),
 씀바귀:d=>sh(38)+[-32,-16,0,16,32].map((a,i)=>ln(`M60 66Q${60+a*.6} 40 ${60+a*1.3} ${14+Math.abs(a)*.7}`,i%2?'#4F8E3A':'#6FAE48',9)+ln(`M60 64Q${60+a*.6} 40 ${60+a*1.3} ${16+Math.abs(a)*.7}`,'#A5525C',2.5)).join('')+[-14,-5,5,14].map(a=>ln(`M60 64Q${60+a} 78 ${60+a*1.7} 92`,'#E9D6A8',4)).join(''),
 배:d=>round('#DDA64A',d,{w:36,h:34,x:ln('M60 26Q61 16 66 12','#6B4323',4)+[[46,52],[70,48],[62,70],[40,68],[80,66],[56,40]].map(([x,y])=>el(x,y,1.3,1.3,'#9C6A22')).join('')}),
 단감:d=>round('#F07F1F',d,{w:38,h:28,x:pa('M60 44Q42 30 38 40Q50 44 60 44Q78 30 84 40Q70 46 60 44Q58 34 60 28Q66 36 60 44Z','#5F8E3A')}),
 '사과(홍옥)':d=>round('#C3202B',d,{w:33,h:31,x:ln('M60 34Q60 22 66 16','#6B4323',4)+(d=='wilt'?'':pa('M66 22Q78 10 90 18Q80 30 66 22Z','#5FA544'))+el(60,34,9,3.5,'#8E1520')}),
 수박:d=>round('#3E8E41',d,{w:44,h:41,x:[-28,-11,8,25].map(a=>ln(`M${60+a*.35} 14Q${60+a*1.35} 50 ${60+a*.4} 88`,'#1F4F2A',6)).join('')+ln('M60 12q2 -7 9 -6','#6FA843',4)}),
 참외:d=>round('#F7C51E',d,{w:28,h:38,x:[-16,-5,7,17].map(a=>ln(`M${60+a*.4} 20Q${60+a*1.25} 54 ${60+a*.4} 88`,'#FFF3C4',3.4)).join('')}),
 자두:d=>sh(42)+[[40,68],[80,70],[60,56]].map(([x,y])=>el(x,y,23,22,'#6E1F3A')+el(x-2,y-2,19,18,'#A32E4C')+el(x-8,y-9,5,3.5,'#E9A9B8')+ln(`M${x} ${y-20}Q${x+6} ${y} ${x} ${y+17}`,'#7E2440',2)).join(''),
 딸기:d=>sh(42)+[[36,52],[84,52],[60,46]].map(([x,y])=>pa(`M${x-20} ${y-6}Q${x} ${y-20} ${x+20} ${y-6}Q${x+20} ${y+22} ${x} ${y+42}Q${x-20} ${y+22} ${x-20} ${y-6}Z`,'#D8252F')+pa(`M${x-16} ${y-10}L${x-6} ${y-6}L${x} ${y+2}L${x+6} ${y-6}L${x+16} ${y-10}Q${x} ${y-24} ${x-16} ${y-10}Z`,'#4F9A3C')+[[-9,6],[8,6],[0,14],[-6,22],[7,22],[0,31]].map(([a,b])=>el(x+a,y+b,1.4,2,'#FFE08A')).join('')).join(''),
 고등어:d=>{const w=d=='wilt',b=w?'#7F8A86':'#2F6F8F',e=w?'#C9C2AE':'#E8EEF0';return el(60,82,54,8,'#7A3410','opacity=".22"')+pa('M98 54L118 34Q112 54 118 76Z',dk(b,.2))+pa('M4 58Q22 30 62 34Q90 38 104 55Q88 76 60 80Q22 82 4 58Z',e)+pa('M4 57Q22 30 62 34Q90 38 104 55Q80 56 56 55Q28 53 4 57Z',b)+(w?'':[40,50,60,70,80].map(x=>ln(`M${x} 38q5 5 0 9q-4 4 1 7`,'#143C52',2.6)).join('')+ln('M34 64Q60 72 86 62','#FFFFFF',3))+ln('M30 42Q36 58 29 74',dk(e,.35),2.4)+pa('M56 78L68 88L74 76Z',dk(b,.1))+(d=='eye'?el(18,53,6.5,6,'#B9584E')+el(18,53,4,3.6,'#D9CFC6'):el(18,53,6.5,6.5,'#FFFFFF')+el(18,53,4,4,'#14100E')+el(16.6,51.5,1.4,1.4,'#FFFFFF'))+(w?pa('M40 74Q50 68 62 76Q56 86 46 84Z','#A33B3B')+ln('M46 80q-4 8 2 9','#A33B3B',4):'')},
 '돼지고기 안심':d=>{const c=d=='dark'?'#8E6B58':'#F0A09C';return sh(50)+pa('M8 46H112L106 92H14Z','#FFFFFF')+pa('M8 46H112L110 56H10Z','#E7DFD6')+(d=='drip'?pa('M14 70H106L104 90H16Z','#B4202A','opacity=".85"')+el(60,72,46,7,'#C93742'):'')+pa('M18 62Q18 36 46 36Q76 30 96 42Q108 56 96 72Q66 82 34 78Q20 76 18 62Z',dk(c,.2))+pa('M18 59Q18 34 46 34Q76 28 96 40Q106 54 94 67Q66 76 34 72Q20 71 18 59Z',c)+ln('M28 52Q46 42 58 52T92 50M36 64Q56 58 78 62',d=='dark'?'#B9A07A':'#FFF1EC',4)+(d=='dark'?spots([[44,58,6],[78,46,7],[66,66,5]],'#5C4A34'):'')},
 달걀:(d,no)=>sh(50)+[26,60,94].map((x,i)=>pa(`M${x-17} 60Q${x-15} 24 ${x} 22Q${x+15} 24 ${x+17} 60Q${x+14} 80 ${x} 80Q${x-14} 80 ${x-17} 60Z`,'#D79A63')+pa(`M${x-17} 58Q${x-15} 24 ${x} 22Q${x+12} 26 ${x+12} 58Q${x+8} 76 ${x-2} 77Q${x-14} 76 ${x-17} 58Z`,'#EDB985')+(d=='crack'&&i==1?ln(`M${x-12} 40L${x-5} 47L${x-8} 53L${x+1} 58L${x-2} 65L${x+7} 70`,'#4B2A17',2.6)+ln(`M${x-5} 47L${x+4} 43`,'#4B2A17',2):'')).join('')+pa('M4 66H116L110 93H10Z','#B9A48C')+pa('M4 66H116L114 73H6Z','#D2BFA8')+(no?`<text x="60" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#A3201A">${no}</text>`:'')
};
function bag(c,t,d,g){return sh(36)+pa('M28 20H92L98 90Q60 97 22 90Z',dk(c,.2))+pa('M28 20H86L90 90Q58 95 22 90Z',c)+pa('M30 8H90L92 22H28Z',lt(c,.3))+ln('M32 15H88',dk(c,.3),2,'stroke-dasharray="4 4"')+`<text x="58" y="42" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">${t}</text>`+el(58,68,25,17,dk(g,.12))+[...Array(18)].map((_,i)=>{const f=Math.sqrt((i+.5)/18),x=58+f*20*Math.cos(i*2.4),y=68+f*12*Math.sin(i*2.4),b=d=='broken'&&i%2;return el(x.toFixed(1),y.toFixed(1),b?2:4.6,b?1.8:2.3,b?'#8A6428':g,`transform="rotate(${i*41%90-45} ${x.toFixed(1)} ${y.toFixed(1)})"`)}).join('')}
const packArt=(p,v)=>{const alt=['#D93A26','#E56A1F','#3E8E41','#C98A12','#8E3B1B'][v];return sh(38)+pa('M20 16Q60 10 100 16L96 92Q60 97 24 92Z',dk(alt,.25))+pa('M20 16Q60 10 94 15L90 91Q58 95 24 92Z',alt)+pa('M20 16Q60 10 100 16L99 25Q60 19 21 25Z',lt(alt,.55))+`<text x="59" y="41" text-anchor="middle" font-size="${p.t.length>7?10:p.t.length>5?12:15}" font-weight="700" fill="#FFFFFF">${p.t}</text>`+el(58,68,29,19,'#FFF8E8')+heap(p.art,58,68,18,9)};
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
 g+=o(pa('M735 646l14 -14h170l14 14Z','#4B4340')+pa('M768 552V612Q768 630 788 630H880Q900 630 900 612V552Z','#E5622A'))+pa('M772 556V612Q772 626 788 626H800Q788 620 788 556Z','#F59A6C')+ln('M768 570h-16v18h16M900 570h16v18h-16','#3A2A22',8)+o(el(834,552,66,15,'#F7B48E')+el(834,554,56,10,'#D29A48'))+heap([['leaf','#CFE08A',4,.8],['dot','#4F9A3C',5,.9]],834,552,40,5);
 g+=[806,836,866].map(x=>`<g class="st">${ln(`M${x} 532q-12 -16 0 -30t0 -30`,'#FFFFFF',9,'opacity=".8"')}</g>`).join('');
 /* 조리대 위 음식 */
 [['white','작은 공기',330,558,.72],['fish','굽기',192,566,.78],['namul','볶기',36,570,.74],['chicory','무치기',925,574,.66],['goguma','찌기',1062,574,.66]].forEach(([id,m,x,y,k])=>{const d=DISH.find(q=>q.id==id);g+=`<g transform="translate(${x} ${y}) scale(${k})">${dish(d.m[m].look||d.look)}</g>`});
 return svg('0 0 1200 800',g,'','햇살이 드는 주방, 조리대 뒤에 선 요리사 구마씨와 갓 만든 음식들')}

/* 과일 씻기와 썰기 (주방 장면 좌표) */
const bare=sp=>SP[sp]('').replace(/^<ellipse[^>]*\/>/,'');
function rinseArt(sp,on){
 let g=pa('M262 344H638L676 424H224Z','#8E989E')+pa('M276 350H624L656 418H244Z','#C9D0D4')+pa('M276 350H624L630 362H270Z','#A9B3B8')+el(460,402,52,8,'#BFE3EE')+el(460,402,20,3.5,'#6E787E');
 g+=pa('M546 338h40v10h-40Z','#6E787E')+ln('M566 340V214Q566 176 513 176Q460 176 460 206','#8E989E',20)+ln('M562 334V214Q562 181 513 181Q466 181 464 200','#DDE3E6',6)+pa('M446 202h28v16h-28Z','#6E787E')+ln('M576 300H606','#8E989E',10)+el(610,300,8,8,'#D93A26');
 g+=ln('M460 220V400','#A9DCEC',15)+ln('M456 222V398','#E4F5FA',4);
 g+=`<g class="${on?'rub':''}"><g transform="translate(382 226) scale(1.3)">${bare(sp)}</g>`+pa('M790 340L640 270Q600 246 548 268L504 286Q492 296 506 304L540 300L500 316Q492 328 508 332L548 324L514 340Q510 352 526 352L580 342Q604 342 622 330L750 384Z','#FFD9B0')+ln('M506 304L542 300M508 332L550 323','#E3AE7E',3)+pa('M744 300Q850 330 880 480H756Q750 400 706 368Z','#FFFFFF')+'</g>';
 return g+pa('M452 220H468V262Q496 268 506 300Q486 280 460 280Q434 280 416 302Q424 268 452 262Z','#CDEDF6','opacity=".72"')+[[420,330],[500,362],[412,372],[488,386]].map(([x,y])=>el(x,y,3.5,5.5,'#CDEDF6')).join('')}
function cutArt(sp,n,on){
 const c=ITEM[sp].c,half=x=>el(x,340,47,40,dk(c,.15))+el(x,337,46,38,c)+el(x,337,39,32,mix(c,'#FFF8DC',.82))+el(x,337,12,15,mix(c,'#FFF0C0',.6))+[[-4,-4],[5,-2],[0,7]].map(([a,b])=>el(x+a,337+b,2,3.4,'#5A2E17')).join('');
 const w=a=>a.map(([x,y,q])=>piece('wedge',x,y,c,1.65,q)).join('');
 let g=el(450,404,270,8,'#7A3410','opacity=".3"')+pa('M210 350H690L720 394H180Z','#EBC588')+pa('M180 394H720V408H180Z','#B9823F')+ln('M240 362H660M226 382H676','#DDB06C',2);
 g+=n==0?el(400,378,50,7,'#9A6A30','opacity=".5"')+`<g transform="translate(319 254) scale(1.35)">${bare(sp)}</g>`:n==1?half(396)+half(486):n==2?half(396)+w([[470,348,-12],[512,362,10],[462,374,4]]):w([[372,350,-14],[430,346,8],[488,350,-6],[398,374,6],[456,374,-10],[512,374,12]]);
 if(n<3)g+=pa('M322 326Q342 308 362 322Q374 334 366 346Q372 356 362 364Q336 378 314 360Z','#FFD9B0')+ln('M364 346L346 346M362 334L346 335','#E3AE7E',3)+pa('M316 330L346 368Q318 420 314 480H200Q226 380 316 330Z','#FFFFFF');
 return g+`<g class="${on?'chop':''}">`+pa('M548 372Q536 350 548 326L672 320V350Q610 372 548 372Z','#E3E9EC')+pa('M548 372Q610 372 672 350V343Q610 362 545 362Z','#FFFFFF')+pa('M670 318H758Q768 330 756 344H670Z','#3A2A22')+pa('M690 312Q712 300 742 308Q766 316 764 338Q756 356 730 354L700 352Q684 348 690 340L684 332Q682 324 692 322Z','#FFD9B0')+ln('M692 324H718M690 339H716','#E3AE7E',3)+pa('M748 304Q846 330 872 480H760Q768 400 728 356Z','#FFFFFF')+'</g>'}

/* 구마씨가 먹는 장면. 얼굴·팔 좌표는 구마씨 원본 그림(644x820) 기준 */
const SKIN='#904459',INK='#2B1218';
const eatScene=(food)=>{const tb=pa('M-3000 318H4000V402H-3000Z','#D8742A')+pa('M-3000 318H4000V328H-3000Z','#F0A258');
 return`<svg class="eat" viewBox="100 0 560 400" role="img" aria-label="밥상에 앉아 음식을 맛있게 먹는 구마씨"><defs><mask id="em"><rect width="644" height="820" fill="#fff"/><path d="M0 250H98V420H87V600H0ZM40 130H158V245H40Z" fill="#000"/></mask></defs>
 <g transform="translate(223 2) scale(.488)"><image href="${CHEF}" width="644" height="820" mask="url(#em)"/><g id="eFace"></g></g>${tb}<g id="eDish">${food}</g><g id="eArm" transform="translate(223 2) scale(.488)"></g></svg>`};
/* m: 입 벌림 0~1, chew: 씹는 정도 -1~1 또는 null, joy: 웃는 눈 */
function eatFace(m,chew,joy){let g='';
 if(joy)g+=[[231,328],[429,328]].map(([x,y])=>`<rect x="${x-54}" y="${y-29}" width="108" height="58" rx="14" fill="${SKIN}"/>`+ln(`M${x-36} ${y+12}Q${x} ${y-30} ${x+36} ${y+12}`,'#1F2A5C',13)).join('');
 if(m>.05||chew!=null||joy)g+=el(326,448,68,47,SKIN);
 if(m>.05)g+=el(326,446,30+8*m,8+28*m,INK)+el(326,446,25+8*m,4+27*m,'#7E3A24')+el(326,446,17+8*m,1+20*m,'#4A1018')+el(326,449+13*m,12+5*m,8*m,'#D9626A');
 else if(chew!=null){const q=chew*5;g+=[[226,1],[426,-1]].map(([x,s])=>el(x,432+q*.5,36+q,31,'#A0506A')+ln(`M${x-s*28} ${418+q}q${-s*9} 16 ${s*3} 32`,INK,4)).join('')+pa(`M292 ${444+q}Q326 ${424+q} 360 ${444+q}Q326 ${470-q} 292 ${444+q}Z`,'#7E3A24',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+ln(`M296 ${445+q}Q326 ${452+q} 356 ${445+q}`,INK,4)}
 else if(joy)g+=pa('M280 432Q326 448 372 432Q360 482 326 482Q292 482 280 432Z','#7E3A24',`stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)+pa('M296 442Q326 451 356 442Q348 468 326 468Q304 468 296 442Z','#D9626A');
 return g}
/* tx,ty: 숟가락(젓가락) 끝, bit: 집은 음식 */
function eatArm(tx,ty,stick,bit){const hx=tx-138,hy=ty+26,d=`M124 548Q58 ${Math.max(600,hy+40)} ${hx-24} ${hy+10}`;
 let g=ln(d,INK,84)+ln(d,'#FFF9F4',73);
 if(stick)g+=ln(`M${hx-34} ${hy-2}L${tx-4} ${ty-7}M${hx-30} ${hy+18}L${tx-4} ${ty+7}`,INK,13)+ln(`M${hx-34} ${hy-2}L${tx-4} ${ty-7}M${hx-30} ${hy+18}L${tx-4} ${ty+7}`,'#C98A4B',7);
 else g+=ln(`M${hx-30} ${hy+12}L${tx-26} ${ty+6}`,INK,18)+ln(`M${hx-30} ${hy+12}L${tx-26} ${ty+6}`,'#C98A4B',11)+el(tx,ty+3,37,18,'#C98A4B',`stroke="${INK}" stroke-width="5"`)+el(tx,ty,27,10,'#A9682F');
 if(bit)g+=`<g transform="translate(${tx} ${ty-(stick?0:8)})">${bit}</g>`;
 g+=el(hx,hy,35,33,SKIN,`stroke="${INK}" stroke-width="6"`)+ln(`M${hx+6} ${hy-14}q20 2 25 12M${hx+8} ${hy+3}q16 1 22 8`,INK,4);
 return g}
const eatBit=(look,tint)=>look.v=='rice'?pa('M-27 4Q-24 -24 0 -25Q24 -24 27 4Q0 12 -27 4Z',look.p,'stroke="#B9A98C" stroke-width="3"')+[[-10,-8],[4,-14],[12,-4],[-2,-2]].map(([x,y])=>el(x,y,5,2.4,dk(look.p,.15))).join(''):look.v=='bowl'?el(0,7,26,9,look.l)+piece(look.p[0][0],0,-4,look.p[0][1],1.5):piece(look.p[0][0],0,0,tint||look.p[0][1],{fillet:1,patty:.8,katsu:.7,omelet:.65,jeon:1.7,inari:1.6}[look.p[0][0]]||2);


/* 우리 학교 텃밭 (900x440). beds: [작물, 자란 정도 0~4, 심었는지], ev: 지금 생긴 일 */
function plantArt(k,st,ev){const c=GROW[k].c,dry=ev=='dry',pale=ev=='food'?mix(c,'#E3D77A',.55):ev=='shade'?mix(c,'#C9CF8A',.45):c,q=dry?mix(c,'#B79A4A',.5):pale;let g='';
 const lf=(a,h,w)=>dry?ln(`M0 0Q${a*.5} ${-h*.8} ${a*1.1} ${-h*.25}`,q,w):ln(`M0 0Q${a*.3} ${-h*.7} ${a} ${-h}`,q,w);
 if(st==0)return GROW[k].how=='씨앗'?el(0,-3,16,5,'#6E3E1C')+el(-4,-5,2.4,1.6,'#F0DDAA')+el(5,-4,2.4,1.6,'#F0DDAA'):GROW[k].how=='줄기'?ln('M-20 -2Q0 -10 18 -22','#7A8F4A',5)+[[-2,-12],[10,-22],[20,-30]].map(([x,y])=>el(x,y,8,5.5,q)).join(''):lf(-14,20,7)+lf(14,20,7)+lf(0,26,7);
 if(k=='sweetpotato'){for(let i=0;i<4+st*3;i++){const x=(i%2?1:-1)*(6+i*3.6),y=-4-(i*7%16);g+=pa(`M${x} ${y+6}q-13 -5 -8 -14q8 -5 8 2q0 -7 8 -2q5 9 -8 14Z`,i%3?q:dk(q,.15))}return g}
 if(k=='radish'&&st>=3)g+=pa('M-13 4Q-14 -14 0 -14Q14 -14 13 4Z','#A9CF6B')+pa('M-13 4Q-13 -3 0 -3Q13 -3 13 4Z','#F6F6EA');
 const h=14+st*11,n=st<2?2:st<4?4:5;
 if(k=='cabbage'&&st>=3)return pa(`M-36 2Q-44 -26 -20 -34Q0 -52 20 -34Q44 -26 36 2Z`,dk(q,.2))+pa('M-24 2Q-28 -26 0 -34Q28 -26 24 2Z',q)+pa('M-13 2Q-15 -18 0 -25Q15 -18 13 2Z','#EDF3B4')+ln('M0 0V-18','#FFFFFF',3);
 for(let i=0;i<n;i++){const a=(i-(n-1)/2)*(st<2?18:15);g+=`<g transform="translate(0 ${k=='radish'&&st>=3?-12:0})">${lf(a,h-Math.abs(a)*.35,k=='lettuce'?13:k=='spinach'?11:9)}</g>`}
 return g}
function gardenArt(beds,ev,did){const n=beds.length,nar=innerWidth<700,gap=n==4?8:18,R=nar?[138,762]:[172,884],W=Math.min(n==1?440:320,(R[1]-R[0]-gap*(n-1))/n),x0=(R[0]+R[1]-W*n-gap*(n-1))/2;
 let g=pa('M-900 0H1800V270H-900Z','#BFE6F2')+el(760,70,38,38,'#FFD23F')+[[120,60],[520,44],[980,80],[-300,70]].map(([x,y])=>el(x,y,46,17,'#FFFFFF')+el(x+26,y-12,30,17,'#FFFFFF')).join('');
 g+=pa('M-900 210Q-300 150 200 200T1000 185T1800 200V300H-900Z','#A9D18E');
 g+=pa('M560 96H850V222H560Z','#F6E3BC')+pa('M548 82H862V100H548Z','#D9643A')+[580,634,688,742,796].map(x=>pa(`M${x} 116h36v30h-36ZM${x} 162h36v30h-36Z`,'#8FC7DC')).join('');
 g+=[...Array(46)].map((_,i)=>pa(`M${-880+i*58} 214l9 -10l9 10v58h-18Z`,'#FFF3D6')).join('')+ln('M-900 230H1800M-900 254H1800','#EBD9B0',7);
 g+=pa('M-900 264H1800V440H-900Z','#8FBF5A')+pa('M-900 264H1800V274H-900Z','#7DB04C')+guma(...(nar?[150,96,236]:[10,120,230]));
 beds.forEach(([k,st,ok],i)=>{const x=x0+i*(W+gap),dr=ev=='dry';g+=el(x+W/2,406,W/2+6,12,'#5E8A38')+pa(`M${x+14} 330H${x+W-14}L${x+W} 396Q${x+W/2} 412 ${x} 396Z`,dr?'#B98A58':'#7E4A24')+pa(`M${x+14} 330H${x+W-14}L${x+W-10} 350H${x+10}Z`,dr?'#CDA170':'#96602F')+(dr?ln(`M${x+40} 372l16 -12l12 14l18 -10M${x+W-80} 378l14 -14l16 10l12 -10`,'#8E6338',3):ln(`M${x+24} 368H${x+W-24}M${x+18} 384H${x+W-18}`,'#6B3C1B',3));
  const cnt=W>400?5:W>300?4:W>190?3:2;if(ok)for(let j=0;j<cnt;j++){const px=x+W*(j+.5)/cnt;g+=`<g transform="translate(${px} ${j%2?372:362})">${plantArt(k,st,ev)}</g>`;
   if(ev=='weed')g+=[-26,28].map(a=>`<g transform="translate(${px+a} ${j%2?390:384})">${ln('M0 0Q-8 -14 -14 -24M0 0V-30M0 0Q8 -16 13 -22','#4E6B1E',4)}</g>`).join('');
   if(ev=='bug')g+=`<g transform="translate(${px-6} ${342-st*4})">${[0,6,12,18].map((a,q)=>el(a,q%2*-2,4.5,4.3,q%2?'#F2C230':'#7A3A14')).join('')}</g>`+el(px+12,352-st*3,4,3,'#4A2A12')}
  g+=pa(`M${x+W/2-34} 398h68v24h-68Z`,'#FFF3D6','stroke="#7E3A10" stroke-width="3"')+`<text x="${x+W/2}" y="416" text-anchor="middle" font-size="16" font-weight="700" fill="#3A1D0A">${GROW[k].n}</text>`});
 if(ev=='shade')g+=pa('M170 250L910 236L940 300L150 316Z','#5E6B52','opacity=".9"')+pa('M150 316L940 300L960 440H140Z','#1E2A18','opacity=".34"')+ln('M172 252V420M912 238V420','#7E3A10',8);
 if(did=='dry')g+=`<g class="rain">${[...Array(26)].map((_,i)=>ln(`M${200+i*27} ${286+i*37%50}v14`,'#4FA9CE',4)).join('')}</g>`;
 if(did)g+=[[300,300],[520,286],[740,304]].map(([x,y])=>pa(`M${x} ${y-13}L${x+4} ${y-4}L${x+13} ${y}L${x+4} ${y+4}L${x} ${y+13}L${x-4} ${y+4}L${x-13} ${y}L${x-4} ${y-4}Z`,'#FFF3B0')).join('');
 return svg('0 0 900 440',g).replace('<svg','<svg preserveAspectRatio="xMidYMax slice"')}
/* 돌보기 도구 (120x100) */
const FTOOL={
 물뿌리개:()=>sh(38)+ln('M78 50Q112 42 104 70Q98 84 80 80','#2F7D8E',7)+pa('M36 44H82V90H36Z','#4FA9BE')+pa('M36 44H48V90H36Z','#8FD0DE')+ln('M38 74L14 44','#4FA9BE',10)+pa('M4 40L20 30L26 42L10 52Z','#2F7D8E')+el(59,44,23,6,'#2F7D8E'),
 호미:()=>sh(34)+ln('M84 88L62 52','#B9762F',11)+ln('M62 52Q50 34 36 40','#8E989E',6)+pa('M42 34L12 58Q22 72 40 66L50 46Z','#C9D0D4')+pa('M42 34L12 58L22 60L46 40Z','#EDF1F3'),
 '벌레잡이 집게':()=>sh(34)+ln('M92 18Q60 28 34 78','#D9643A',8)+ln('M92 18Q82 54 42 84','#F08A4A',8)+el(92,18,7,7,'#B5441E')+[0,6,12].map((a,q)=>el(24+a,86,4.6,4.4,q==6?'#7A3A14':'#A9C64A')).join(''),
 '가림막 걷기':()=>sh(42)+ln('M20 24V92M100 24V92','#7E3A10',7)+pa('M20 26H62Q70 40 60 54H20Z','#5E6B52')+ln('M30 26V54M42 26V54M52 26V54','#46523C',3)+el(84,44,11,11,'#FFD23F')+[0,45,90,135,180,225,270,315].map(a=>`<g transform="rotate(${a} 84 44)">${ln('M84 28v-6','#F2A02B',4)}</g>`).join(''),
 퇴비:()=>sh(40)+pa('M28 24H92L98 90Q60 97 22 90Z','#8A5A2C')+pa('M28 24H84L88 90Q56 95 22 90Z','#A9743A')+pa('M34 12H86L92 26H28Z','#C99B5E')+'<text x="57" y="62" text-anchor="middle" font-size="22" font-weight="700" fill="#FFF8E8">퇴비</text>'+ln('M46 80q8 -10 18 0','#7DB04C',5),
 씨앗:()=>sh(34)+pa('M34 12H88V90H34Z','#F2A02B')+pa('M34 12H88V28H34Z','#D9643A')+el(61,58,20,18,'#FFF8E8')+[[-7,-4],[6,-6],[0,5],[10,5],[-9,7]].map(([a,b])=>el(61+a,58+b,3.4,2.4,'#7A4A1C')).join(''),
 모종:()=>sh(34)+pa('M38 58H84L78 92H44Z','#7E4A24')+pa('M36 54H86V64H36Z','#96602F')+ln('M61 56Q46 34 32 32M61 56V22M61 56Q76 34 92 30','#6FAE48',11)+ln('M61 54V26','#D9ECB0',3),
 줄기:()=>sh(42)+ln('M12 84Q44 78 62 54T104 18','#7A8F4A',6)+[[30,76],[46,62],[60,66],[70,40],[86,44],[96,18]].map(([x,y],i)=>pa(`M${x} ${y+8}q-15 -6 -9 -16q9 -6 9 2q0 -8 9 -2q6 10 -9 16Z`,i%2?'#5E9A48':'#7BB45C')).join('')};
const ftool=k=>svg('0 0 120 100',FTOOL[k]());
/* 대결 상대: 구마씨처럼 굵은 선으로 그린 채소 요리사 (200x240, 발 y=232) */
function rival(k,mood='smile'){const I=INK,st=`stroke="${I}" stroke-width="5" stroke-linejoin="round"`,P=(d,f)=>pa(d,f,st);let b='',fy=118,hat=[100,58];
 if(k=='potato')b=P('M34 134Q28 74 76 62Q124 46 158 84Q184 124 164 172Q144 214 98 212Q42 208 34 134Z','#D9A860')+[[56,160],[146,150],[130,190],[62,96]].map(([x,y])=>el(x,y,5,3.6,'#A9773A')).join('');
 if(k=='carrot'){fy=104;b=P('M44 82Q50 54 100 54Q150 54 156 82Q160 140 112 212Q100 224 88 212Q40 140 44 82Z','#F08A2C')+ln('M54 146h20M130 134h18M80 184h16M112 172h16','#C9621A',4)}
 if(k=='onion'){fy=134;b=P('M100 56Q108 78 142 90Q180 112 172 156Q160 212 100 212Q40 212 28 156Q20 112 58 90Q92 78 100 56Z','#C98BB5')+ln('M62 100Q42 150 66 202M138 100Q158 150 134 202','#A9649A',4)}
 if(k=='tomato'){fy=126;b=P('M24 136Q24 72 100 72Q176 72 176 136Q174 212 100 212Q26 212 24 136Z','#E2432C')+P('M100 76L72 66L82 84L58 92L88 94L100 108L112 94L142 92L118 84L128 66Z','#4F9A3C')+el(54,112,10,15,'#F28A74','opacity=".7"')}
 if(k=='broccoli'){fy=146;hat=[100,52];b=P('M68 112H132L126 206Q100 220 74 206Z','#A9CF6B')+P('M30 116Q12 86 40 74Q38 46 68 50Q84 30 108 46Q138 36 144 62Q176 64 168 96Q176 124 144 122Q124 136 100 122Q74 136 58 122Q38 130 30 116Z','#3F8A3A')+[[56,82],[86,66],[118,72],[144,92],[72,104],[104,100]].map(([x,y])=>el(x,y,6,5,'#6FB05A')).join('')}
 if(k=='corn'){fy=112;b=P('M100 50Q146 54 146 126Q144 212 100 212Q56 212 54 126Q54 54 100 50Z','#F9CB3A')+[...Array(24)].map((_,i)=>el(70+(i%4)*20,150+(i/4|0)*11,7,4.2,i%2?'#F2B51E':'#FFE07A')).join('')+P('M100 214Q34 206 34 118Q62 140 78 178Q92 200 100 214Z','#6FAE48')+P('M100 214Q166 206 166 118Q138 140 122 178Q108 200 100 214Z','#5E9A3C')}
 const ax={carrot:18,broccoli:38,corn:22}[k]||0,cx=100,eye=k=='broccoli'?17:24,arm=mood=='win'?[ln('M34 150Q8 130 14 98',I,17)+ln('M34 150Q8 130 14 98','#FFFFFF',8)+el(14,94,11,11,'#FFFFFF',st),ln('M166 150Q192 130 186 98',I,17)+ln('M166 150Q192 130 186 98','#FFFFFF',8)+el(186,94,11,11,'#FFFFFF',st)]:[ln('M38 158Q14 170 20 190',I,17)+ln('M38 158Q14 170 20 190','#FFFFFF',8)+el(21,193,11,11,'#FFFFFF',st),ln('M162 158Q186 170 180 190',I,17)+ln('M162 158Q186 170 180 190','#FFFFFF',8)+el(179,193,11,11,'#FFFFFF',st)];
 let g=el(100,233,58,6,'#7A3410','opacity=".3"')+ln('M78 206V226M122 206V226',I,13)+el(72,228,15,7,'#7E3A10',st)+el(128,228,15,7,'#7E3A10',st)+`<g transform="translate(${ax})">${arm[0]}</g><g transform="translate(${-ax})">${arm[1]}</g>`+b;
 g+=[-1,1].map(s=>mood=='win'?ln(`M${cx+s*eye-9} ${fy+4}q9 -13 18 0`,I,5):el(cx+s*eye,fy,9,11,'#FFFFFF',`stroke="${I}" stroke-width="4"`)+el(cx+s*eye+1,fy+2,4.6,6,I)+el(cx+s*eye-.5,fy-.5,1.8,2.2,'#FFFFFF')).join('')+[-1,1].map(s=>el(cx+s*(eye+13),fy+15,7,4.5,'#F2837A','opacity=".65"')).join('');
 g+=mood=='win'?pa(`M${cx-13} ${fy+13}Q${cx} ${fy+17} ${cx+13} ${fy+13}Q${cx+10} ${fy+31} ${cx} ${fy+31}Q${cx-10} ${fy+31} ${cx-13} ${fy+13}Z`,'#7E1F1A',`stroke="${I}" stroke-width="4" stroke-linejoin="round"`):mood=='sad'?ln(`M${cx-9} ${fy+23}q9 -9 18 0`,I,4.5):ln(`M${cx-10} ${fy+16}q10 11 20 0`,I,4.5);
 g+=`<g transform="translate(${hat[0]} ${hat[1]})">`+P('M-30 6Q-54 -6 -40 -26Q-32 -42 -14 -36Q0 -52 16 -36Q36 -42 42 -24Q52 -4 30 6Z','#FFFDF8')+P('M-31 2Q0 -6 31 2V20Q0 12 -31 20Z','#FFFDF8')+'</g>'+P('M84 182L100 190L116 182V202L100 194L84 202Z','#D93A26');
 return g}
/* 대결 무대. r: 'win' 우리 승, 'lose', 'draw' */
function stageArt(k,r){let g=pa('M-900 0H1800V440H-900Z','#FFC72C')+[-4,-3,-2,-1,0,1,2,3,4].map(a=>pa(`M450 330L${450+a*230-60} -40H${450+a*230+60}Z`,'#FFD75E')).join('');
 g+=ln('M-900 4Q-450 56 0 4Q450 56 900 4Q1350 56 1800 4','#7E3A10',3)+[...Array(34)].map((_,i)=>{const x=-880+i*80,u=((x+900)%900)/900,y=4+104*u*(1-u);return pa(`M${x-15} ${y}h30l-15 26Z`,['#D93A26','#FFFFFF','#3E8E41'][i%3])}).join('');
 g+=pa('M-900 352H1800V440H-900Z','#C4622A')+pa('M-900 352H1800V362H-900Z','#E98A38');
 g+=el(262,362,150,12,'#8A3F18','opacity=".5"')+el(650,362,150,12,'#8A3F18','opacity=".5"');
 g+=guma(150,86,276)+`<g transform="translate(526 74) scale(1.2)">${rival(k,r=='lose'?'win':r=='win'?'smile':'win')}</g>`;
 g+=r=='draw'?'':(x=>pa(`M${x-24} 34L${x-28} 4L${x-12} 18L${x} -4L${x+12} 18L${x+28} 4L${x+24} 34Z`,'#F6A21C','stroke="#7E3A10" stroke-width="4" stroke-linejoin="round"')+el(x,24,4,4,'#D93A26'))(r=='win'?258:646).replace(/^/,'<g transform="translate(0 46)">')+'</g>';
 return svg('0 0 900 440',g,'','구마씨와 '+RIVAL[k].n+'의 요리 대결 무대').replace('<svg','<svg preserveAspectRatio="xMidYMax slice"')}
