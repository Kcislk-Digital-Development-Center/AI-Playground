// 水：光線、顏色吸收、霧、焦散、水面線。所有東西都用同一段著色器，畫面才會像泡在同一片海裡。
window.DiveWater = (() => {
  const T = THREE; T.ColorManagement.enabled = false;
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  function noiseTex(N = 256) {
    const out = new Uint8Array(N * N * 4), R = rng(7);
    for (let ch = 0; ch < 4; ch++) {
      const acc = new Float32Array(N * N); let amp = 1, sum = 0;
      for (let o = 0, g = [5, 9, 7, 24][ch]; o < 4; o++, g *= 2) { const v = Float32Array.from({ length: g * g }, R); for (let y = 0; y < N; y++)for (let x = 0; x < N; x++) { const fx = x / N * g, fy = y / N * g, ix = fx | 0, iy = fy | 0; let u = fx - ix, w = fy - iy; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const a = v[iy * g + ix], b = v[iy * g + (ix + 1) % g], c = v[(iy + 1) % g * g + ix], d = v[(iy + 1) % g * g + (ix + 1) % g]; acc[y * N + x] += amp * (a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w) } sum += amp; amp *= .5 }
      let lo = 9, hi = -9; for (const v of acc) { lo = Math.min(lo, v); hi = Math.max(hi, v) } for (let i = 0; i < N * N; i++)out[i * 4 + ch] = (acc[i] - lo) / (hi - lo) * 255;
    }
    return tex(out, N);
  }
  function causticTex(N = 256) { // 光網：F2-F1 距離場，邊界就是亮線
    const g = 7, R = rng(21), px = [], out = new Uint8Array(N * N * 4); for (let i = 0; i < g * g; i++)px.push([R(), R()]);
    for (let y = 0; y < N; y++)for (let x = 0; x < N; x++) { let fx = x / N * g, fy = y / N * g; const tx = x / N * 6.2832, ty = y / N * 6.2832; fx += .22 * Math.sin(ty * 2 + 1) + .12 * Math.sin(tx * 3 + ty); fy += .22 * Math.sin(tx * 2) + .12 * Math.sin(ty * 3 - tx); const ix = Math.floor(fx), iy = Math.floor(fy); let a = 9, b = 9; for (let j = -1; j < 2; j++)for (let i = -1; i < 2; i++) { const cx = ix + i, cy = iy + j, p = px[((cy % g + g) % g) * g + (cx % g + g) % g], d = Math.hypot(cx + p[0] - fx, cy + p[1] - fy); if (d < a) { b = a; a = d } else if (d < b) b = d } const e = b - a, v = Math.min(1, Math.exp(-e * 7.5) * 1.05 + .16 * Math.exp(-e * 1.8)); out.fill(v * 255, (y * N + x) * 4, (y * N + x) * 4 + 4) }
    return tex(out, N);
  }
  function tex(data, N) { const t = new T.DataTexture(data, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t }

  const U = { uTime: { value: 0 }, uDrift: { value: 0 }, uCam: { value: new T.Vector3() }, uFwd: { value: new T.Vector3(0, 0, -1) }, uSun: { value: new T.Vector3(.28, .86, -.42).normalize() }, uNoise: { value: null }, uCaus: { value: null }, uFlow: { value: 0 }, uDim: { value: 0 }, uRes: { value: new T.Vector2(1, 1) }, uFlat: { value: 0 } };
  const common = `
uniform float uTime,uFlow,uDrift,uDim,uFlat;uniform vec3 uCam,uFwd,uSun;uniform sampler2D uNoise,uCaus;
vec3 deepCol(float d){return vec3(.004,.072,.15)+vec3(.12,.60,.60)*exp(-d*vec3(.34,.088,.062));}
vec3 waterDir(vec3 dir,float depth){float d=max(0.,depth-dir.y*8.5+(1.-abs(dir.y))*.4);vec3 c=deepCol(d);float s=max(dot(dir,uSun),0.);c+=vec3(.16,.42,.38)*pow(s,5.)*exp(-depth*.055);return c*(1.-uDim*.55);}
float lap(vec3 p){return .010*sin(p.x*9.+uTime*1.3)+.007*sin(p.x*21.-uTime*2.1)+.012*sin(p.x*3.1+uTime*.8);}
float nearY(vec3 dir){vec3 p=uCam+dir*(.26/max(dot(dir,uFwd),.2));return p.y-lap(p);}
`;
  // 物體用：wp 世界座標、n 法線、base 原色、gloss 亮度
  const lit = `
float caustic(vec3 wp){vec2 q=wp.xz*.19+wp.y*vec2(.06,.04);float a=texture2D(uCaus,q+vec2(uTime*.018,uTime*.011)).r,b=texture2D(uCaus,q*1.27-vec2(uTime*.013,-uTime*.017)+.37).r;return min(a,b);}
vec3 waterLit(vec3 base,vec3 n,vec3 wp,float spec,float glow){
 vec3 v=uCam-wp;float dist=length(v);vec3 dir=-v/dist;float d=max(-wp.y,0.),cd=max(-uCam.y,0.);
 if(uFlat>.5){float k=dot(n,normalize(vec3(.35,.8,.55)))*.5+.5;return base*mix(vec3(.42,.5,.6),vec3(1.1,1.08,1.02),smoothstep(.12,.88,k));}
 float up=n.y*.5+.5,k=dot(n,uSun)*.5+.5;
 if(wp.y>.02&&uCam.y>-.3){vec3 sn=normalize(vec3(.42,.72,.62));float ka=dot(n,sn)*.5+.5;vec3 c=base*(mix(vec3(.46,.53,.60),vec3(.60,.68,.72),up)+vec3(1.,.92,.76)*pow(ka,2.2)*.74);c+=spec*pow(max(dot(reflect(dir,n),sn),0.),40.)*vec3(1.,.95,.85);float f=1.-exp(-dist*.0035);return mix(c,vec3(.72,.86,.9),f);}
 vec3 amb=mix(deepCol(max(0.,d-3.)),vec3(.42,.46,.48)*exp(-d*vec3(.05,.02,.018)),.45)*1.2,key=vec3(1.10,1.02,.9)*exp(-d*vec3(.045,.022,.018));
 vec3 c=base*(amb*(.35+.85*up)+key*(.18+pow(k,1.8)*.82));
 float ca=caustic(wp)*smoothstep(.45,.95,n.y)*exp(-d*.075);c+=base*key*ca*1.9;
 float lamp=max(dot(n,-dir),0.)*.85+.15;c+=base*vec3(1.,.93,.82)*lamp*.62*smoothstep(.4,3.5,cd)*exp(-dist*dist*.085);c+=spec*pow(max(dot(reflect(dir,n),uSun),0.),24.)*key*.7+glow*base;
 float fres=pow(1.-max(dot(n,-dir),0.),3.);c+=fres*deepCol(max(0.,d-5.))*.28*max(n.y+.55,0.);
 vec3 tr=exp(-dist*vec3(.074,.052,.046));return mix(waterDir(dir,cd),c*(1.-uDim*.45),tr);}
void splitClip(vec3 wp){vec3 dir=normalize(wp-uCam);if(abs(uCam.y)<.5&&wp.y<.03){if(nearY(dir)>0.)discard;}}
`;
  U.uNoise.value = noiseTex(); U.uCaus.value = causticTex();

  const bg = new T.ShaderMaterial({
    depthWrite: false, depthTest: false, uniforms: { ...U, uInv: { value: new T.Matrix4() } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=position.xy;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `precision highp float;varying vec2 vUv;uniform mat4 uInv;${common}
float N(vec2 p){return texture2D(uNoise,p).r;}
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.93,.90),vec3(.16,.52,.74),pow(h,.42));
 vec2 q=d.xz/(h+.12);float cl=N(q*.045+uTime*.0009)*.65+texture2D(uNoise,q*.12-uTime*.0012).g*.4;cl=smoothstep(.44,.74,cl)*smoothstep(.015,.14,h);c=mix(c,vec3(1.,.99,.95),cl*.85);
 float s=max(dot(d,uSun),0.);c+=vec3(1.,.86,.6)*(pow(s,350.)*2.+pow(s,14.)*.22);return c;}
float isle(float a){float x=a*3.;float h=.030*smoothstep(.95,.0,abs(x+1.35)/.95)+.017*smoothstep(1.4,.2,abs(x+.55)/1.2);h*=.72+.5*texture2D(uNoise,vec2(a*.9,.2)).r;return h;}
vec3 sea(vec3 d){float t=min(uCam.y/max(-d.y,.0008),900.);vec2 p=uCam.xz+d.xz*t;float f=exp(-t*.022);
 vec2 g=(texture2D(uNoise,p*.045+uTime*.012).rg-.5)*1.1+(texture2D(uNoise,p*.17-uTime*.021).gb-.5)*.8;g*=mix(.10,.42,f);vec3 n=normalize(vec3(g.x,1.,g.y));
 float fr=.04+.96*pow(1.-max(dot(n,-d),0.),4.);vec3 r=reflect(d,n);r.y=abs(r.y);vec3 body=mix(vec3(.02,.36,.46),vec3(.05,.56,.60),texture2D(uNoise,p*.012).r);
 vec3 c=mix(body,sky(normalize(r)),clamp(fr,0.,.82));c+=vec3(1.,.95,.8)*pow(max(dot(r,uSun),0.),90.)*1.6;return mix(c,vec3(.78,.9,.9),smoothstep(60.,700.,t)*.75);}
void main(){vec4 p=uInv*vec4(vUv,1.,1.);vec3 d=normalize(p.xyz/p.w-uCam);float ny=nearY(d),depth=max(-uCam.y,.02);vec3 c;
 bool under=uCam.y<-.4||(uCam.y<.4&&ny<0.);
 if(under){c=waterDir(d,depth);
  if(d.y>.012){float t=depth/d.y;vec2 P=uCam.xz+d.xz*t;vec2 g=texture2D(uNoise,P*.035+uTime*.02).rg-.5+(texture2D(uNoise,P*.11-uTime*.028).gb-.5)*.6;float cv=d.y+g.x*.34+g.y*.2;
   float w=smoothstep(.52,.80,cv);float net=min(texture2D(uCaus,P*.055+g*.10+uTime*.006).r,texture2D(uCaus,P*.071-g*.08-uTime*.005).r);
   vec3 tir=deepCol(1.2)*(.62+g.x*.9)+vec3(.35,.62,.6)*net*.8;vec3 win=mix(vec3(.42,.86,.88),vec3(.95,1.,.97),smoothstep(.75,1.05,cv+g.y*.3))+net*.35;
   vec3 s=mix(tir,win,w);s+=vec3(1.,.97,.85)*pow(max(dot(normalize(d+vec3(g.x,0.,g.y)*.22),uSun),0.),90.)*1.4;
   c=mix(c,s*(1.-uDim*.7),exp(-t*.062)*smoothstep(.012,.12,d.y));}
  vec3 u1=normalize(cross(uSun,vec3(0.,0.,1.))),v1=cross(uSun,u1);float a=atan(dot(d,u1),dot(d,v1)),r=acos(clamp(dot(d,uSun),-1.,1.));
  float ray=texture2D(uNoise,vec2(a*.42,uTime*.007)).r*texture2D(uNoise,vec2(a*1.15+.3,-uTime*.011)).g;ray=smoothstep(.22,.62,ray)*smoothstep(2.1,.35,r)*smoothstep(.0,.25,r);
  c+=ray*vec3(.20,.42,.38)*exp(-depth*.05)*(1.-uDim);
 }else{c=d.y>0.?sky(d):sea(d);float az=atan(d.x,-d.z);float h=isle(az)-uCam.y*.0015;if(d.y>-.002&&d.y<h){float g=texture2D(uNoise,vec2(az*4.,d.y*18.)).r;c=mix(mix(vec3(.20,.40,.36),vec3(.34,.52,.42),g),vec3(.72,.86,.87),.42);}}
 if(abs(uCam.y)<.4){float e=abs(ny)/fwidth(ny);c=mix(c,ny<0.?vec3(.80,.98,.94):vec3(.55,.86,.86),exp(-e*e*.05)*.75);if(ny<0.)c+=vec3(.10,.22,.2)*exp(ny*26.);}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`.replace('#include <colorspace_fragment>', '')
  });
  function material(o = {}) { // 給所有海裡的東西：vertex 可加動作，frag 可改顏色
    return new T.ShaderMaterial({
      side: o.side ?? T.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, vertexColors: false, uniforms: { ...U, ...(o.uniforms || {}) }, extensions: { derivatives: true },
      vertexShader: `${common}${o.vHead || ''}varying vec3 vN,vW;varying vec3 vC;
void main(){vec3 p=position,n=normal;vC=vec3(1.);mat4 M=modelMatrix;
#ifdef USE_INSTANCING
M=modelMatrix*instanceMatrix;
#endif
${o.vert || ''}
vec4 w=M*vec4(p,1.);${o.vWorld || ''}vW=w.xyz;vN=normalize(mat3(M)*n);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `precision highp float;${common}${lit}${o.fHead || ''}varying vec3 vN,vW;varying vec3 vC;
void main(){${o.noClip ? '' : 'splitClip(vW);'}vec3 n=normalize(vN);${(o.side === T.DoubleSide) ? 'if(!gl_FrontFacing)n=-n;' : ''}vec3 base=vC;float spec=0.,glow=0.,alpha=1.;
${o.frag || ''}
gl_FragColor=vec4(waterLit(base,n,vW,spec,glow),alpha);${o.after || ''}}`
    });
  }
  // 手套
  function gloveMaterial(base, accent, suit, noClip) {
    const c = h => ({ value: new T.Color(h) });
    return material({
      noClip, side: T.DoubleSide, uniforms: { cB: c(base), cA: c(accent), cS: c(suit) },
      vHead: 'attribute vec4 part;varying vec4 vP;varying vec3 vL;', vert: 'vP=part;vL=position;',
      fHead: 'uniform vec3 cB,cA,cS;varying vec4 vP;varying vec3 vL;',
      frag: `base=cB;float back=smoothstep(.1,-.35,vP.z),palm=smoothstep(.0,.5,vP.z);
if(vP.x>2.5){float t=vP.y;base=cB;if(t>.3)base=cS;if(t>.085&&t<.165)base=cA;if(t>.345&&t<.38)base=cB*.9;if(t>.38&&abs(vP.w)>.93)base=mix(cS,cB,.7);spec=.15;}
else if(vP.x>.5){float t=vP.y;float tip=smoothstep(.70,.74,t)*smoothstep(-.25,.05,vP.z);float dots=step(.32,length(fract(vec2(atan(vP.w,vP.z)*3.2,t*26.))-.5));base=mix(base,cA*(dots>.5?1.25:.85),tip*.92);
 float seam=smoothstep(.045,.02,abs(vP.z-.02))*step(.2,t);base*=1.-.30*seam;float kn=back*(.5+.5*cos(t*70.))*exp(-pow((t-.36)*13.,2.));kn+=back*(.5+.5*cos(t*80.))*exp(-pow((t-.62)*16.,2.));base*=1.-.22*kn;spec=.22;}
else{vec2 q=vL.xy-vec2(-.01,.56);float o=length(q*vec2(1.,.86));float ln=back*smoothstep(.022,.010,abs(o-.24));base=mix(base,cA,ln);float in_=back*smoothstep(.235,.225,o);base=mix(base,cB*1.07,in_);
 float dots=step(.30,length(fract(vL.xy*9.)-.5));float pd=palm*smoothstep(.5,.46,length((vL.xy-vec2(-.02,.58))*vec2(1.25,1.)));base=mix(base,cA*(dots>.5?1.25:.85),pd*.85);spec=.18;}
vec3 vd=normalize(uCam-vW);float nv=max(dot(n,vd),0.);if(uFlat>.5)nv=abs(n.z);base*=mix(.32,1.,smoothstep(.0,.52,nv));glow=.14;`
    });
  }
  return { U, rng, common, lit, bg, material, gloveMaterial };
})();
