// 自動相機：把「哪隻動物、什麼時候、站哪裡」合成一張照片。照片都在瀏覽器裡現拍現洗。
window.TRPhoto=(()=>{
  const {RNG,cvs,cl,mix,soft,nightForest,dayRoad,dayFence}=TRScene,W=720,H=480,BAR=32;
  const img={},bank={n:[],d:[],c:[]};let grainN,grainD;
  const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
  async function init(seed,need,onStep=()=>{}){ // need：{n:4,d:4} 每種場景（n 夜裡樹林、d 白天路面、c 鐵網前）要幾張背景
    const S=TR_SPRITES.S,ks=Object.keys(S),sum=Object.values(need).reduce((a,b)=>a+b,0),total=ks.length+sum;let n=0;const tick=async()=>{onStep(++n/total);if(n%3===0||n>ks.length)await new Promise(r=>setTimeout(r))};
    if(!img[ks[0]])for(const k of ks){img[k]={d:await load(S[k].d),n:await load(S[k].n)};await tick()}else n=ks.length;
    const paint={n:i=>nightForest(seed*31+i*7+1),d:i=>dayRoad(seed*17+i*11+2,960,640,{overcast:i%3===1,tone:(i*.37)%1}),c:i=>dayFence(seed*13+i*5+3)};for(const k in paint){bank[k]=[];for(let i=0;i<(need[k]||0);i++){bank[k].push(paint[k](i));await tick()}}
    grainN=grain(seed+5,30);grainD=grain(seed+6,13);
  }
  function grain(seed,a){const R=RNG(seed),c=cvs(W+80,H+80),g=c.getContext('2d'),d=g.createImageData(c.width,c.height);for(let i=0;i<d.data.length;i+=4){const v=(R()+R()-1)*a*2.2;d.data[i]=d.data[i+1]=d.data[i+2]=v>0?255:0;d.data[i+3]=Math.abs(v)}g.putImageData(d,0,0);return c}
  function moonPhase(date){const t=(new Date(date+'T12:00:00+08:00')-new Date('2026-12-09T08:52:00+08:00'))/864e5;return ((t%29.53)+29.53)%29.53/29.53} // 2026/12/9 為新月
  function moon(g,x,y,r,p){g.save();g.fillStyle='#4b4b4b';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#fff';g.beginPath();const k=Math.cos(p*2*Math.PI),wax=p<.5;g.arc(x,y,r,-Math.PI/2,Math.PI/2,!wax);g.ellipse(x,y,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,wax?k>0:k<0);g.fill();g.restore()}
  // 決定動物站的位置（沿用到剪影、灰卡實驗）
  function place(s){const sp=TR_SPRITES.S[s.animal],b=bank[s.time][s.bg%bank[s.time].length],z=s.zoom||1.12,sx=mix(0,960-960/z,s.ox??.5),sy=mix(0,640-640/z,s.oy??.6),k=720/(960/z);const fy=(b.foot*640-sy)*k+(s.dy||0),base=(s.scale||1)*mix(.86,1.10,cl((fy-230)/130)),w=sp.w*base*.80,h=sp.h*base*.80,fx=s.flip?1-sp.foot[0]:sp.foot[0];return {x:s.x*W-w*fx,y:fy-h*sp.foot[1],w,h,fy,b,sx,sy,sw:960/z,sh:640/z}}
  function animalCanvas(s,k='',pad=0){const p=place(s),c=cvs(W,H),g=c.getContext('2d');g.save();if(s.flip){g.translate(p.x+p.w,p.y);g.scale(-1,1);g.drawImage(img[s.animal][k||(s.time==='n'?'n':'d')],0,0,p.w,p.h)}else g.drawImage(img[s.animal][k||(s.time==='n'?'n':'d')],p.x,p.y,p.w,p.h);g.restore();return c}
  function shoot(s){ // s：照片規格 → 720×480 畫布
    const c=cvs(W,H),g=c.getContext('2d'),night=s.time==='n',p=place({...s,animal:s.animal||'L1'}),R=RNG(s.seed||1);g.imageSmoothingQuality='high';
    const back=im=>{g.save();if(s.bflip){g.translate(W,0);g.scale(-1,1)}g.drawImage(im,p.sx,p.sy,p.sw,p.sh,0,0,W,H);g.restore()};
    back(p.b.bg);
    if(s.animal){const cx=p.x+p.w/2,rw=p.w*.40,sh=g.createRadialGradient(0,0,2,0,0,1);sh.addColorStop(0,night?'rgba(0,0,0,.72)':'rgba(18,22,30,.62)');sh.addColorStop(.55,night?'rgba(0,0,0,.42)':'rgba(18,22,30,.34)');sh.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(cx+(night?0:p.w*.05),p.fy-3);g.scale(rw,p.h*.085+6);g.fillStyle=sh;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();
      let a=animalCanvas(s);if(s.motion){const m=cvs(W,H),q=m.getContext('2d');for(let i=-6;i<=6;i++){q.globalAlpha=.16;q.drawImage(a,i*s.motion,0)}a=m}g.drawImage(a,0,0);
      }
    if(!s.noGrass)back(p.b.fg);
    // 曝光
    const ex=s.exp??1;if(night){const l=g.createRadialGradient(W*.5,H*.60,20,W*.5,H*.56,W*.62);l.addColorStop(0,`rgba(255,255,255,${.10*ex})`);l.addColorStop(.5,'rgba(255,255,255,0)');l.addColorStop(1,'rgba(0,0,0,.50)');g.fillStyle=l;g.fillRect(0,0,W,H)}
    else{g.save();g.globalCompositeOperation='soft-light';g.fillStyle=ex>1?`rgba(255,246,214,${(ex-1)*1.6})`:`rgba(20,34,60,${(1-ex)*1.6})`;g.fillRect(0,0,W,H);g.restore();const l=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.66);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(10,14,10,.38)');g.fillStyle=l;g.fillRect(0,0,W,H)}
    if(s.blur){const q=soft(c,s.blur);g.drawImage(q,0,0)}
    if(s.fog){g.fillStyle=night?'rgba(210,214,216,.62)':'rgba(232,236,232,.70)';g.fillRect(0,0,W,H)}
    g.drawImage(night?grainN:grainD,R()*80|0,R()*80|0,W,H,0,0,W,H);
    bar(g,s);return c}
  function bar(g,s){const b=s.bar||{},col=b.color||'#0b0c0b';g.fillStyle=col;g.fillRect(0,H-BAR,W,BAR);g.fillStyle=b.ink||'#f3f3ee';g.font='600 17px Consolas,"Courier New",monospace';g.textBaseline='middle';const y=H-BAR/2+1;g.textAlign='left';g.fillText(b.cam||'CAM 03',14,y);g.fillText((b.temp??14)+'°C',118,y);moon(g,196,y-1,8,moonPhase(b.date||'2026-12-20'));g.textAlign='right';g.fillText((b.date||'2026-12-20').replace(/-/g,'/')+'  '+(b.time||'02:14'),W-14,y);g.textAlign='left'}
  return {W,H,BAR,init,shoot,place,animalCanvas,bank,img,moon,moonPhase,load}
})();
