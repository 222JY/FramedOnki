import{n as e,y as t}from"./BaseLayout.astro_astro_type_script_index_0_lang.D7yIquxd.js";import{$ as n,Ct as r,E as i,L as a,N as o,S as s,W as c,_ as l,_t as u,bt as d,d as f,it as p,m,ot as h,vt as g,w as _}from"./three.BWxXHYtJ.js";import{A as v,D as y,M as b,d as x,j as S,k as C,s as w}from"./textures.DM9u2HLl.js";import{n as T}from"./selection.xyZl4ML3.js";import{t as E}from"./program.CwTuw7ck.js";var D=Math.PI*2,O=32,k=(e,t)=>e-t*Math.floor(e/t);function A(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var j=(e,t,n)=>1-A(0,n,Math.abs(k(e-t+Math.PI,D)-Math.PI)),M=(e,t)=>k(t-e+Math.PI,D)-Math.PI,ee=[0,0,0];function te(e,t,n){let r=.2126*e[0]+.7152*e[1]+.0722*e[2],i=e[2]-r,a=e[0]-r,o=Math.atan2(a,i+1e-5),s=t.hue,c=j(o,-.45,.8),l=j(o,.3,.35),u=j(o,1.12,.5),d=j(o,3,.42),f=j(o,-2.8,.34),p=j(o,-2.3,.45),m=j(o,-1.3,.4),h=c*s[0]*1.6*M(o,-.2)+(f+p*.5)*s[2]*2.2*M(o,-2.36),g=1+s[0]*(c+l*.6+m*.7)+s[1]*u+s[2]*(p+f)-s[3]*d,_=Math.cos(h),v=Math.sin(h),y=(_*i-v*a)*g,b=(v*i+_*a)*g;r-=Math.hypot(y,b)*(c*.07+l*.05+u*.035)*t.dens;let x=ee;x[0]=r+b,x[2]=r+y,x[1]=(r-.2126*x[0]-.0722*x[2])/.7152;for(let e=0;e<3;e++){let n=Math.min(1,Math.max(0,x[e]));x[e]=n+(n*n*(3-2*n)-n)*t.con}let S=.2126*x[0]+.7152*x[1]+.0722*x[2],C=(1-S)*(1-S),w=A(.45,1,S),T=A(.72,1,S)*t.past;for(let t=0;t<3;t++){let r=x[t]+n.sh[t]*C+n.hi[t]*w;r+=(S+(r-S)*.8-r)*T,e[t]=n.lift[t]+Math.min(1,Math.max(0,r))*(1-n.lift[t])}}var N=new Map;function P(e,t,r){let i=[r,e.hue.join(),e.con,e.dens,e.past].join(`|`),a=N.get(i);if(a)return a;let s=O,c=new Uint8Array(1024*s*4),u=[0,0,0];for(let n=0;n<s;n++)for(let r=0;r<s;r++)for(let i=0;i<s;i++){u[0]=i/31,u[1]=n/31,u[2]=r/31,te(u,e,t);let a=(n*s*s+r*s+i)*4;c[a]=u[0]*255+.5,c[a+1]=u[1]*255+.5,c[a+2]=u[2]*255+.5,c[a+3]=255}return a=new l(c,1024,s,n),a.minFilter=a.magFilter=o,a.generateMipmaps=!1,a.needsUpdate=!0,N.set(i,a),a}var F={dream:{lift:[.02,.016,.055],sh:[-.02,.004,.03],hi:[.016,-.009,.012],haze:[.92,.74,.96],la:[1,.34,.72],lb:[.24,.4,1],vig:[.56,.6,.94],glow:[1,.58,.88]},noir:{lift:[.012,.012,.042],sh:[-.02,-.006,.042],hi:[.02,-.008,.028],haze:[.42,.46,.92],la:[.95,.24,.55],lb:[.2,.3,1],vig:[.48,.5,.84],glow:[.85,.6,1]},gum:{lift:[.03,.042,.05],sh:[-.02,.012,.022],hi:[.022,-.006,.016],haze:[.84,1,.93],la:[1,.44,.78],lb:[.34,1,.72],vig:[.62,.72,.8],glow:[1,.72,.9]}},I={thr:.8,knee:.14,mist:.012,b1:.34,b2:.24,st:.7,sThr:.84,sIso:.5,fall:.2,chr:.8,scan:.42,scanCss:3.5,gap:.2,led:.09,grain:.032,vig:.24,leak:.12,iri:.3,con:.2,dens:1.3,past:.3,hue:[.24,.18,.16,.3],haze:[.5,.16,0,0]},L={heroCanvas:{thr:.82,b1:.3,b2:.2,mist:.006,haze:[.52,.14,.06,0]},cineCanvas:{thr:.78,b1:.36,b2:.28,mist:.016,haze:[.5,.2,0,.04]},worldCanvas:{thr:.84,b1:.3,b2:.2,haze:[.42,.16,.05,0]},gbCanvas:{thr:.76,b1:.34,b2:.22,leak:0,vig:0},helloCanvas:{thr:.72,b1:.44,b2:.36,mist:.02,haze:[.5,.2,0,.05]},tvCanvas:{thr:.76,b1:.42,b2:.32,mist:.02,haze:[.5,.2,0,.07]}},R=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`,z=`
  const vec3 LW = vec3(.2126, .7152, .0722);`,B=`
  uniform sampler2D tSource;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee, uMist;
  varying vec2 vUv;
  ${z}
  // what of the tap at offset o glows
  vec3 brightTap(vec2 o) {
    vec3 c = texture2D(tSource, vUv + o * uTexel).rgb;
    float l = mix(dot(c, LW), max(c.r, max(c.g, c.b)), .3);
    return c * (smoothstep(uThreshold - uKnee, uThreshold + uKnee, l) + uMist);
  }

  // the brighter a tap, the less it counts: one hot pixel cannot make the glow flicker
  float tapWeight(vec3 c) {
    return 1. / (1. + 2. * dot(c, LW));
  }

  void main() {
    vec3 a = brightTap(vec2(-1., -1.));
    vec3 b = brightTap(vec2(1., -1.));
    vec3 c = brightTap(vec2(-1., 1.));
    vec3 d = brightTap(vec2(1., 1.));
    float wa = tapWeight(a);
    float wb = tapWeight(b);
    float wc = tapWeight(c);
    float wd = tapWeight(d);
    gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.);
  }`,V=`
  uniform sampler2D tSource;
  uniform vec2 uBlurStep;
  varying vec2 vUv;
  void main() {
    vec2 o1 = uBlurStep * 1.384615, o2 = uBlurStep * 3.230769;
    vec3 c = texture2D(tSource, vUv).rgb * .227027
      + (texture2D(tSource, vUv + o1).rgb + texture2D(tSource, vUv - o1).rgb) * .316216
      + (texture2D(tSource, vUv + o2).rgb + texture2D(tSource, vUv - o2).rgb) * .070270;
    gl_FragColor = vec4(c, 1.);
  }`,H=`
  uniform sampler2D tSource, tGlow;
  uniform vec2 uTexel;
  uniform float uThreshold, uIsolation;
  varying vec2 vUv;
  ${z}
  float peak(vec3 c) {
    return mix(dot(c, LW), max(c.r, max(c.g, c.b)), .6);
  }

  void main() {
    vec2 h = uTexel * .5;
    vec3 a = texture2D(tSource, vUv - h).rgb;
    vec3 b = texture2D(tSource, vUv + vec2(h.x, -h.y)).rgb;
    vec3 c = texture2D(tSource, vUv + vec2(-h.x, h.y)).rgb;
    vec3 d = texture2D(tSource, vUv + h).rgb;
    vec3 m = a;
    float pm = peak(a), p = peak(b);
    if (p > pm) { pm = p; m = b; }
    p = peak(c);
    if (p > pm) { pm = p; m = c; }
    p = peak(d);
    if (p > pm) { pm = p; m = d; }
    float s = clamp((pm - uThreshold - peak(texture2D(tGlow, vUv).rgb) * uIsolation) / (1. - uThreshold),
      0., 1.);
    gl_FragColor = vec4(mix(vec3(1.), m / max(max(m.r, max(m.g, m.b)), 1e-3), .4) * s, 1.);
  }`,U=`
  uniform sampler2D tSpecks;
  uniform vec2 uTexel;
  uniform float uFalloff;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tSpecks, vUv).rgb * 1.6;
    for (int i = 1; i <= 6; i++) {
      float k = float(i) * (.8 + .2 * float(i));
      float w = exp(-k * uFalloff) * (1. - k * .09) * (.75 + .12 * float(i));
      vec2 dx = vec2(uTexel.x * k, 0.);
      vec2 dy = vec2(0., uTexel.y * k);
      c += (texture2D(tSpecks, vUv + dx).rgb + texture2D(tSpecks, vUv - dx).rgb
        + texture2D(tSpecks, vUv + dy).rgb + texture2D(tSpecks, vUv - dy).rgb) * w;
    }
    gl_FragColor = vec4(min(c, vec3(1.)), 1.);
  }`,ne=`
  uniform sampler2D tSource, tGlowQuarter, tGlowEighth, tStars, tLut;
  uniform vec2 uResolution;
  uniform float uTime, uSeed, uAspect;
  uniform float uGlowQuarter, uGlowEighth, uStars, uChroma, uScanlines, uScanPitch, uScanGap, uScanMean;
  uniform float uLedMask, uLedScale, uExactPixels, uGrain, uVignette, uLightLeak, uIridescence;
  uniform vec3 uHazeColor, uLeakColorA, uLeakColorB, uVignetteColor, uGlowColor;
  uniform vec4 uHazeBand, uLeakMotion;
  varying vec2 vUv;
  ${z}

  float grainHash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * .1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  // the colour grade, read from a 32x32x32 table baked on the CPU (grade.js): two taps instead of the maths
  vec3 lut(vec3 c) {
    c = clamp(c, 0., 1.) * 31.;
    float b0 = floor(c.b);
    float b1 = min(b0 + 1., 31.);
    float x = c.r + .5;
    float y = (c.g + .5) / 32.;
    vec3 lower = texture2D(tLut, vec2((b0 * 32. + x) / 1024., y)).rgb;
    vec3 upper = texture2D(tLut, vec2((b1 * 32. + x) / 1024., y)).rgb;
    return mix(lower, upper, c.b - b0);
  }

  void main() {
    vec2 uv = vUv, px = gl_FragCoord.xy;
    float ex = uv.x - .5, ey = uv.y - .5;
#ifdef LK_LOW
    vec4 s = texture2D(tSource, uv);
#else
    // chroma fringe: red and blue one way, green the other (magenta and green edges, never yellow)
    vec2 d = vec2(uChroma * (1. + 5. * ex * ex) / uResolution.x, 0.);
    vec4 sa = texture2D(tSource, uv + d), sb = texture2D(tSource, uv - d);
    vec4 s = vec4(sa.r, sb.g, sa.b, max(sa.a, sb.a));
#endif
    float a = s.a;
    vec3 xl = max(s.rgb - a, 0.); // light beyond what alpha covers (additive glows over a see-through canvas)
    vec3 c = a > .002 ? min(s.rgb, vec3(a)) / a : vec3(0.);
    c = lut(c);
    float l = dot(c, LW);
    float band = uv.y - uHazeBand.x;
    float hz = uHazeBand.z * exp(-band * band / (uHazeBand.y * uHazeBand.y))
      + uHazeBand.w * smoothstep(.5, 0., uv.y);
    c = mix(c, uHazeColor, clamp(hz * (1. - .6 * l), 0., 1.));
    c = c * a + xl;

    // the glow: pink, and holographic where it is broad (pink / ice cyan / violet drifting across the picture)
    vec3 g = texture2D(tGlowQuarter, uv).rgb * uGlowQuarter;
#ifndef LK_LOW
    g += texture2D(tGlowEighth, uv).rgb * uGlowEighth;
#endif
    float gl = dot(g, LW);
#ifdef LK_LOW
    g = mix(g, gl * uGlowColor * 1.15, uIridescence);
#else
    float ph = uv.x * .6 + uv.y * .4 + uTime * .012 + gl * .6;
    vec3 iri = vec3(1., .42, .78) * max(0., cos(6.2832 * ph)) + vec3(.38, .86, 1.) * max(0., cos(6.2832 * (ph - .3333)))
      + vec3(.62, .48, 1.) * max(0., cos(6.2832 * (ph - .6667)));
    g = mix(g, gl * mix(uGlowColor, iri, .55) * 1.15, uIridescence);
#endif
    g *= 1. - .75 * smoothstep(.2, .95, dot(c, LW) / max(a, .002)); // glow spills into what is darker than it
#ifndef LK_LOW
    g += texture2D(tStars, uv).rgb * uStars * (.86 + .34 * sin(uTime * 2.1 + uv.x * 31. + uv.y * 17.));
#endif
    g = min(g, 1.);
    c = 1. - (1. - c) * (1. - g);
    a = 1. - (1. - a) * (1. - max(g.r, max(g.g, g.b)));

#ifndef LK_LOW
    // light leak: two soft lights drifting off the corners
    vec2 as = vec2(uAspect, 1.), p1 = (uv - uLeakMotion.xy) * as, p2 = (uv - uLeakMotion.zw) * as;
    vec3 lk = uLeakColorA * exp(-dot(p1, p1) * 2.6) + uLeakColorB * exp(-dot(p2, p2) * 3.2);
    c = 1. - (1. - c) * (1. - lk * uLightLeak * a);
#endif
    // cobalt corners
    float v = smoothstep(.5, 1.42, length(vec2(ex, ey) * 2.));
    c *= mix(vec3(1.), uVignetteColor, uVignette * v);

    // the screen: scanlines (on bright parts the beam widens and fills the gap) and an RGB sub-pixel mask,
    // applied overlay-style: light moves between rows and dots, its mean is kept, black and white stay
    vec3 cu = c / max(a, .002);
    float L = dot(cu, LW);
    float fy = fract((px.y - .5) / uScanPitch), dy = min(fy, 1. - fy),
      dip = exp(-dy * dy / (uScanGap * uScanGap));
    float ms = 1. + uScanlines * mix(1., .62, smoothstep(.3, 1., L)) * (uScanMean - dip);
#ifdef LK_LOW
    vec3 m = vec3(ms);
#else
    vec3 ml;
    if (uExactPixels > .5) {
      float k = mod(floor(px.x / uLedScale), 3.);
      ml = 1. + uLedMask * vec3(k < .5 ? 2. : -1., abs(k - 1.) < .5 ? 2. : -1., k > 1.5 ? 2. : -1.);
    } else {
      ml = 1. + uLedMask * 1.4 * cos(6.2832 * (px.x / (3. * uLedScale) - vec3(0., .3333, .6667)));
    }
    vec3 m = ms * mix(vec3(1.), ml, .35 + .65 * v);
#endif
    cu = mix(cu * m, 1. - (1. - cu) * (2. - m), smoothstep(.25, .75, cu));
    cu += (grainHash(px + uSeed) - .5) * uGrain * (1. - .45 * L);
    gl_FragColor = vec4(clamp(cu, 0., 1.) * a, a);
  }`,W=new f;W.setAttribute(`position`,new s([-1,-1,0,3,-1,0,-1,3,0],3)),W.setAttribute(`uv`,new s([0,0,2,0,0,2],2));var G=new c(-1,1,1,-1,0,1),K=e=>({value:e}),q=()=>K(new g),J=()=>K(new m);function Y(e,t,n){return new h({uniforms:t,vertexShader:R,fragmentShader:e,defines:n||{},depthTest:!1,depthWrite:!1,blending:0})}var re=!0;function ie(){let e=new URLSearchParams(location.search).get(`look`);if(e===`0`)return!1;if(e===`1`)return!0;try{let e=localStorage.getItem(`onki-look`);if(e===`0`)return!1;if(e===`1`)return!0}catch{}return re}function X(e){let t=L[e.canvas&&e.canvas.id];if(!t)return e.look=null;let n=e.renderer,s=n.capabilities.isWebGL2,c=s&&n.extensions.has(`EXT_color_buffer_float`)?i:u,l=(e=c)=>new r(4,4,{type:e,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:o,magFilter:o}),f={app:e,renderer:n,gl:n.getContext(),webgl2:s,id:e.canvas.id,base:t,cfg:null,W:0,H:0,dpr:0,size:new g,origin:new g,frame:null,scene:new p,quarterA:l(),quarterB:l(),eighthA:l(),eighthB:l(),specks:b?null:l(u),stars:b?null:l(u)};return f.bright=Y(B,{tSource:K(null),uTexel:q(),uThreshold:K(.74),uKnee:K(.2),uMist:K(.05)}),f.blurH1=Y(V,{tSource:K(f.quarterA.texture),uBlurStep:q()}),f.blurV1=Y(V,{tSource:K(f.quarterB.texture),uBlurStep:q()}),f.blurH2=Y(V,{tSource:K(f.quarterA.texture),uBlurStep:q()}),f.blurV2=Y(V,{tSource:K(f.eighthB.texture),uBlurStep:q()}),b||(f.speck=Y(H,{tSource:K(null),tGlow:K(f.quarterA.texture),uTexel:q(),uThreshold:K(.5),uIsolation:K(1.2)}),f.star=Y(U,{tSpecks:K(f.specks.texture),uTexel:q(),uFalloff:K(.2)})),f.composite=Y(ne,{tSource:K(null),tGlowQuarter:K(f.quarterA.texture),tGlowEighth:K(f.eighthA.texture),tStars:K(f.stars?f.stars.texture:null),uResolution:q(),uTime:K(0),uSeed:K(0),uAspect:K(1.78),uGlowQuarter:K(.4),uGlowEighth:K(.4),uStars:K(0),uChroma:K(0),uScanlines:K(0),uScanPitch:K(3),uScanGap:K(.2),uScanMean:K(.35),uLedMask:K(0),uLedScale:K(1),uExactPixels:K(1),uGrain:K(0),uVignette:K(0),uLightLeak:K(0),uIridescence:K(0),tLut:K(null),uLeakMotion:K(new d),uHazeColor:J(),uLeakColorA:J(),uLeakColorB:J(),uVignetteColor:J(),uGlowColor:J(),uHazeBand:K(new d)},b?{LK_LOW:``}:null),f.mesh=new a(W,f.bright),f.mesh.frustumCulled=!1,f.scene.add(f.mesh),e.look=f,Z(f),f}function Z(e){let n=e.cfg=Object.assign({},I,e.base),r=F[t.state.look]||F.dream,i=e.composite.uniforms;e.bright.uniforms.uThreshold.value=n.thr,e.bright.uniforms.uKnee.value=n.knee,e.bright.uniforms.uMist.value=n.mist,e.speck&&(e.speck.uniforms.uThreshold.value=n.sThr,e.speck.uniforms.uIsolation.value=n.sIso,e.star.uniforms.uFalloff.value=n.fall),i.uGlowQuarter.value=b?n.b1+n.b2*.8:n.b1,i.uGlowEighth.value=n.b2,i.uStars.value=n.st,i.uScanlines.value=n.scan,i.uLedMask.value=n.led,i.uGrain.value=n.grain,i.uVignette.value=n.vig,i.uLightLeak.value=n.leak,i.uIridescence.value=n.iri,i.uHazeBand.value.fromArray(n.haze),i.tLut.value=P(n,r,t.state.look),i.uHazeColor.value.fromArray(r.haze),i.uLeakColorA.value.fromArray(r.la),i.uLeakColorB.value.fromArray(r.lb),i.uVignetteColor.value.fromArray(r.vig),i.uGlowColor.value.fromArray(r.glow),e.W=0}function ae(e,t,n){let r=e.cfg,i=e.app.dpr||1,a=Math.abs((window.devicePixelRatio||1)-i)<.03;e.W=t,e.H=n,e.dpr=i,e.frame&&e.frame.dispose(),e.frame=new _(t,n),e.frame.minFilter=e.frame.magFilter=o;let s=(e,t)=>Math.max(2,Math.round(e/t)),c=s(t,2),l=s(n,2),u=s(t,4),d=s(n,4),f=s(t,8),p=s(n,8);e.quarterA.setSize(u,d),e.quarterB.setSize(u,d),e.eighthA.setSize(f,p),e.eighthB.setSize(f,p),e.specks&&(e.specks.setSize(c,l),e.stars.setSize(c,l)),e.bright.uniforms.tSource.value=e.frame,e.bright.uniforms.uTexel.value.set(1/t,1/n),e.blurH1.uniforms.uBlurStep.value.set(1/u,0),e.blurV1.uniforms.uBlurStep.value.set(0,1/d),e.blurH2.uniforms.uBlurStep.value.set(2.2/u,0),e.blurV2.uniforms.uBlurStep.value.set(0,1.1/p),e.speck&&(e.speck.uniforms.tSource.value=e.frame,e.speck.uniforms.uTexel.value.set(1/t,1/n),e.star.uniforms.uTexel.value.set(1/c,1/l).multiplyScalar(Math.max(.75,i*.8)));let m=e.composite.uniforms,h=Math.max(3,Math.round(r.scanCss*i)),g=a?r.gap:Math.max(r.gap,.3),v=0;for(let e=0;e<h;e++){let t=e/h,n=Math.min(t,1-t);v+=Math.exp(-n*n/(g*g))}m.tSource.value=e.frame,m.uResolution.value.set(t,n),m.uAspect.value=t/n,m.uScanPitch.value=h,m.uScanGap.value=g,m.uScanMean.value=v/h,m.uExactPixels.value=+!!a,m.uLedScale.value=a?Math.max(1,Math.round(i)):Math.max(1,i*.85),m.uChroma.value=r.chr*i}function Q(e,t,n){e.mesh.material=t,e.renderer.setRenderTarget(n),e.renderer.render(e.scene,G)}function oe(e,t){let n=e.renderer,r=n.getRenderTarget();e.mesh.material=t,n.setRenderTarget(t===e.composite?null:e.quarterB);try{n.compile(e.scene,G);let r=n.properties.get(t).currentProgram;r&&r.getUniforms()}catch{}finally{n.setRenderTarget(r)}}function se(){let n={on:ie(),still:!!t.prefersReducedMotion,warmAt:0};document.documentElement.classList.toggle(`gl-look`,n.on);function r(e,t){if(!n.on)return;let r=e.look;if(r===void 0&&(r=X(e)),!r)return;let i=r.renderer;i.getDrawingBufferSize(r.size);let a=r.size.x|0,o=r.size.y|0;if(a<8||o<8)return;(a!==r.W||o!==r.H||e.dpr!==r.dpr)&&ae(r,a,o),i.setRenderTarget(null),r.webgl2&&r.gl.bindFramebuffer(r.gl.READ_FRAMEBUFFER,null),i.copyFramebufferToTexture(r.origin,r.frame);let s=i.getScissorTest();s&&i.setScissorTest(!1),Q(r,r.bright,r.quarterA),Q(r,r.blurH1,r.quarterB),Q(r,r.blurV1,r.quarterA),b||(Q(r,r.blurH2,r.eighthB),Q(r,r.blurV2,r.eighthA),r.cfg.st>0&&(Q(r,r.speck,r.specks),Q(r,r.star,r.stars)));let c=r.composite.uniforms,l=n.still?11:t;c.uLeakMotion.value.set(-.06+.05*Math.sin(l*.05),.95+.04*Math.sin(l*.037),1.06+.04*Math.cos(l*.043),.08+.05*Math.sin(l*.031)),c.uTime.value=l,c.uSeed.value=n.still?3.7:Math.floor(t*24)%61*1.618,Q(r,r.composite,null),s&&i.setScissorTest(!0)}let i=[];return t.addLoop(r=>{if(!n.on||!t.state.booted||r-n.warmAt<.7)return;if(n.warmAt=r,!i.length){let e=y.find(e=>e.look===void 0&&L[e.canvas&&e.canvas.id]&&e.tick);if(!e)return;let t=X(e);if(!t)return;for(let e of[t.bright,t.blurH1,t.speck,t.star,t.composite])e&&i.push([t,e]);return}let[a,o]=i.shift();e(()=>oe(a,o),2e3)}),t.on(`look`,()=>{for(let e of y)e.look&&Z(e.look)}),{after:r,get on(){return n.on},set(e){n.on=!!e;try{localStorage.setItem(`onki-look`,n.on?`1`:`0`)}catch{}document.documentElement.classList.toggle(`gl-look`,n.on),t.emit(`look3d`,n.on)},tune(e,t,n){let r=L[e];if(r){t&&typeof t==`object`?Object.assign(r,t):r[t]=n;for(let t of y)t.look&&t.look.id===e&&Z(t.look);return Object.assign({},I,r)}}}}var ce=[`dream`,`noir`,`gum`],$=!1;function le(){let e=Math.max(0,ce.indexOf(t.state.look));t.state.ver={crt:e,hand:e,teeth:e,world:e}}function ue(){if($)return;$=!0,w(),E(),v(),t.addLoop((e,t)=>{T(e,t),x.t.value=e,x.px.value=S}),le();let e=se();t.look=e,C(e)}export{ue as startKit};