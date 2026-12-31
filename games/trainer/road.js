// 路口的一段路：動物從草叢走來，相機拍照，AI 判斷，警示牌亮或不亮，小貨車來了。
// 亮不亮由玩家訓練出來的 AI 決定，這裡只負責把後果演出來。
window.TRRoad=(()=>{
  const {RNG,cvs,cl,mix,rgb,greens,bank,reeds,trunk,cloud,soft,fence,blade}=TRScene,VW=1600,VH=900,ease=t=>t<0?0:t>1?1:t*t*(3-2*t),out=t=>1-Math.pow(1-cl(t),3);
  let scene={},walk={},ready=false;
  function palm(g,x,y,h,R,k=1){g.strokeStyle=rgb([118*k,116*k,96*k]);g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-h*.5,x+(R()-.5)*18,y-h);g.stroke();for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*.36,L=46+R()*22;for(let j=0;j<16;j++){const t=j/16,px=x+Math.cos(a)*L*t,py=y-h+Math.sin(a)*L*t+t*t*34;blade(g,px,py,-(12+8*Math.sin(t*3.1)),(R()-.5)*8,1.3,rgb([52*k,80*k,36*k]),rgb([96*k,128*k,56*k]))}}}
  function paint(withFence){const R=RNG(withFence?77:41),c=cvs(VW,VH),g=c.getContext('2d');
    const sk=g.createLinearGradient(0,0,0,300);sk.addColorStop(0,'#b9cdc9');sk.addColorStop(1,'#e9e6cd');g.fillStyle=sk;g.fillRect(0,0,VW,VH);
    [[150,'#9fb5ab',60],[205,'#83a08b',46],[250,'#66875f',34]].forEach(([y,col,a],i)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=10)g.lineTo(x,y+Math.sin(x*.0042+i*2.1)*a+Math.sin(x*.013+i)*a*.3+R()*3);g.lineTo(VW,VH);g.fill()});
    for(let i=0;i<9;i++)palm(g,R()*VW,300+R()*30,120+R()*70,R,.92);
    for(let i=0;i<340;i++){const x=R()*VW,y=275+R()*150,r=34+R()*80,gr=g.createRadialGradient(x,y,2,x,y,r),q=greens(R,.6,R()*.5);gr.addColorStop(0,rgb(q,.7));gr.addColorStop(1,rgb(q,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
    bank(g,VW,262,360,R,4200,.84,.2);for(let i=0;i<8;i++)trunk(g,R()*VW,318,430,7+R()*9,112,R,[.92,.8,.62],(R()-.5)*40);bank(g,VW,330,436,R,6400,1,.3);for(let i=0;i<20;i++)reeds(g,R()*VW,440,24,70+R()*60,R,.96,90);
    // 柏油路
    const rd=g.createLinearGradient(0,436,0,622);rd.addColorStop(0,'#5d605f');rd.addColorStop(1,'#74777a');g.fillStyle=rd;g.fillRect(0,436,VW,186);g.save();g.beginPath();g.rect(0,436,VW,186);g.clip();g.globalCompositeOperation='soft-light';g.globalAlpha=.7;g.drawImage(cloud(VW,640,R,[150,40,10,3],[1,.5,.45,.5]),0,200);g.restore();
    for(let i=0;i<9000;i++){const y=436+R()*186,v=R()<.5?60:150;g.fillStyle=rgb([v,v,v],.18);g.fillRect(R()*VW,y,1.6,1)}
    g.fillStyle='rgba(238,238,228,.86)';g.fillRect(0,452,VW,4);g.fillRect(0,602,VW,7);g.fillStyle='rgba(232,176,44,.9)';g.fillRect(0,518,VW,4);g.fillRect(0,527,VW,4.5);
    // 遠側紐澤西矮護欄
    for(let x=-40;x<VW;x+=92){g.fillStyle='#c9c6b8';g.fillRect(x,408,60,32);g.fillStyle='#e8b02c';g.beginPath();g.moveTo(x,408);g.lineTo(x+22,408);g.lineTo(x+6,440);g.lineTo(x,440);g.fill();g.fillStyle='#2a2b28';g.beginPath();g.moveTo(x+22,408);g.lineTo(x+40,408);g.lineTo(x+24,440);g.lineTo(x+6,440);g.fill();g.fillStyle='#e8b02c';g.beginPath();g.moveTo(x+40,408);g.lineTo(x+58,408);g.lineTo(x+42,440);g.lineTo(x+24,440);g.fill();g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,434,60,6)}
    for(let i=0;i<34;i++)reeds(g,R()*VW,444,8,24+R()*26,R,.9,60);
    // 近側路肩與獸徑
    const v=g.createLinearGradient(0,620,0,VH);v.addColorStop(0,'#66743a');v.addColorStop(.35,'#7b7347');v.addColorStop(1,'#2c3a1c');g.fillStyle=v;g.fillRect(0,622,VW,VH);g.save();g.globalCompositeOperation='soft-light';g.beginPath();g.rect(0,622,VW,300);g.clip();g.drawImage(cloud(VW,320,R),0,622);g.restore();
    for(let i=0;i<5200;i++){const y=620+Math.pow(R(),.9)*280,x=R()*VW,t=(y-620)/280,tr=Math.exp(-Math.pow((y-742)/34,2));if(R()<tr*.86)continue;blade(g,x,y+8,12+t*46*R(),(R()-.5)*30,1+t*1.7,rgb(greens(R,.5,.3)),rgb(greens(R,.98,.3+R()*.6)))}
    if(withFence){fence(g,1180,560,716,24,R,.95);for(let x=36;x<1200;x+=228){const q=g.createLinearGradient(x-7,0,x+7,0);q.addColorStop(0,'#5a605c');q.addColorStop(.4,'#d4dad4');q.addColorStop(1,'#4c524e');g.fillStyle=q;g.fillRect(x-6,540,12,186)}g.fillStyle='#b9c0ba';g.fillRect(30,552,1160,7);for(let i=0;i<40;i++)reeds(g,R()*1190,728,6,18+R()*26,R,.9,60)}
    // 相機樁
    g.fillStyle='#6b5236';g.fillRect(508,610,17,150);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(519,610,6,150);
    // 警示牌柱
    const pg=g.createLinearGradient(1160,0,1180,0);pg.addColorStop(0,'#6f7674');pg.addColorStop(.4,'#d6dcd8');pg.addColorStop(1,'#5d6462');g.fillStyle=pg;g.fillRect(1161,210,18,420);
    const fg=cvs(VW,VH),f=fg.getContext('2d');for(let i=0;i<30;i++)reeds(f,R()*VW,VH+14,14,70+R()*80,R,1,120);for(const X of [60,1520])reeds(f,X,VH+18,60,240,R,1.02,260);
    const fs=soft(fg,2);const night=im=>{const n=cvs(VW,VH),q=n.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='saturation';q.globalAlpha=.6;q.fillStyle='#777';q.fillRect(0,0,VW,VH);q.globalAlpha=1;q.globalCompositeOperation='multiply';const m=q.createLinearGradient(0,0,0,VH);m.addColorStop(0,'#2c3a5e');m.addColorStop(.5,'#1c2742');m.addColorStop(1,'#121a2c');q.fillStyle=m;q.fillRect(0,0,VW,VH);q.globalCompositeOperation='destination-in';q.drawImage(im,0,0);return n};
    return {d:c,fd:fs,n:night(c),fn:night(fs)}}
  function dim(im){const c=cvs(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(15,22,42,.76)';g.fillRect(0,0,c.width,c.height);return c}
  async function init(withFence){const W=TR_SPRITES.W;for(const k of ['L','C']){walk[k]=[];for(const f of W[k]){const d=await TRPhoto.load(f.d);walk[k].push({f,d,n:dim(d)})}}const l=await TRPhoto.load(W.leap.d);walk.leap={f:W.leap,d:l,n:dim(l)};
    for(const [k,id] of [['sit','C3'],['sitL','L4']]){const s=TR_SPRITES.S[id],im=TRPhoto.img[id].d,K=.44/.76,c=cvs(s.w*K,s.h*K);const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(im,0,0,c.width,c.height);walk[k]={f:{w:c.width,h:c.height,foot:s.foot},d:c,n:dim(c)}}
    scene.open=paint(false);if(withFence)scene.fence=paint(true);ready=true}
  function truck(g,x,y,o){ // 小藍貨車，朝左，x＝車頭
    g.save();g.translate(x,y);const n=o.night?.42:1,B=v=>rgb(v.map(a=>a*n));g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(205,6,215,15,0,0,7);g.fill();if(o.pitch)g.rotate(o.pitch);
    // 貨斗
    g.fillStyle=B([44,92,150]);g.fillRect(150,-82,238,48);g.fillStyle=B([30,68,116]);for(let i=0;i<5;i++)g.fillRect(158+i*46,-78,3,40);g.fillStyle=B([70,122,180]);g.fillRect(150,-84,240,6);g.fillStyle=B([126,98,62]);for(let i=0;i<3;i++)g.fillRect(156,-122+i*13,230,7);for(let i=0;i<5;i++)g.fillRect(160+i*55,-126,6,46);
    g.fillStyle=B([150,120,60]);for(const [bx,bh] of [[186,34],[238,40],[296,30]]){g.fillRect(bx,-84-bh,46,bh);g.fillStyle=B([178,146,80]);g.fillRect(bx,-84-bh,46,5);g.fillStyle=B([150,120,60])}
    // 車頭
    const cg=g.createLinearGradient(0,-150,0,-20);cg.addColorStop(0,B([88,150,212]));cg.addColorStop(.5,B([52,108,172]));cg.addColorStop(1,B([34,78,132]));g.fillStyle=cg;g.beginPath();g.moveTo(4,-24);g.lineTo(2,-74);g.quadraticCurveTo(4,-88,16,-92);g.lineTo(40,-140);g.quadraticCurveTo(44,-148,56,-148);g.lineTo(138,-148);g.quadraticCurveTo(148,-148,148,-138);g.lineTo(148,-24);g.fill();
    g.fillStyle=o.night?'#1a2434':'#bcd4dc';g.beginPath();g.moveTo(26,-94);g.lineTo(46,-136);g.lineTo(60,-138);g.lineTo(60,-92);g.fill();g.beginPath();g.moveTo(66,-92);g.lineTo(66,-138);g.lineTo(136,-138);g.lineTo(136,-92);g.fill();
    g.fillStyle=B([40,40,44]);g.beginPath();g.arc(92,-112,11,0,7);g.fill();g.beginPath();g.ellipse(94,-92,17,12,0,Math.PI,0);g.fill();g.strokeStyle=B([26,60,104]);g.lineWidth=2;g.strokeRect(64,-140,74,112);g.fillStyle=B([210,216,216]);g.fillRect(118,-82,14,4);g.fillStyle=B([228,230,226]);g.fillRect(0,-38,150,9);g.fillStyle=B([60,64,66]);g.fillRect(0,-29,392,8);
    g.fillStyle=o.lights?'#fff6d0':B([226,226,210]);g.beginPath();g.ellipse(8,-58,8,12,0,0,7);g.fill();g.fillStyle=o.brake?'#ff3a22':B([128,24,18]);g.fillRect(384,-66,8,20);if(o.brake){const r=g.createRadialGradient(390,-56,2,390,-56,70);r.addColorStop(0,'rgba(255,60,30,.65)');r.addColorStop(1,'rgba(255,40,20,0)');g.fillStyle=r;g.fillRect(320,-126,140,140)}
    for(const wx of [66,318]){g.fillStyle='#141516';g.beginPath();g.arc(wx,-16,25,0,7);g.fill();g.fillStyle=B([176,180,180]);g.beginPath();g.arc(wx,-16,13,0,7);g.fill();g.save();g.translate(wx,-16);g.rotate(o.roll||0);g.fillStyle=B([70,74,76]);for(let i=0;i<5;i++){g.rotate(1.2566);g.fillRect(-2,3,4,9)}g.restore()}g.restore()}
  let coneC;function cone(){if(coneC)return coneC;const c=cvs(900,460),q=c.getContext('2d');for(let i=0;i<14;i++){const k=i/13;q.beginPath();q.moveTo(862,172);q.lineTo(0,172-mix(20,190,k));q.lineTo(0,172+mix(30,290,k));q.closePath();q.fillStyle='rgba(255,255,255,.13)';q.fill()}q.globalCompositeOperation='destination-in';const lg=q.createLinearGradient(860,0,0,0);lg.addColorStop(0,'rgba(255,255,255,1)');lg.addColorStop(.5,'rgba(255,255,255,.75)');lg.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=lg;q.fillRect(0,0,900,460);return coneC=soft(c,6)}
  const LED=['石虎出沒','減速慢行'];
  function sign(g,on,t,night){g.save();g.translate(1170,196);g.fillStyle='#23272a';g.fillRect(-172,-92,344,168);g.fillStyle='#0c0e0f';g.fillRect(-162,-82,324,148);g.strokeStyle='#4c5356';g.lineWidth=3;g.strokeRect(-172,-92,344,168);
    const lit=on&&(t*2.6%1)<.72;g.font='900 68px "Microsoft JhengHei",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=lit?'#ffb21e':on?'#7a4a08':'#1d2022';g.fillText(LED[0],0,-42);g.fillText(LED[1],0,32);g.globalCompositeOperation='destination-over';g.globalCompositeOperation='source-over';g.fillStyle='rgba(10,11,12,.55)';for(let x=-162;x<162;x+=5)g.fillRect(x,-82,1.5,148);for(let y=-82;y<66;y+=5)g.fillRect(-162,y,324,1.5);
    g.translate(0,146);g.rotate(Math.PI/4);g.fillStyle=night?'#6c5414':'#efb818';g.fillRect(-44,-44,88,88);g.strokeStyle='#17150e';g.lineWidth=5;g.strokeRect(-37,-37,74,74);g.rotate(-Math.PI/4);g.fillStyle='#17150e';const f=walk.L[2].f,k=84/f.w;const m=sign.sil||(sign.sil=(()=>{const c=cvs(f.w,f.h),q=c.getContext('2d');q.drawImage(walk.L[2].d,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#17150e';q.fillRect(0,0,f.w,f.h);return c})());g.drawImage(m,-42,-f.h*k/2,84,f.h*k);g.restore();
    if(lit){const r=g.createRadialGradient(1170,190,20,1170,190,night?520:300);r.addColorStop(0,`rgba(255,170,40,${night?.42:.26})`);r.addColorStop(1,'rgba(255,150,30,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=r;g.fillRect(600,-200,1100,1000);g.restore()}}
  function camBox(g,flash,night){g.save();g.translate(516,612);g.fillStyle=night?'#1b221a':'#4a5638';g.fillRect(-30,-38,60,76);g.fillStyle=night?'#141a14':'#333d28';for(const [x,y,w,h] of [[-24,-30,20,10],[4,-14,22,9],[-26,8,18,12],[2,22,24,10]])g.fillRect(x,y,w,h);g.fillStyle='#0b0c0c';g.beginPath();g.arc(0,2,11,0,7);g.fill();g.fillStyle='#39444a';g.beginPath();g.arc(-3,-1,3.5,0,7);g.fill();g.fillStyle=flash>0?`rgba(255,${60+120*flash|0},${50+110*flash|0},1)`:'#2b1412';for(let i=0;i<8;i++)g.fillRect(-20+i*5,-32,3,3);g.restore();if(flash>0){g.save();g.globalCompositeOperation='lighter';const r=g.createRadialGradient(516,584,4,516,584,330);r.addColorStop(0,`rgba(255,${night?70:235},${night?50:220},${.55*flash})`);r.addColorStop(1,'rgba(255,60,40,0)');g.fillStyle=r;g.fillRect(150,250,740,700);g.restore()}}
  // 播一段。ev：{k:'L'|'C', ctx:'n'|'d'|'c', alert, ignore, onSnap, onCue}；回傳 Promise
  function play(cv,ev,{rate=1,calm=false,signal}={}){return new Promise(done=>{
    const g=cv.getContext('2d'),night=ev.ctx==='n',S=ev.ctx==='c'?(scene.fence||scene.open):scene.open,base=night?S.n:S.d,fore=night?S.fn:S.fd;let last=0,t=0,snapped=false,cues={},roll=0,px=1800;const beam=cvs(900,460),bq=beam.getContext('2d');
    const cue=(k,at)=>{if(t>=at&&!cues[k]){cues[k]=1;ev.onCue&&ev.onCue(k)}};
    const near=ev.k==='L'&&!ev.alert,END=near?7.6:ev.alert?(ev.k==='L'?9.2:ev.ignore?6.6:8.2):6.6;
    function animal(k,fr,x,y,s,flip,li){const f=typeof fr==='number'?walk[k][((Math.floor(fr)%10)+10)%10]:fr,w=f.f.w*s,h=f.f.h*s,X=x-w*(flip?1-f.f.foot[0]:f.f.foot[0]),Y=y-h*f.f.foot[1];g.save();g.fillStyle=night?'rgba(0,0,0,.5)':'rgba(20,26,20,.34)';g.beginPath();g.ellipse(x,y-2,w*.36,8*s,0,0,7);g.fill();const dr=(im,a)=>{if(a<=0)return;g.globalAlpha=a;if(flip){g.save();g.translate(X+w,Y);g.scale(-1,1);g.drawImage(im,0,0,w,h);g.restore()}else g.drawImage(im,X,Y,w,h)};if(night){dr(f.n,1);dr(f.d,li)}else dr(f.d,1);g.restore()}
    function frame(now){if(signal&&signal.dead)return;if(!last)last=now;const dt=Math.min(.05,(now-last)/1000)*rate;last=now;t+=dt;
      const vw=cv.width,vh=cv.height,port=vw<vh*1.2,sc=port?vw/960:Math.max(vw/VW,vh/VH);const pan=u=>u*u*(3-2*u);let cx=port?(near?mix(895,545,pan(cl((t-3.3)/1.1))):895):800,cy=port?VH/2:(VH/2+(VH-vh/sc)/2*.55);
      let sh=0;if(near&&!calm&&t>4.35&&t<5.0)sh=(5-t)*14;g.setTransform(1,0,0,1,0,0);g.fillStyle=night?'#0a0f1a':'#26301b';g.fillRect(0,0,vw,vh);g.setTransform(sc,0,0,sc,vw/2-cx*sc+(sh?(Math.random()-.5)*sh*sc:0),vh/2-cy*sc+(sh?(Math.random()-.5)*sh*sc:0));g.imageSmoothingQuality='medium';
      g.drawImage(base,0,0);
      // 小貨車
      let bx,brake=false;const T0=2.9;if(ev.alert&&!ev.ignore){const a=cl((t-T0)/2.1);bx=1820-880*out(a);brake=t>T0+.35&&t<(ev.k==='L'?7.7:6.7);const go=t-(ev.k==='L'?7.7:6.7);if(go>0)bx-=go*go*420}else if(near){const v=700;const tb=4.35;bx=t<tb?1820-(t-T0-.16)*v:1820-(tb-T0-.16)*v-(v*.15)*(1-Math.exp(-(t-tb)*6));bx=Math.min(1820,bx);brake=t>tb;if(t>6.6)bx-=Math.pow(t-6.6,2)*300}else bx=t<T0?1820:1820-(t-T0)*(ev.ignore?560:640);
      roll-=(px-bx)/25;px=bx;const lit=night&&t>T0-.3;
      if(lit){bq.globalCompositeOperation='copy';bq.drawImage(cone(),0,0);bq.globalCompositeOperation='source-in';const ox=bx-860,oy=560-172;const sx=Math.max(0,ox),sw=Math.min(VW,ox+900)-sx;if(sw>0)bq.drawImage(S.d,sx,oy,sw,460,sx-ox,0,sw,460);else bq.clearRect(0,0,900,460);g.save();g.globalAlpha=.92;g.drawImage(beam,ox,oy);g.restore()}
      sign(g,ev.alert&&t>2.5&&t<END-.7,t,night);
      const liAt=x=>lit?cl(1.15-(bx-x)/760)*(bx>x-60?1:0):0;
      // 動物走位
      const W0=-140,X1=655,Yv=752;let drawFront=null;const wf=t*9.5;
      const crossing=(u)=>[mix(X1,790,u),mix(Yv,446,u),mix(.88,.50,u)];
      if(t<2.5||(!near&&!ev.alert)){const x=ev.alert||near?mix(W0,X1,ease(t/2.5)*.55+cl(t/2.5)*.45):W0+t*(X1-W0)/2.5*(1);if(!ev.alert&&!near&&x>1720){}else drawFront=()=>animal(ev.k,wf,x,Yv,.88,false,liAt(x)*.9)}
      else if(near){if(t<3.1)drawFront=()=>animal('L',3,X1,Yv,.88,false,liAt(X1));else if(t<4.35){const u=(t-3.1)/1.25*.46,[x,y,s]=crossing(u);drawFront=()=>animal('L',wf,x,y,s,false,liAt(x))}else{const u=(t-4.35)/.62;if(u<1)drawFront=()=>animal('L',walk.leap,mix(717,470,u),mix(611,Yv,u)-Math.sin(u*Math.PI)*92,mix(.72,.88,u),true,.9*(1-u*.4));else{const x=470-(t-4.97)*430;drawFront=()=>animal('L',t*17,x,Yv,.88,true,0)}}}
      else if(ev.k==='L'){const st=4.7;if(t<st)drawFront=()=>animal('L',3,X1,Yv,.88,false,liAt(X1)*.8);else{const u=(t-st)/2.6;if(u<1){const [x,y,s]=crossing(ease(u)*.4+u*.6);const im=()=>animal('L',wf,x,y,s,false,liAt(x));if(y<560)im();else drawFront=im}}}
      else drawFront=()=>animal('C',walk.sit,X1,Yv,.88,false,liAt(X1)*.8);
      const behind=near&&t>3.1&&t<5?true:false;
      if(near&&t>4.35){g.fillStyle='rgba(12,12,12,.5)';const x0=1820-(4.35-T0-.16)*700+66;g.fillRect(bx+66,572,Math.max(0,x0-bx-30),7);g.fillRect(bx+318,572,Math.max(0,x0-bx-30),7)}
      const car=()=>{if(bx<1900&&bx>-460)truck(g,bx,590,{lights:lit,brake,night,roll,pitch:brake&&t<(near?5.1:T0+2.1)?-.012:0})};
      if(behind&&t<4.35){drawFront&&drawFront();car()}else{car();drawFront&&drawFront()}
      if(lit){g.save();g.globalCompositeOperation='lighter';const r=g.createRadialGradient(bx+6,532,3,bx+6,532,130);r.addColorStop(0,'rgba(255,246,205,.95)');r.addColorStop(.25,'rgba(255,236,170,.35)');r.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=r;g.fillRect(bx-130,400,270,270);g.restore()}
      const fl=cl(1-Math.abs(t-2.12)/.16);camBox(g,fl,night);g.drawImage(fore,0,0);
      if(t>2.12&&!snapped){snapped=true;ev.onSnap&&ev.onSnap()}
      cue('car',T0-.3);if(ev.alert){cue('sign',2.5);if(!ev.ignore)cue('stop',T0+1.2);if(ev.k==='C'&&!ev.ignore)cue('honk',5.5);if(ev.k==='L')cue('safe',6.6)}if(near){cue('horn',4.0);cue('screech',4.35);cue('near',5.0)}
      if(night){const vg=g.createRadialGradient(800,460,420,800,460,1050);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,4,12,.62)');g.fillStyle=vg;g.fillRect(0,0,VW,VH)}
      if(t<END)requestAnimationFrame(frame);else done()}
    requestAnimationFrame(frame)})}
  return {init,play,VW,VH,get ready(){return ready},scene,truck}
})();
