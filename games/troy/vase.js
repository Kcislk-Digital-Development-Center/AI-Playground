// 把 2D 畫面貼到一只真的會轉的陶瓶上：圓柱曲面、釉面反光、陶土顆粒與開片。沒有 WebGL 時直接顯示 2D 畫面。
window.Vase = (() => {
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D S,W,N;uniform vec2 R;uniform float T,Z,rot,torch,dark,flash;uniform vec2 off;
float seg(float x,float a,float b){return smoothstep(a,b,x);}
float prof(float y){ // y:0 口緣 → 1 圈足
 float r=mix(.33,.30,seg(y,0.,.03));r=mix(r,.225,seg(y,.03,.055));r=mix(r,.235,seg(y,.055,.17));r=mix(r,.80,seg(y,.17,.36));r=mix(r,.86,seg(y,.34,.47));r=mix(r,.30,seg(y,.47,.95));r=mix(r,.40,seg(y,.945,.965));return r;}
vec3 clay(vec3 c,vec2 uv,float nd,float sp,float g){float l=dot(c,vec3(.3,.6,.1));float gl=1.-smoothstep(.08,.34,l);vec3 n=texture2D(N,uv).rgb;c*=mix(.93+.14*n.r,1.,gl*.6);c*=1.-.105*n.g*(1.-gl*.5);c*=nd;c+=sp*mix(.05,.26,gl)*vec3(1.,.9,.76)*(.75+.5*n.r);return c;}
void main(){vec2 p=(gl_FragCoord.xy/R-.5)*vec2(R.x/R.y,1.);float fl=1.+torch*(.05*sin(T*11.)+.04*sin(T*17.3)+.03*sin(T*29.));
 vec3 near;{ // 近看：畫面貼在圓柱面上
  float x=(v.x-.5)*2.,k=.80;float u=asin(x*k)/asin(k);float bow=1.+.035*x*x;vec2 q=vec2(.5+u*.5,.5+(v.y-.5)*bow);vec3 c=texture2D(S,clamp(q,0.,1.)).rgb;float nz=sqrt(1.-x*x*k*k);
  float nd=mix(.62,1.05,pow(nz,1.15))*(1.-.12*max(x,0.));float sp=exp(-pow((x+.46)*7.,2.))*.42+exp(-pow((x-.62)*13.,2.))*.12;sp*=smoothstep(0.,.25,v.y)*1.;
  near=clay(c,vec2(q.x*R.x/R.y,q.y)*1.15+vec2(off.x,0.),nd,sp,0.);if(torch>0.){float d=length((v-vec2(.5,.42))*vec2(1.25,1.));near*=mix(1.12,.62,smoothstep(.2,.82,d))*fl;}near*=1.-dark;}
 vec3 far=vec3(0.);if(Z<1.){ // 遠看：整只陶瓶
  float sc=mix(1.,3.1,Z*Z);vec2 o=mix(off,vec2(0.),Z);vec2 w=(p-o)/sc;w.y+=mix(0.,.02,Z);float y=.5-w.y/.90;
  float bgd=length(p-vec2(o.x-.1,.12));far=mix(vec3(.235,.135,.092),vec3(.052,.03,.024),smoothstep(0.,1.15,bgd));far*=1.-.35*smoothstep(-.30,-.5,p.y);
  float fy=(p.y+.452)*sc;far+=vec3(.10,.055,.035)*smoothstep(0.012,-.03,fy)*exp(-pow((p.x-o.x)*1.6,2.));far*=1.-.6*exp(-pow((p.x-o.x)*4.2,2.)-pow((p.y+.462)*26.,2.));
  vec2 h=vec2(abs(w.x)-.158,w.y-.297);float hd=abs(length(h*vec2(1.,.78))-.098);if(hd<.0165&&h.x>-.03){float a=hd/.0165;float s2=sqrt(1.-a*a);vec3 c=vec3(.105,.062,.05)*(.45+.8*s2)+vec3(.5,.42,.34)*pow(max(0.,s2-.72)/.28,3.)*(w.x<0.?.55:.22);far=c;}
  if(y>0.&&y<1.){float r=prof(y)*.45;float a=w.x/r;if(abs(a)<1.){float nz=sqrt(1.-a*a);float u=asin(a)/6.2832+rot;float dr=(prof(y+.006)-prof(y-.006))*.45/.0108;vec3 n=normalize(vec3(a,dr*1.0,nz));vec3 L=normalize(vec3(-.55,.62,.62));float df=max(0.,dot(n,L));vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(max(0.,dot(n,H)),42.)*1.5+pow(max(0.,dot(n,H)),9.)*.16;
   vec3 c=texture2D(W,vec2(fract(u),1.-y)).rgb;far=clay(c,vec2(u*4.,y*1.7),.2+.98*df,sp*.9,0.)*smoothstep(1.,.965,abs(a)*1.);far+=vec3(.16,.07,.04)*pow(1.-nz,3.)*max(0.,a)*.7;}}
  if(y>-.012&&y<=.012){float a=w.x/(.33*.45);float e=(y)/.012;if(a*a+e*e<1.){far=mix(far,vec3(.03,.017,.013),step(a*a*1.22+e*e*1.5,1.));}}
 }
 vec3 c=mix(far,near,smoothstep(.62,1.,Z));c+=flash;gl_FragColor=vec4(c,1.);}`;
  function noise() { // 顆粒（紅）與開片（綠）
    const n = 384, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d'), im = x.createImageData(n, n), P = [], g = 11; let sd = 9; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) P.push([(i + .1 + r() * .8) / g * n, (j + .1 + r() * .8) / g * n]);
    for (let y = 0; y < n; y++) for (let q = 0; q < n; q++) { let a = 1e9, b = 1e9; const gi = Math.floor(q / n * g), gj = Math.floor(y / n * g); for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const k = P[((gj + dj + g) % g) * g + (gi + di + g) % g]; let dx = Math.abs(k[0] - q), dy = Math.abs(k[1] - y); dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy); const d = Math.hypot(dx, dy); if (d < a) { b = a; a = d } else if (d < b) b = d } const o = (y * n + q) * 4; im.data[o] = 90 + r() * 120 + (r() > .994 ? 45 : 0); im.data[o + 1] = b - a < .9 ? 210 * (.35 + .65 * Math.abs(Math.sin(q * .03 + y * .05))) : 0; im.data[o + 2] = 0; im.data[o + 3] = 255 } x.putImageData(im, 0, 0); return cv;
  }
  function make(canvas, scene, wrap) {
    let gl; try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false }) } catch { } if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o };
    let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null } catch (e) { console.warn(e.message); return null }
    gl.useProgram(pr); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const k of ['S', 'W', 'N', 'R', 'T', 'Z', 'rot', 'torch', 'dark', 'flash', 'off']) U[k] = gl.getUniformLocation(pr, k);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const tex = (i, rep) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t };
    const tS = tex(0), tW = tex(1), tN = tex(2); gl.bindTexture(gl.TEXTURE_2D, tN); let nz = noise(); { const c2 = document.createElement('canvas'); c2.width = c2.height = 512; c2.getContext('2d').drawImage(nz, 0, 0, 512, 512); nz = c2 } gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, nz);
    gl.uniform1i(U.S, 0); gl.uniform1i(U.W, 1); gl.uniform1i(U.N, 2); let lost = false; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; canvas.style.display = 'none' });
    return { get lost() { return lost }, draw(o) { if (lost) return; gl.viewport(0, 0, canvas.width, canvas.height); if (o.z > .6) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, scene) } if (o.wrapDirty) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tW); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, wrap) }
      gl.uniform2f(U.R, canvas.width, canvas.height); gl.uniform1f(U.T, o.t); gl.uniform1f(U.Z, o.z); gl.uniform1f(U.rot, o.rot || 0); gl.uniform1f(U.torch, o.torch || 0); gl.uniform1f(U.dark, o.dark || 0); gl.uniform1f(U.flash, o.flash || 0); gl.uniform2f(U.off, o.offx || 0, o.offy || 0); gl.drawArrays(gl.TRIANGLES, 0, 3) } };
  }
  return { make };
})();
