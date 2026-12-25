/* 소리: 파일 없이 WebAudio로 직접 만든다. 효과음은 켜진 채, 배경 음악은 꺼진 채 시작 */
const SND={fx:1,bgm:0};let AC=null,mst=null,mus=null,nzb=null,loopN=null,bt=0,bi=0,btm=0;
function ac(){if(!AC){const K=window.AudioContext||window.webkitAudioContext;if(!K)return null;AC=new K();mst=AC.createDynamicsCompressor();mst.connect(AC.destination);mus=AC.createGain();mus.gain.value=.5;mus.connect(mst);
  nzb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nzb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(AC.state=='suspended')AC.resume();return AC}
const hz=n=>440*2**((n-69)/12);
/* 음 하나: 높이, 시작, 길이, 크기, 파형, 도착 높이 */
function note(f,t,d,v,w='triangle',to,out){const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out||mst);o.start(t);o.stop(t+d+.03)}
/* 바람 소리 같은 잡음을 걸러 물소리, 써는 소리를 만든다 */
function hiss(t,d,v,f,q=1,ty='bandpass',out){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nzb;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.05,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(out||mst);s.start(t,Math.random());s.stop(t+d+.03)}
const FX={
 tap:t=>note(620,t,.07,.09,'sine',760),
 pop:t=>note(330,t,.11,.16,'sine',720),
 good:t=>[72,76,79].forEach((n,i)=>note(hz(n),t+i*.08,.24,.14)),
 bad:t=>{note(247,t,.16,.12);note(196,t+.14,.26,.12)},
 cut:t=>[0,.16,.32].forEach(d=>{hiss(t+.28+d,.05,.3,2600,.8);note(170,t+.28+d,.07,.22,'sine',90)}),
 water:t=>{hiss(t,.85,.16,1500,.6);[0,.13,.3,.42,.6].forEach((d,i)=>note(500+i*90,t+d,.09,.05,'sine',900+i*70))},
 put:t=>{note(260,t,.12,.18,'sine',150);hiss(t,.07,.08,900)},
 toss:t=>{hiss(t,.2,.14,3200,.7);note(210,t+.05,.09,.1,'sine',140)},
 mixs:t=>[0,.12,.24].forEach(d=>hiss(t+d,.1,.1,1200+d*1500,1.2)),
 fire:t=>{[0,.07,.14].forEach(d=>hiss(t+d,.03,.2,3800,2));hiss(t+.2,.4,.14,420,.7)},
 lid:t=>{note(880,t,.18,.1);note(1320,t,.12,.05)},
 click:t=>{note(1500,t,.04,.1,'square');note(1900,t+.07,.05,.07,'square')},
 cooker:t=>[79,76,72,76,79,84].forEach((n,i)=>note(hz(n),t+i*.15,.26,.1,'sine')),
 done:t=>[72,76,79,84].forEach((n,i)=>note(hz(n),t+i*.1,.34,.13)),
 burn:t=>{hiss(t,.9,.18,700,.6);note(180,t,.5,.12,'sawtooth',90)},
 dig:t=>[0,.18].forEach(d=>{hiss(t+d,.12,.2,500,.8);note(130,t+d,.1,.16,'sine',80)}),
 grow:t=>[60,64,67,72,76].forEach((n,i)=>note(hz(n),t+i*.06,.2,.09,'sine')),
 plate:t=>{note(1180,t,.22,.09,'sine');note(1770,t,.13,.04,'sine')},
 bite:t=>[0,.3,.6].forEach(d=>hiss(t+d,.08,.16,1500,1.4)),
 win:t=>[[72,0],[72,.14],[72,.28],[76,.42],[79,.62],[76,.8],[79,.94],[84,1.1]].forEach(([n,d])=>{note(hz(n),t+d,.34,.13);note(hz(n-12),t+d,.3,.06,'sine')}),
 lose:t=>[[76,0],[74,.2],[72,.4],[74,.62],[79,.84]].forEach(([n,d])=>note(hz(n),t+d,.34,.11))
};
const sfx=n=>{if(SND.fx&&FX[n]&&ac())FX[n](AC.currentTime+.01)};
/* 익는 소리: 지글지글(sizzle), 보글보글(boil). 불이 켜져 있는 동안만 */
function cookSound(k){if(!SND.fx)k=null;if(loopN&&loopN.k==k)return;if(loopN){const{g,s,i}=loopN;g.gain.setTargetAtTime(.0001,AC.currentTime,.08);clearInterval(i);setTimeout(()=>s.stop(),500);loopN=null}
 if(!k||!ac())return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nzb;s.loop=true;b.type=k=='sizzle'?'highpass':'lowpass';b.frequency.value=k=='sizzle'?4200:380;g.gain.value=.0001;g.gain.setTargetAtTime(k=='sizzle'?.035:.08,AC.currentTime,.25);s.connect(b).connect(g).connect(mst);s.start();
 loopN={k,g,s,i:setInterval(()=>{const t=AC.currentTime;if(k=='sizzle')hiss(t+Math.random()*.08,.03,.07,5200,3);else{const f=180+Math.random()*190;note(f,t+Math.random()*.1,.09,.07,'sine',f*1.9)}},130)}}
/* 배경 음악: 다장조 16마디. 실로폰 가락, 우쿨렐레 화음, 가벼운 베이스와 셰이커 */
const BPM=112,E8=60/BPM/2;
const MEL='E5 . G5 . C6 . G5 . | A5 . G5 E5 G5 . . . | F5 . A5 . C6 . A5 . | G5 . E5 . D5 . . . | E5 . G5 . C6 . D6 . | E6 . D6 C6 A5 . . . | F5 . A5 G5 E5 . D5 . | C5 . E5 . C5 . . . | A5 . C6 . A5 . F5 . | G5 . E5 . G5 . . . | A5 . B5 C6 D6 . B5 . | C6 . G5 . E5 . . . | F5 . A5 . C6 . A5 . | G5 . C6 . E6 . D6 . | C6 . A5 G5 B5 . D6 . | C6 . G5 E5 C6 . . .'.split('|').map(b=>b.trim().split(/\s+/)).flat();
const CH='C F F C C F G C F C G C F C G C'.split(' '),CN={C:[48,60,64,67],F:[41,60,65,69],G:[43,59,62,67]};
const mid=n=>12*(+n[1]+1)+{C:0,D:2,E:4,F:5,G:7,A:9,B:11}[n[0]];
function bgmStep(){if(!SND.bgm||!AC)return;if(bt<AC.currentTime-.3)bt=AC.currentTime+.08;while(bt<AC.currentTime+.35){const q=bi%8,b=(bi/8|0)%16,rd=(bi/128|0)%2,t=bt+(q%2?E8*.12:0),c=CN[CH[b]],m=MEL[bi%128];
  if(m!='.'){const f=hz(mid(m));note(f,t,.42,.13,'sine',null,mus);note(f*4,t,.07,.03,'sine',null,mus);if(rd&&q%4==0)note(hz(mid(m)-12),t,.36,.05,'triangle',null,mus)}
  if(q==0||q==4)note(hz(q?c[0]+(CH[b]=='C'?7:CH[b]=='F'?7:7):c[0]),t,.3,.15,'triangle',null,mus);
  if(q==2||q==6||q==7)c.slice(1).forEach((n,i)=>note(hz(n),t+i*.012,.2,q==7?.025:.045,'triangle',null,mus));
  if(q%2)hiss(t,.04,.02,7000,1,'highpass',mus);bi++;bt+=E8}}
function bgm(on){SND.bgm=on?1:0;clearInterval(btm);if(on&&ac()){bt=AC.currentTime+.1;bi=0;mus.gain.setValueAtTime(.5,AC.currentTime);btm=setInterval(bgmStep,100);bgmStep()}else if(AC)mus.gain.setTargetAtTime(.0001,AC.currentTime,.06)}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():(SND.bgm||SND.fx)&&AC.resume()});
const SPK='<path d="M3 9v6h4l5 4V5L7 9Z" fill="currentColor"/>',NOTE='<path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="6.5" cy="18" rx="3.4" ry="2.7" fill="currentColor"/><ellipse cx="17.500" cy="16" rx="3.400" ry="2.7" fill="currentColor"/>';
const sndBtns=()=>[['fx','효과음',SPK+(SND.fx?'<path d="M15 9q3 3 0 6M18 6q6 6 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>':'')],['bgm','음악',NOTE]].map(([k,n,g])=>`<button data-a="snd" data-v="${k}" data-f="snd${k}" aria-pressed="${!!SND[k]}" aria-label="${n} ${SND[k]?'켜짐, 누르면 꺼요':'꺼짐, 누르면 켜요'}"><svg viewBox="0 0 24 24" aria-hidden="true">${g}${SND[k]?'':'<path d="M3 3L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'}</svg><span>${n}</span></button>`).join('');
