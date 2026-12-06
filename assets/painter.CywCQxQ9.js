var e={flow:0,sun:1,halo:2,tube:3},t={dream:{flow:[`#1a0cff`,`#86e52b`,`#ff2fb3`,`#07070d`,`#ffffff`],sun:[`#2a12d8`,`#ff2fb3`,`#ffb3d9`,`#07041c`,`#ffffff`],halo:[`#6a5cff`,`#ff2fb3`,`#86e52b`,`#0a0a12`,`#ffffff`],tube:[`#1500f5`,`#ff2fb3`,`#86e52b`,`#04021a`,`#ffffff`]},noir:{flow:[`#7a1218`,`#cfd8ff`,`#ff3b30`,`#07070d`,`#f2ead8`],sun:[`#3a0b12`,`#ff3b30`,`#cfd8ff`,`#060405`,`#f2ead8`],halo:[`#3a3a48`,`#ff3b30`,`#cfd8ff`,`#050506`,`#101016`],tube:[`#3a1014`,`#ff3b30`,`#cfd8ff`,`#050506`,`#f2ead8`]},gum:{flow:[`#1f5fd8`,`#9cff5a`,`#2f9a2c`,`#07070d`,`#ffffff`],sun:[`#1f5fd8`,`#38c9a4`,`#9cff5a`,`#06203f`,`#ffffff`],halo:[`#1f5fd8`,`#2f9a2c`,`#9cff5a`,`#06203f`,`#ffffff`],tube:[`#1f5fd8`,`#2f9a2c`,`#9cff5a`,`#041530`,`#ffffff`]}},n=[`uR`,`uM`,`uP`,`uT`,`uMode`,`uE`,`uA`,`uB`,`uC`,`uInk`,`uPap`],r=640,i=400,a=17.3;function o(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function s(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r}function c(e){let t=e.createProgram();if(e.attachShader(t,s(e,e.VERTEX_SHADER,`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`)),e.attachShader(t,s(e,e.FRAGMENT_SHADER,`
precision mediump float;
uniform vec2 uR, uM, uP;
uniform float uT, uMode, uE;
uniform vec3 uA, uB, uC, uInk, uPap;

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 7.1; a *= .5; } return s; }

// a dark studio: two lamps drifting on black, a third under the pointer; black at the very top
vec3 studio(vec2 uv, float t) {
  float as = uR.x / uR.y;
  vec2 p = (uv - .5) * vec2(as, 1.), m = (uM - .5) * vec2(as, 1.);
  vec2 q = p + vec2(fbm(p * 1.1 + t * .045), fbm(p * 1.1 - t * .035 + 3.)) * .55 - .27;
  float l1 = exp(-length(q - vec2(.66, -.36)) * 2.7), l2 = exp(-length(q - vec2(-.8, .12)) * 3.1), l3 = exp(-length(p - m) * 3.6) * (.16 + uE * .6);
  float top = smoothstep(1., .45, uv.y);
  vec3 c = uInk + (uA * l1 * .8 + uC * l2 * .42 + uB * l3 * .3) * top;
  return c;
}

// the Miami evening
vec3 sun(vec2 uv, float t) {
  float as = uR.x / uR.y, hz = .44;
  vec3 c;
  if (uv.y > hz) {
    float k = (uv.y - hz) / (1. - hz);
    c = mix(uC, uB, smoothstep(0., .42, k));
    c = mix(c, uA, smoothstep(.28, .78, k));
    c = mix(c, uInk, smoothstep(.62, 1.12, k));
    vec2 sp = (uv - vec2(.5 + (uM.x - .5) * .03, hz + .15)) * vec2(as, 1.);
    float sd = length(sp), R = .31;
    float st = step(.42, fract((sp.y + .4) * 10. - t * .1)), cut = smoothstep(.04, -.2, sp.y);
    float disc = smoothstep(R, R - .008, sd) * (1. - cut * (1. - st));
    c = mix(c, mix(uB, uC, smoothstep(-.3, .3, sp.y)), disc);
    c += uC * .3 * exp(-sd * 3.2);
    float cl = smoothstep(.55, .8, fbm(vec2(uv.x * 3. + t * .02, uv.y * 9.)));
    c = mix(c, uInk, cl * .25 * smoothstep(.2, .6, k));
  } else {
    float d = hz - uv.y, z = .11 / (d + .003), x = (uv.x - .5) * z * 3.4 * as + (uM.x - .5) * .6;
    float gz = abs(fract(z * 1.5 + t * (.8 + uE * 2.)) - .5), gx = abs(fract(x) - .5);
    float l = max(smoothstep(.02 + .012 * z, 0., gx), smoothstep(.1, 0., gz)) * smoothstep(0., .05, d);
    c = mix(uInk, uA * .4, smoothstep(.5, 0., d));
    c = mix(c, mix(uB, uC, .25 + .5 * smoothstep(0., .4, d)), l);
    c += uB * .5 * exp(-d * 16.);
  }
  return c;
}

// the aura behind the planet
vec3 halo(vec2 uv, float t) {
  float as = uR.x / uR.y;
  vec2 p = (uv - uP) * vec2(as, 1.);
  float r = length(p), a = atan(p.y, p.x);
  float w = fbm(vec2(a * 1.1 + t * .03, r * 2.4 - t * .09));
  float g = smoothstep(.95, .05, r + (w - .5) * .34);
  vec3 au = mix(uB, uC, .5 + .5 * sin(a * 2. + t * .22 + w * 3.2));
  au = mix(au, uA, smoothstep(.18, .62, r) * .75);
  vec3 c = mix(uPap, au, g * (.62 + .3 * uE));
  float ray = pow(max(0., sin(a * 9. + t * .12 + w * 2.)), 8.) * smoothstep(.9, .25, r) * .12;
  c = mix(c, uC, ray);
  return c;
}

// the screening room
vec3 tube(vec2 uv, float t) {
  float as = uR.x / uR.y;
  vec2 p = (uv - vec2(.5 + (uM.x - .5) * .06, .55)) * vec2(as, 1.);
  float n = fbm(p * 1.5 + vec2(t * .03, -t * .02));
  vec3 c = mix(uInk, uA * .55, smoothstep(1., 0., length(p)) * .85);
  c += uB * .3 * smoothstep(.42, .9, n);
  c += uC * .14 * smoothstep(.58, .95, fbm(p * 2.3 - t * .04 + 9.));
  c *= 1. + uE * .7;
  return c;
}

// tape: line jitter, a slow tracking band, head switching along the bottom edge
vec2 tape(vec2 uv, float t, out float nz) {
  float ln = floor(uv.y * uR.y);
  float j = h21(vec2(ln, floor(t * 24.))) - .5;
  float band = smoothstep(.07, 0., abs(fract(uv.y * .6 - t * .09) - .5) - .008);
  uv.x += j * (.0016 + .014 * band);
  float hs = step(uv.y, .03);
  uv.x += hs * (.03 * sin(uv.y * 420. + t * 21.) + .02);
  nz = band;
  return uv;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uR;
  float t = uT, nz = 0.;
  vec3 c;
  if (uMode < .5) c = studio(uv, t);
  else if (uMode < 1.5) {
    vec2 u2 = tape(uv, t, nz);
    c = sun(u2, t);
    c.r = sun(u2 + vec2(.006, 0.), t).r;
    c += nz * .05 * (h21(vec2(uv.y * 240., t * 31.)) - .25);
  } else if (uMode < 2.5) c = halo(uv, t);
  else {
    vec2 u2 = tape(uv, t, nz);
    c = tube(u2, t);
    c.b = tube(u2 - vec2(.005, 0.), t).b;
    c += nz * .07 * (h21(vec2(uv.y * 200., t * 29.)) - .3);
  }
  c += (h21(gl_FragCoord.xy + fract(t) * 91.) - .5) * .022;
  gl_FragColor = vec4(c, 1.);
}`)),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));e.useProgram(t),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(t,`p`);return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),t}function l(e){let t=Math.min(r,Math.max(8,Math.round(e.rect.width/e.divider))),n=Math.min(i,Math.max(8,Math.round(e.rect.height/e.divider)));return(e.canvas.width!==t||e.canvas.height!==n)&&(e.canvas.width=t,e.canvas.height=n),[t,n]}function u(){let e=document.createElement(`canvas`);e.width=r,e.height=i;let t=e.getContext(`webgl`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0,powerPreference:`low-power`});if(!t)return null;let a=c(t),o={};for(let e of n)o[e]=t.getUniformLocation(a,e);return{canvas:e,gl:t,uniforms:o}}function d(){let n;try{n=u()}catch(e){return console.warn(`[onki bg]`,e),null}if(!n)return null;let{canvas:r,gl:i,uniforms:s}=n;function c(e,t,n){let r=e.rect,i=Math.max(0,Math.min(1,(t-r.left)/r.width)),a=1-Math.max(0,Math.min(1,(n-r.top)/r.height));e.pointer[0]+=(i-e.pointer[0])*.08,e.pointer[1]+=(a-e.pointer[1])*.08,e.centre[0]+=(e.centreTarget[0]-e.centre[0])*.12,e.centre[1]+=(e.centreTarget[1]-e.centre[1])*.12,e.energy*=.93}function d(e,n){let r=t[n]||t.dream,a=(r[e.kind]||r.flow).map(o);i.uniform3f(s.uA,...a[0]),i.uniform3f(s.uB,...a[1]),i.uniform3f(s.uC,...a[2]),i.uniform3f(s.uInk,...a[3]),i.uniform3f(s.uPap,...a[4])}return{paint(t,n,o,u,f,p){let[m,h]=l(t);c(t,f,p),i.viewport(0,0,m,h),i.uniform2f(s.uR,m,h),i.uniform2f(s.uM,t.pointer[0],t.pointer[1]),i.uniform2f(s.uP,t.centre[0],t.centre[1]),i.uniform1f(s.uT,o+n*a),i.uniform1f(s.uMode,e[t.kind]||0),i.uniform1f(s.uE,t.energy),d(t,u),i.drawArrays(i.TRIANGLES,0,3),t.ctx.drawImage(r,0,r.height-h,m,h,0,0,m,h)}}}export{d as createBackdropPainter};