// 背景畫家：每次開遊戲都用亂數重畫，所以照片每次不同。
window.TRScene=(()=>{
const RNG=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,mix3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,gray=(v,a=1)=>rgb([v,v,v],a);
const soft=(c,k=2)=>{const a=cvs(Math.max(1,c.width/k|0),Math.max(1,c.height/k|0)),g=a.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,a.width,a.height);const o=cvs(c.width,c.height),q=o.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(a,0,0,o.width,o.height);return o};
function leaf(g,x,y,l,w,a,fill,rib,shadow){g.save();g.translate(x,y);g.rotate(a);if(shadow){g.fillStyle=shadow;g.beginPath();g.moveTo(-l+l*.12,w*.7);g.quadraticCurveTo(l*.1,-w+w*.7,l*1.1,w*.7);g.quadraticCurveTo(l*.1,w*1.7,-l+l*.12,w*.7);g.fill()}
  g.fillStyle=fill;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.1,-w*1.25,l,0);g.quadraticCurveTo(-l*.1,w*1.25,-l,0);g.fill();if(rib&&l>4){g.strokeStyle=rib;g.lineWidth=Math.max(.5,l*.035);g.beginPath();g.moveTo(-l*.95,0);g.lineTo(l*.9,0);g.stroke()}g.restore()}
function blade(g,x,y,h,lean,w,c0,c1){const tx=x+lean,ty=y-h,cx=x+lean*.15,cy=y-h*.65;const gr=g.createLinearGradient(x,y,tx,ty);gr.addColorStop(0,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(cx-w*.6,cy,tx,ty);g.quadraticCurveTo(cx+w*.9,cy,x+w,y);g.fill()}
function frond(g,x,y,len,a,bend,col,colB,R){ // 蕨葉
  const n=Math.max(9,len/7|0);let px=x,py=y,an=a;for(let i=0;i<n;i++){const t=i/n;an+=bend/n;const nx=px+Math.cos(an)*len/n,ny=py+Math.sin(an)*len/n;g.strokeStyle=rgb(colB);g.lineWidth=Math.max(.6,len*.010*(1-t));g.beginPath();g.moveTo(px,py);g.lineTo(nx,ny);g.stroke();const L=len*.27*Math.sin(Math.PI*Math.min(1,t*.9+.16))*(1-t*.35);
    for(const s of [1,-1]){const aa=an+s*(1.15-.25*t),k=.78+R()*.4;leaf(g,nx+Math.cos(aa)*L*.5,ny+Math.sin(aa)*L*.5,L*.52,L*.115,aa,rgb(col.map(v=>v*k)))}px=nx;py=ny}}
function noiseTile(w,h,cell,R){const c=cvs(Math.ceil(w/cell)+2,Math.ceil(h/cell)+2),g=c.getContext('2d'),d=g.createImageData(c.width,c.height);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);const o=cvs(w,h),q=o.getContext('2d');q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(c,0,0,c.width*cell,c.height*cell);return o}
function cloud(w,h,R,cells=[120,48,18,6],al=[1,.5,.3,.18]){const o=cvs(w,h),g=o.getContext('2d');cells.forEach((c,i)=>{g.globalAlpha=al[i];g.drawImage(noiseTile(w,h,c,R),0,0)});g.globalAlpha=1;return o}
function trunk(g,x,y0,y1,w,v,R,tint=[1,1,1],lean=0){const gr=g.createLinearGradient(x-w,0,x+w,0);const c=k=>rgb(tint.map(t=>t*v*k));gr.addColorStop(0,c(.25));gr.addColorStop(.35,c(1));gr.addColorStop(.62,c(.85));gr.addColorStop(1,c(.2));g.fillStyle=gr;g.beginPath();g.moveTo(x-w*1.5,y1);g.quadraticCurveTo(x-w,y1-w*2,x-w+lean,y0);g.lineTo(x+w+lean,y0);g.quadraticCurveTo(x+w,y1-w*2,x+w*1.6,y1);g.fill();
  g.save();g.clip();for(let i=0;i<w*9;i++){const yy=mix(y0,y1,R()),xx=x+(R()*2-1)*w+lean*(y1-yy)/(y1-y0),L=4+R()*w*1.4;g.strokeStyle=R()<.6?rgb([0,0,0],.10+R()*.22):rgb(tint.map(t=>t*Math.min(255,v*1.7)),.10+R()*.2);g.lineWidth=.6+R()*w*.07;g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx+(R()-.5)*4,yy+L*.5,xx+(R()-.5)*5,yy+L);g.stroke()}
  for(let i=0;i<w*.35;i++){g.fillStyle=rgb(tint.map(t=>t*Math.min(255,v*1.9)),.10+R()*.16);g.beginPath();g.ellipse(x+(R()*2-1)*w*.8,mix(y0,y1,R()),w*(.08+R()*.22),w*(.05+R()*.16),0,0,7);g.fill()}g.restore()}

// 夜間樹林：紅外線閃光，近亮遠暗，全灰階
function nightForest(seed,W=960,H=640){const R=RNG(seed),bg=cvs(W,H),g=bg.getContext('2d'),hz=H*(.40+R()*.05);const cx=W*(.44+R()*.12);
  g.fillStyle=gray(7);g.fillRect(0,0,W,H);const far=g.createRadialGradient(cx,hz,10,cx,hz,W*.55);far.addColorStop(0,gray(34));far.addColorStop(1,gray(6));g.fillStyle=far;g.fillRect(0,0,W,H);
  const lit=(x,d)=>{const dx=(x-cx)/(W*.62);return cl(1.08-dx*dx*.95,.12,1.1)*mix(.16,1,Math.pow(d,.75))};
  // 遠處枝葉
  for(let i=0;i<2600;i++){const d=R()*.35,x=R()*W,y=hz-R()*hz*1.05+R()*30,v=mix(14,74,R()*R())*lit(x,.3+d);leaf(g,x,y,3+R()*8,1.5+R()*3,R()*6.3,gray(v,.8))}
  for(let i=0;i<6;i++){const x=R()*W;if(Math.abs(x-cx)<W*.07)continue;trunk(g,x,-10,hz+8+R()*20,5+R()*9,34*lit(x,.5),R,[1,1,1],(R()-.5)*40)}
  for(let i=0;i<2200;i++){const x=R()*W,y=hz-H*.06+R()*H*.09,v=mix(20,92,R()*R())*lit(x,.45);leaf(g,x,y,4+R()*9,2+R()*3.5,R()*6.3,gray(v,.9))}
  // 地面落葉
  const soil=cloud(W,H,R);g.save();g.beginPath();g.moveTo(0,hz+6);for(let x=0;x<=W;x+=30)g.lineTo(x,hz+Math.sin(x*.013+seed)*8+R()*4);g.lineTo(W,H);g.lineTo(0,H);g.clip();const sg=g.createLinearGradient(0,hz,0,H);sg.addColorStop(0,gray(30));sg.addColorStop(.5,gray(92));sg.addColorStop(1,gray(120));g.fillStyle=sg;g.fillRect(0,0,W,H);g.globalCompositeOperation='overlay';g.globalAlpha=.8;g.drawImage(soil,0,0);g.restore();
  const px=y=>W*.5+Math.sin(y*.006+seed)*60; // 獸徑：橫貫畫面，落葉較少
  for(let i=0;i<8200;i++){const t=Math.pow(i/8200,1.25),y=mix(hz+2,H+20,t),s=mix(2.4,19,Math.pow(t,1.35))*(.6+R()*.8),x=R()*(W+60)-30;const trail=Math.exp(-Math.pow((t-.52)/.13,2));if(R()<trail*.72)continue;const v=mix(52,205,R()*.75+.1)*lit(x,.28+t*.8)*(1-.15*trail);leaf(g,x,y,s*(.8+R()*.6),s*(.32+R()*.34),R()*6.3,gray(v),gray(Math.min(255,v*1.35),.5),gray(4,.5))}
  for(let i=0;i<60;i++){const t=R(),y=mix(hz+20,H,t),x=R()*W,L=10+t*70;g.strokeStyle=gray(150*lit(x,.3+t*.6),.75);g.lineWidth=1+t*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*L*2,y+(R()-.5)*L*.4);g.stroke()}
  // 中景大樹與蕨
  const bigs=1+(R()*2|0);for(let i=0;i<bigs;i++){const L=i%2?R()<.5:R()<.5,x=(L^i)?W*(.04+R()*.12):W*(.84+R()*.12);trunk(g,x,-10,hz+H*(.10+R()*.08),24+R()*20,120*lit(x,.75),R,[1,1,1],(R()-.5)*50)}
  const ferns=9;for(let i=0;i<ferns;i++){const side=R()<.5?R()*.3:.7+R()*.3,x=side*W,t=.10+R()*.25,y=mix(hz,H,t)+14,v=150*lit(x,.5+t);const n=5+R()*4|0;for(let k=0;k<n;k++){const a=-Math.PI/2+(k-(n-1)/2)*.42+(R()-.5)*.2,s=a>-Math.PI/2?1:-1;frond(g,x,y,H*(.10+t*.34)*(.8+R()*.4),a,s*(.7+R()*.6),[v,v,v],[v*.7,v*.7,v*.7],R)}}
  for(let i=0;i<420;i++){const x=R()*W,t=.05+R()*.42,y=mix(hz,H,t)+6;if(Math.abs(x-W*.5)<W*.28&&t>.2)continue;const v=165*lit(x,.4+t);blade(g,x,y,12+t*90*R(),(R()-.5)*50*t+4,.7+t*2.2,gray(v*.35),gray(v))}
  // 前景草
  const fg=cvs(W,H),f=fg.getContext('2d');const cl1=2+(R()*2|0);for(let c=0;c<cl1;c++){const X=(c%2?R()*.24:.76+R()*.24)*W;for(let i=0;i<34;i++){const v=mix(120,238,R());blade(f,X+(R()-.5)*W*.22,H+14,H*(.14+R()*.24),(R()-.5)*110,2+R()*3.6,gray(v*.35),gray(v))}}
  for(let i=0;i<70;i++){const v=mix(110,210,R());blade(f,R()*W,H+12,H*(.05+R()*.09),(R()-.5)*50,1.6+R()*2.4,gray(v*.4),gray(v))}
  if(R()<.75){const X=R()<.5?W*.02:W*.98;for(let k=0;k<4;k++)frond(f,X,H*1.04,H*(.22+R()*.14),-Math.PI/2+(X<W/2?1:-1)*(.1+k*.3),(X<W/2?1:-1)*.8,[176,176,176],[110,110,110],R)}
  const f2=soft(fg,2.4);return {bg,fg:f2,foot:mix(hz,H,.52)/H}}

// 白天的產業道路（水泥路面），彩色
const G1=[26,40,18],G2=[74,98,38],G3=[142,160,66],G4=[196,204,112];
function greens(R,k=1,l=R()){const c=l<.5?mix3(G1,G2,l*2):l<.85?mix3(G2,G3,(l-.5)/.35):mix3(G3,G4,(l-.85)/.15);return c.map((v,i)=>v*k*(.92+R()*.16)*(i===0?.96+R()*.16:1))}
function bank(g,W,y0,y1,R,n,k=1,warm=0){ // 路邊坡的樹叢與芒草
  for(let i=0;i<n;i++){const t=i/n,x=R()*(W+80)-40,y=mix(y0,y1,Math.pow(t,.8))+(R()-.5)*50,sun=cl(.30+.55*Math.sin(x*.0065+R()*.5)+.35*Math.sin(x*.021+y*.02)+R()*.4-.12*(1-t));const c=greens(R,k*mix(.42,1.12,sun),cl(R()*.55+sun*.42));if(warm)c[0]*=1+warm*.12;const s=mix(4,13,t)*(.6+R()*.9);leaf(g,x,y,s*1.3,s*(.24+R()*.34),R()*6.3,rgb(c),R()<.4?rgb(c.map(v=>v*1.25),.6):null)}}
function reeds(g,x,y,n,h,R,k=1,sp=60){for(let i=0;i<n;i++){const l=R(),c=mix3(greens(R,k,.3+l*.6),[190*k,170*k,104*k],R()<.25?.75:.12);const a=c.map(v=>v*.42);blade(g,x+(R()-.5)*sp,y+R()*6,h*(.55+R()*.6),(R()-.5)*h*.9,1.2+h*.010*(.6+R()),rgb(a),rgb(c))}}
function dayRoad(seed,W=960,H=640,opt={}){const R=RNG(seed),bg=cvs(W,H),g=bg.getContext('2d');const ry=H*(.44+R()*.04),rb=H*(.83+R()*.03),tone=opt.tone??R(),tilt=(R()-.5)*.05;
  g.fillStyle=rgb([34,48,24]);g.fillRect(0,0,W,H);const sk=g.createLinearGradient(0,0,0,ry);sk.addColorStop(0,rgb([206,214,190]));sk.addColorStop(.35,rgb([92,112,60]));sk.addColorStop(1,rgb([30,44,20]));g.fillStyle=sk;g.fillRect(0,0,W,ry+20);
  for(let i=0;i<230;i++){const x=R()*W,y=R()*ry*.98,r=30+R()*70,gr=g.createRadialGradient(x,y,2,x,y,r),c=greens(R,.62,R()*.55);gr.addColorStop(0,rgb(c,.55));gr.addColorStop(1,rgb(c,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}bank(g,W,-30,ry*.62,R,3200,.8,tone);for(let i=0;i<4;i++){const x=R()*W;trunk(g,x,-10,ry*.9,7+R()*13,120,R,[.92,.80,.62],(R()-.5)*60)}bank(g,W,ry*.25,ry+6,R,3400,1,tone);
  for(let i=0;i<9;i++)reeds(g,R()*W,ry+8,26,H*(.12+R()*.13),R,.95,80);
  // 路面
  g.save();g.beginPath();g.moveTo(-10,ry-tilt*W/2);g.lineTo(W+10,ry+tilt*W/2);g.lineTo(W+10,rb+tilt*W/2);g.lineTo(-10,rb-tilt*W/2);g.clip();const cA=mix3([172,164,146],[150,150,144],tone),rg=g.createLinearGradient(0,ry,0,rb);rg.addColorStop(0,rgb(cA.map(v=>v*.86)));rg.addColorStop(1,rgb(cA.map(v=>v*1.06)));g.fillStyle=rg;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='soft-light';g.globalAlpha=.75;g.drawImage(cloud(W,H,R,[160,50,14,4],[1,.55,.4,.35]),0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(let i=0;i<9000;i++){const y=mix(ry,rb+20,Math.pow(R(),.8)),t=(y-ry)/(rb-ry),v=R()<.5?mix(70,120,R()):mix(190,236,R());g.fillStyle=rgb([v,v*.97,v*.88],.16+R()*.25);g.fillRect(R()*W,y,1+t*2.2*R(),.7+t*1.2*R())}
  // 伸縮縫、裂縫、青苔
  const vx=W*(.3+R()*.4);for(let i=-3;i<5;i++){const x0=vx+i*W*.20,x1=vx+i*W*.46;g.strokeStyle=rgb([70,66,56],.6);g.lineWidth=2.2;g.beginPath();g.moveTo(x0,ry-5);g.lineTo(x1,rb+8);g.stroke();g.strokeStyle=rgb([222,216,198],.35);g.lineWidth=1.2;g.beginPath();g.moveTo(x0+2,ry-5);g.lineTo(x1+3,rb+8);g.stroke()}
  for(let c=0;c<4;c++){let x=R()*W,y=mix(ry+10,rb,R());g.strokeStyle=rgb([64,58,48],.55);g.lineWidth=1.1;g.beginPath();g.moveTo(x,y);for(let i=0;i<14;i++){x+=(R()-.4)*26;y+=(R()-.5)*12;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<900;i++){const e=R()<.5,y=e?ry+Math.pow(R(),2)*(rb-ry)*.22:rb-Math.pow(R(),2)*(rb-ry)*.16;g.fillStyle=rgb(greens(R,.8,.25+R()*.4),.10+R()*.22);g.beginPath();g.ellipse(R()*W,y,4+R()*22,1.5+R()*5,0,0,7);g.fill()}
  // 樹影與光斑
  if(!opt.overcast){const sh=cvs(W,H),s=sh.getContext('2d');s.fillStyle='rgba(30,38,52,1)';for(let b=0;b<8;b++){const bx=R()*W,by=mix(ry,rb,R()),bw=W*(.08+R()*.16);for(let i=0;i<130;i++){const a=R()*6.3,r=Math.sqrt(R());s.beginPath();s.ellipse(bx+Math.cos(a)*r*bw,by+Math.sin(a)*r*bw*.22,5+R()*15,2+R()*5,R()*.6,0,7);s.fill()}}g.save();g.globalAlpha=.42;g.drawImage(soft(sh,4),0,0);g.restore()}
  g.restore();
  for(let i=0;i<190;i++){const t=R(),y=mix(ry+4,rb,Math.pow(t,.8)),s=mix(3,10,t)*(.6+R()*.7),c=mix3([128,78,34],[196,150,72],R());leaf(g,R()*W,y,s,s*.42,R()*6.3,rgb(c),rgb(c.map(v=>v*1.2),.6),rgb([20,18,14],.35))}
  // 路緣近草
  for(let i=0;i<26;i++)reeds(g,R()*W,ry+6,9,H*(.035+R()*.05),R,.9,70);
  const vg=g.createLinearGradient(0,rb-6,0,H);vg.addColorStop(0,rgb([72,84,38]));vg.addColorStop(1,rgb([38,48,22]));g.fillStyle=vg;g.fillRect(0,rb+4,W,H-rb);for(let i=0;i<1500;i++){const y=mix(rb-2,H+24,Math.pow(R(),.8)),t=(y-rb)/(H-rb);blade(g,R()*W,y,14+t*40*R()+8,(R()-.5)*40,1.1+t*1.6,rgb(greens(R,.55,.3)),rgb(greens(R,1.02,.35+R()*.6)))}
  const fg=cvs(W,H),f=fg.getContext('2d'),n=2+(R()*2|0);for(let c=0;c<n;c++){const X=(c%2?R()*.22:.78+R()*.22)*W;reeds(f,X,H+14,42,H*(.20+R()*.14),R,1.02,W*.2)}for(let i=0;i<22;i++)reeds(f,R()*W,H+10,7,H*(.06+R()*.07),R,1,80);
  const f2=soft(fg,2.2);
  if(!opt.overcast){const s=g.createRadialGradient(W*(R()<.5?.05:.95),-H*.1,10,W*.5,0,W*.8);s.addColorStop(0,'rgba(255,244,200,.42)');s.addColorStop(1,'rgba(255,240,190,0)');g.globalCompositeOperation='screen';g.fillStyle=s;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  return {bg,fg:f2,foot:mix(ry,rb,.55)/H}}

// 鐵網圍籬：收容中心的籠舍、果園的圍籬都長這樣
function fence(g,W,y0,y1,step,R,k=1){g.save();g.beginPath();g.rect(0,y0-2,W,y1-y0+6);g.clip();for(const [dx,dy,col,lw] of [[2.5,2.5,'rgba(16,20,14,.40)',2.2],[0,0,rgb([176*k,182*k,178*k],.95),1.9],[-.6,-.6,rgb([232*k,236*k,230*k],.55),.8]]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(let x=-(y1-y0);x<W+(y1-y0);x+=step){g.moveTo(x+dx,y0+dy);g.lineTo(x+(y1-y0)+dx,y1+dy);g.moveTo(x+dx,y1+dy);g.lineTo(x+(y1-y0)+dx,y0+dy)}g.stroke()}g.restore()}
function dayFence(seed,W=960,H=640){const R=RNG(seed),bg=cvs(W,H),g=bg.getContext('2d'),hz=H*(.46+R()*.04);
  g.fillStyle=rgb([44,58,34]);g.fillRect(0,0,W,H);for(let i=0;i<260;i++){const x=R()*W,y=R()*hz,r=30+R()*80,gr=g.createRadialGradient(x,y,2,x,y,r),c=greens(R,.75,R()*.75);gr.addColorStop(0,rgb(c,.6));gr.addColorStop(1,rgb(c,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}bank(g,W,-20,hz,R,900,.8,R());const s1=soft(bg,3.2);g.drawImage(s1,0,0);
  const cA=mix3([134,112,82],[118,104,84],R()),gd=g.createLinearGradient(0,hz,0,H);gd.addColorStop(0,rgb(cA.map(v=>v*.72)));gd.addColorStop(1,rgb(cA.map(v=>v*1.06)));g.fillStyle=gd;g.fillRect(0,hz,W,H-hz);g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=.85;g.beginPath();g.rect(0,hz,W,H-hz);g.clip();g.drawImage(cloud(W,H,R),0,0);g.restore();
  for(let i=0;i<5200;i++){const t=Math.pow(R(),.8),y=mix(hz+2,H,t),v=R()<.5?mix(50,96,R()):mix(150,205,R());g.fillStyle=rgb([v,v*.86,v*.66],.2+R()*.3);g.fillRect(R()*W,y,1+t*3*R(),.8+t*1.8*R())}
  g.fillStyle=rgb([92,74,50]);g.fillRect(0,hz-13,W,17);for(let i=0;i<260;i++){g.fillStyle=rgb([R()<.5?50:140,R()<.5?40:112,R()<.5?28:80],.25);g.fillRect(R()*W,hz-13+R()*16,20+R()*60,1)}
  const st=26+R()*8;fence(g,W,-30,hz-8,st,R,.92);const px=W*(.12+R()*.2);for(let x=px;x<W;x+=W*(.36+R()*.06)){const gr=g.createLinearGradient(x-9,0,x+9,0);gr.addColorStop(0,rgb([86,92,88]));gr.addColorStop(.4,rgb([206,212,206]));gr.addColorStop(1,rgb([72,78,74]));g.fillStyle=gr;g.fillRect(x-8,-5,16,hz+10)}
  for(let i=0;i<950;i++){const t=Math.pow(R(),.7),y=mix(hz+8,H+8,t),L=mix(6,34,t)*(.6+R()*.7),x=R()*W,a=(R()-.5)*1.3+(R()<.5?0:Math.PI);const c=mix3([176,142,78],[232,206,138],R());g.strokeStyle=rgb([40,30,18],.3);g.lineWidth=.8+t*1.8;g.beginPath();g.moveTo(x+1.5,y+2);g.lineTo(x+Math.cos(a)*L+1.5,y+Math.sin(a)*L*.35+2);g.stroke();g.strokeStyle=rgb(c,.9);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*L,y+Math.sin(a)*L*.35);g.stroke()}
  const fg=cvs(W,H),f=fg.getContext('2d');for(let i=0;i<46;i++){const x=R()*W,y=H-R()*18,L=30+R()*50,a=(R()-.5)*.9;f.strokeStyle=rgb(mix3([186,152,84],[236,212,146],R()),.95);f.lineWidth=2.2+R()*2;f.beginPath();f.moveTo(x,y);f.lineTo(x+Math.cos(a)*L,y-Math.abs(Math.sin(a))*L*.5);f.stroke()}
  return {bg,fg:soft(fg,2),foot:mix(hz,H,.55)/H}}
return {fence,dayFence,RNG,cvs,cl,mix,mix3,rgb,gray,leaf,blade,frond,trunk,cloud,noiseTile,greens,bank,reeds,soft,nightForest,dayRoad}})();
