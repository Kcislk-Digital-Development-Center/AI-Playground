// AI 本體，真的會學。分兩段，和 Teachable Machine 同一種做法：
//   眼睛（固定）：把照片切成 18×12 小塊，算出每塊像不像斑點、條紋、素色毛、暗處、落葉、草、綠葉、路面、資訊條、鐵網、泥地。事先練好，玩家改不動。
//   判斷（每次重練）：從零開始，用玩家給的照片與標籤做邏輯迴歸。它只知道哪些小塊跟哪個標籤常一起出現。
(function(root){
  const W=216,H=144,P=12,GX=18,GY=12,NP=GX*GY,F=26,K=11;
  const EYE=root.TR_EYE||null;
  // 每個小塊 26 個基本量：亮度、顏色、對比、四個方向的邊、深淺圓點、方向一致性，還有兩種大小的「深色圓點」和「深色長條」，以及周圍三格的紋路是不是同一個方向（條紋會，斑點不會）
  function base(px){ // px：RGBA，216×144
    const n=W*H,L=new Float32Array(n),out=new Float32Array(NP*F);for(let i=0;i<n;i++)L[i]=(px[i*4]*.3+px[i*4+1]*.59+px[i*4+2]*.11)/255;
    const blur=(s,r)=>{const m=Math.ceil(r*2.5),k=new Float32Array(2*m+1);let sum=0;for(let i=-m;i<=m;i++)sum+=k[i+m]=Math.exp(-i*i/(2*r*r));for(let i=0;i<=2*m;i++)k[i]/=sum;
      const t=new Float32Array(n),o=new Float32Array(n),row=new Float32Array(W+2*m),col=new Float32Array(H+2*m);
      for(let y=0;y<H;y++){const q=y*W;for(let x=0;x<W+2*m;x++)row[x]=s[q+(x<m?0:x>=W+m?W-1:x-m)];for(let x=0;x<W;x++){let a=0;for(let i=0;i<=2*m;i++)a+=row[x+i]*k[i];t[q+x]=a}}
      for(let x=0;x<W;x++){for(let y=0;y<H+2*m;y++)col[y]=t[(y<m?0:y>=H+m?H-1:y-m)*W+x];for(let y=0;y<H;y++){let a=0;for(let i=0;i<=2*m;i++)a+=col[y+i]*k[i];o[y*W+x]=a}}return o};
    const s0=blur(L,.8),s1=blur(L,2),s3=blur(L,6);
    // 兩個方向都往下凹是圓點，只有一個方向凹是長條
    const curve=(s,d)=>{const a=new Float32Array(n),b=new Float32Array(n),c=new Float32Array(n);for(let y=d;y<H-d;y++)for(let x=d;x<W-d;x++){const i=y*W+x,q=s[i]*2,xx=s[i-d]+s[i+d]-q,yy=s[i-d*W]+s[i+d*W]-q,xy=(s[i-d*W-d]+s[i+d*W+d]-s[i-d*W+d]-s[i+d*W-d])/4,t=(xx+yy)/2,r=Math.sqrt((xx-yy)*(xx-yy)/4+xy*xy),hi=t+r,lo=t-r;a[i]=lo>0?lo:0;b[i]=hi>0?hi-a[i]:0;c[i]=lo<0?-lo-(hi<0?-hi:0):0}return [a,b,c]};
    const [ba,la,wa1]=curve(s0,2),[bb,lb]=curve(s1,4);
    for(let gy=0;gy<GY;gy++)for(let gx=0;gx<GX;gx++){const o=(gy*GX+gx)*F;let m=0,mm=0,ch=0,ge=0,wa=0,d1p=0,d1n=0,d2p=0,d2n=0,jx=0,jy=0,jc=0,e0=0,e1=0,c1=0,c2=0,c3=0,c4=0,c5=0,mn=9,mx=-9;
      for(let y=gy*P;y<gy*P+P;y++)for(let x=gx*P;x<gx*P+P;x++){const i=y*W+x,r=px[i*4]/255,g=px[i*4+1]/255,b=px[i*4+2]/255,l=L[i];m+=l;mm+=l*l;ch+=Math.max(r,g,b)-Math.min(r,g,b);ge+=g-(r+b)/2;wa+=r-b;
        const xl=x>0?i-1:i,xr=x<W-1?i+1:i,yu=y>0?i-W:i,yd=y<H-1?i+W:i,dx=s0[xr]-s0[xl],dy=s0[yd]-s0[yu];jx+=dx*dx;jy+=dy*dy;jc+=dx*dy;e0+=Math.abs(dx+dy);e1+=Math.abs(dx-dy);
        const a=s1[i]-s0[i],c=s3[i]-s1[i];a>0?d1p+=a:d1n-=a;c>0?d2p+=c:d2n-=c;c1+=ba[i];c2+=la[i];c3+=wa1[i];c4+=bb[i];c5+=lb[i];const q=s1[i];if(q<mn)mn=q;if(q>mx)mx=q}
      const N=P*P,co=Math.sqrt((jx-jy)*(jx-jy)+4*jc*jc),tr=jx+jy+1e-4;m/=N;
      out[o]=m;out[o+1]=ch/N;out[o+2]=ge/N*4;out[o+3]=wa/N*2;out[o+4]=Math.sqrt(Math.max(mm/N-m*m,0))*3;out[o+5]=Math.sqrt(jx/N)*6;out[o+6]=Math.sqrt(jy/N)*6;out[o+7]=e0/N*5;out[o+8]=e1/N*5;out[o+9]=co/tr;out[o+10]=d1p/N*20;out[o+11]=d1n/N*20;out[o+12]=d2p/N*12;out[o+13]=d2n/N*12;out[o+14]=mn;out[o+15]=mx;out[o+16]=c1/N*14;out[o+17]=c2/N*9;out[o+18]=c3/N*9;out[o+19]=c4/N*14;out[o+20]=c5/N*9;out[o+21]=c1/(c1+c2+.02);out[o+22]=c4/(c4+c5+.02)}
    const bd=new Float32Array(n),J=new Float32Array(NP*3);for(let i=0;i<n;i++)bd[i]=s0[i]-s3[i];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,dx=bd[i+1]-bd[i-1],dy=bd[i+W]-bd[i-W],o=(((y/P)|0)*GX+((x/P)|0))*3;J[o]+=dx*dx;J[o+1]+=dy*dy;J[o+2]+=dx*dy}
    for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){let a=0,b=0,c=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=GX||Y>=GY)continue;const o=(Y*GX+X)*3,w=(u||v)?.6:1;a+=J[o]*w;b+=J[o+1]*w;c+=J[o+2]*w}const t=a+b+.02,o=(y*GX+x)*F;out[o+23]=Math.sqrt((a-b)*(a-b)+4*c*c)/t;out[o+24]=Math.sqrt(t/(5.8*P*P))*8;out[o+25]=(a-b)/t}
    return out}
  function ctx(b){const o=new Float32Array(NP*F*2);for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){const i=y*GX+x;let c=0;const s=new Float32Array(F);for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=GX||Y>=GY)continue;c++;const j=(Y*GX+X)*F;for(let f=0;f<F;f++)s[f]+=b[j+f]}for(let f=0;f<F;f++){o[i*F*2+f]=b[i*F+f];o[i*F*2+F+f]=s[f]/c}}return o}
  // 眼睛：每塊 → K 種紋理各占多少
  function look(px){const E=root.TR_EYE||EYE,x=ctx(base(px)),D=F*2,Hd=E.h,out=new Float32Array(NP*K),h=new Float32Array(Hd),z=new Float32Array(K);
    for(let i=0;i<NP;i++){for(let j=0;j<Hd;j++){let a=E.b1[j];for(let d=0;d<D;d++)a+=(x[i*D+d]-E.mu[d])/E.sd[d]*E.w1[d*Hd+j];h[j]=a>0?a:0}
      let mx=-1e9;for(let k=0;k<K;k++){let a=E.b2[k];for(let j=0;j<Hd;j++)a+=h[j]*E.w2[j*K+k];z[k]=a;if(a>mx)mx=a}let s=0;for(let k=0;k<K;k++){z[k]=Math.exp(z[k]-mx);s+=z[k]}let q=0;for(let k=0;k<K;k++){z[k]=(z[k]/s)**2;q+=z[k]}for(let k=0;k<K;k++)out[i*K+k]=z[k]/q}
    // 毛皮要連著看：附近兩格內哪一種花紋占多數，這一塊的毛就偏向哪一種
    const f=out.slice();for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){const i=y*GX+x,a=f[i*K]+f[i*K+1]+f[i*K+2];if(a<.02)continue;const s=[0,0,0];let n=0;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=GX||Y>=GY)continue;const w=Math.exp(-(u*u+v*v)/(2*(root.TR_VR||2.2)**2)),j=(Y*GX+X)*K;for(let k=0;k<3;k++)s[k]+=f[j+k]*w;n+=w}
      const m=(s[0]+s[1]+s[2])/n,g=m/(m+(root.TR_VM??.15)),q=s.map(v=>v**(root.TR_VP||2)),t=q[0]+q[1]+q[2]||1;for(let k=0;k<3;k++)out[i*K+k]=a*q[k]/t*g*1.3}return out}
  const pool=m=>{const v=new Float64Array(K);for(let i=0;i<NP;i++)for(let k=0;k<K;k++)v[k]+=m[i*K+k]/NP;return v};
  // 判斷：邏輯迴歸。data：[{map 或 v, y:1 石虎/0 家貓}]。回傳每一回合的權重，讓畫面能照實播放學習過程。
  const HY={steps:240,lr:1.6,l2:.0006,l1:.01};
  let SC=Float64Array.from([26.1,27.8,33.9,5.7,5.6,5,14.9,7.8,0,9.6,12.8]); // l1：逼它只留下最有用的線索（人也一樣，有捷徑就不看細節）
  function train(data,opt={}){const o={...HY,...opt},n=data.length,X=data.map(d=>d.v||pool(d.map)),mu=new Float64Array(K);X.forEach(v=>v.forEach((a,k)=>mu[k]+=a/n));let w=new Float64Array(K),b=0,mw=new Float64Array(K),mb=0;const hist=[];
    const S=o.sc||SC; const wt=data.map(d=>1/data.filter(e=>e.y===d.y).length/2); // 兩類各占一半
    const snap=()=>hist.push({w:Float64Array.from(w),b,mu,sc:S});snap();
    for(let t=0;t<o.steps;t++){const g=new Float64Array(K);let gb=0;for(let i=0;i<n;i++){let z=b;for(let k=0;k<K;k++)z+=w[k]*(X[i][k]-mu[k])*S[k];const e=(1/(1+Math.exp(-z))-data[i].y)*wt[i];gb+=e;for(let k=0;k<K;k++)g[k]+=e*(X[i][k]-mu[k])*S[k]}
      for(let k=0;k<K;k++){mw[k]=.9*mw[k]+g[k]+o.l2*w[k];w[k]-=o.lr*mw[k];w[k]=Math.sign(w[k])*Math.max(Math.abs(w[k])-o.lr*o.l1,0)}mb=.9*mb+gb;b-=o.lr*.5*mb;snap()}
    const m=hist[hist.length-1];return {...m,hist}}
  const logitV=(m,v)=>{let z=m.b;for(let k=0;k<K;k++)z+=m.w[k]*(v[k]-m.mu[k])*m.sc[k];return z},sig=z=>1/(1+Math.exp(-z));
  // 每一小塊替哪邊說話（正：石虎，負：家貓）。加起來再加上 b 就是最後的判斷，所以灰卡實驗是精確的。
  function parts(m,map){const o=new Float32Array(NP);for(let i=0;i<NP;i++){let z=0;for(let k=0;k<K;k++)z+=m.w[k]*(map[i*K+k]-m.mu[k])*m.sc[k];o[i]=z/NP}return o}
  // mask[i] 0..1：灰卡蓋住的比例；蓋住的地方以「平均值」代入，等於沒有消息
  function judge(m,map,mask){const p=parts(m,map);let z=m.b;for(let i=0;i<NP;i++)z+=p[i]*(mask?1-mask[i]:1);return {z,p:sig(z)}}
  const api={set scale(v){SC=Float64Array.from(v)},get scale(){return SC},W,H,P,GX,GY,NP,K,F,HY,base,ctx,look,pool,train,logitV,parts,judge,sig};if(typeof module!=='undefined')module.exports=api;else root.TRBrain=api;
})(typeof window!=='undefined'?window:globalThis);
