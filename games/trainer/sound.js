// 聲音全部現場合成，沒有音檔。
window.TRSound=(()=>{
  let ac,master,amb,on=true;try{on=localStorage.getItem('trainer.sound')!=='0'}catch{}
  const start=()=>{if(ac||!on)return;try{ac=new(window.AudioContext||webkitAudioContext)();master=ac.createGain();master.gain.value=.5;const c=ac.createDynamicsCompressor();master.connect(c);c.connect(ac.destination)}catch{}};
  const noise=(()=>{let b;return()=>{if(b)return b;b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}})();
  function env(v,a,d,at=0){const g=ac.createGain(),t=ac.currentTime+at;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(master);return g}
  function tone(f,v=.2,d=.2,type='sine',at=0,f2){if(!ac||!on)return;const o=ac.createOscillator(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);o.connect(env(v,.006,d,at));o.start(t);o.stop(t+d+.1)}
  function hiss(f,q,v,d,at=0,f2,type='bandpass'){if(!ac||!on)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),t=ac.currentTime+at;s.buffer=noise();s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;s.connect(b);b.connect(env(v,.008,d,at));s.start(t,Math.random());s.stop(t+d+.1)}
  const fx={
    paper(){hiss(2600,.7,.16,.16,0,900)},shutter(){hiss(3800,1.2,.3,.03);hiss(1800,1,.24,.05,.07);tone(150,.12,.05,'square',.07)},
    drop(){hiss(700,.8,.22,.1);tone(130,.2,.09,'sine',0,80)},no(){tone(210,.12,.16,'triangle',0,150)},pencil(){for(let i=0;i<4;i++)hiss(3200+i*300,3,.09,.07,i*.08)},
    tick(k=0){tone(520+k*560,.035,.04,'triangle')},stamp(){hiss(300,.6,.5,.09);tone(92,.5,.14,'sine',0,50)},
    needle(){tone(1400,.018,.02,'square')},card(){hiss(1500,.8,.06,.06)},
    alarm(){for(let i=0;i<4;i++)tone(880,.07,.13,'square',i*.36)},car(){if(!ac||!on)return;hiss(210,.8,.42,2.4,0,120,'lowpass');tone(58,.14,2.2,'sawtooth',0,44)},
    honk(){for(const a of [0,.2])for(const f of [392,494])tone(f,.09,.14,'sawtooth',a)},horn(){for(const f of [392,494])tone(f,.14,.7,'sawtooth')},
    screech(){hiss(2500,7,.42,.75,0,1500);hiss(3300,9,.22,.6,.05,2100)},
    good(){[523,659,784,1047].forEach((f,i)=>{tone(f,.13,1.1,'sine',i*.13);tone(f*2,.03,.7,'sine',i*.13)})},aha(){[392,587,880].forEach((f,i)=>tone(f,.12,1.4,'sine',i*.1))},ding(){tone(1175,.1,.5,'sine');tone(1568,.08,.6,'sine',.12)},ok(){tone(660,.06,.12,'sine');tone(990,.05,.16,'sine',.07)},low(){tone(196,.16,.9,'triangle',0,147);tone(233,.1,.9,'triangle',.05,175)},radio(){hiss(1800,1.4,.09,.09);tone(1180,.05,.07,'square',.1)}};
  // 環境聲：夜裡蟲鳴，白天鳥叫
  let timer,mode;function ambience(m){mode=m;clearTimeout(timer);if(!m)return;const loop=()=>{if(ac&&on&&!document.hidden){if(mode==='n'){const f=3900+Math.random()*700;for(let i=0;i<7;i++)tone(f,.010,.045,'sine',i*.075)}else{const f=2100+Math.random()*1500;for(let i=0;i<2+Math.random()*3;i++)tone(f,.014,.1,'sine',i*.15,f*(.78+Math.random()*.6))}}timer=setTimeout(loop,mode==='n'?700+Math.random()*700:1700+Math.random()*2800)};loop()}
  // 小貨車的引擎：低頻鋸齒波加路噪，跟著車速變
  let en;function engine(v){if(!ac||!on)return;if(!v){if(en){const e=en;en=null;e.g.gain.linearRampToValueAtTime(0,ac.currentTime+.4);setTimeout(()=>{try{e.o.stop();e.p.stop();e.n.stop()}catch{}},600)}return}if(en)return;const g=ac.createGain(),o=ac.createOscillator(),p=ac.createOscillator(),f=ac.createBiquadFilter(),n=ac.createBufferSource(),nf=ac.createBiquadFilter(),ng=ac.createGain();g.gain.value=0;g.gain.linearRampToValueAtTime(.16,ac.currentTime+.5);o.type=p.type='sawtooth';o.frequency.value=62;p.frequency.value=31.5;f.type='lowpass';f.frequency.value=260;o.connect(f);p.connect(f);f.connect(g);n.buffer=noise();n.loop=true;nf.type='lowpass';nf.frequency.value=700;ng.gain.value=.5;n.connect(nf);nf.connect(ng);ng.connect(g);g.connect(master);o.start();p.start();n.start();en={g,o,p,n,ng}}
  function speed(k){if(!en)return;const t=ac.currentTime;en.o.frequency.setTargetAtTime(38+k*30,t,.12);en.p.frequency.setTargetAtTime(19+k*15.5,t,.12);en.ng.gain.setTargetAtTime(.05+k*.5,t,.15)}
  return {start,engine,speed,ambience,play:(k,...a)=>{if(on&&ac)try{fx[k](...a)}catch{}},toggle(){on=!on;try{localStorage.setItem('trainer.sound',on?'1':'0')}catch{}if(on)start();else engine(0);return on},get on(){return on}};
})();
