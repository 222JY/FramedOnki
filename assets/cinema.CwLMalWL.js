import{A as e,C as t,Ct as n,F as r,I as i,L as a,M as o,N as s,Q as c,R as l,S as u,T as d,U as f,W as p,Y as m,Z as h,b as g,bt as _,c as v,d as y,dt as b,et as x,f as S,g as C,ht as w,it as T,j as E,l as D,m as O,n as k,nt as ee,ot as A,p as te,q as ne,rt as re,tt as j,u as ie,vt as ae,xt as oe,yt as M}from"./three.BWxXHYtJ.js";import{i as se,x as ce,y as N}from"./BaseLayout.astro_astro_type_script_index_0_lang.D7yIquxd.js";import{C as P,E as F,M as I,O as le,S as ue,T as de,_ as fe,a as pe,d as me,f as he,g as ge,h as _e,i as ve,m as ye,o as L,v as R,w as be,y as z}from"./textures.DM9u2HLl.js";import{a as xe,f as Se,l as B,s as V,t as H}from"./pack-materials.DMrL3U7N.js";import{i as U,n as Ce,t as we}from"./environment.yFoRYvW8.js";import{n as Te,r as Ee,t as De}from"./planet-ground.95hzdpjl.js";import{n as Oe,r as ke,t as Ae}from"./noise.glsl.9a-NmU1W.js";import{t as je}from"./selection.xyZl4ML3.js";var W={x:0,y:9.15,z:-36.94,w:24,h:13.5},G={halfWidth:11.4,nearZ:9,farZ:-30.52,y:-.1},K=-7.4,Me=13.2,Ne=[3,-8,-19,-30],Pe=1.2,q={y:17.86,z:W.z+.82,w:16.4,h:1.9},Fe=new M(-.66,.42,.62).normalize(),J={halfWidth:G.halfWidth-1.7,nearZ:G.nearZ-1.8,farZ:G.farZ+3.2},Ie=ke(4),Le=`
float caustics(vec2 p0, float t) {
  vec2 p = mod(p0, 6.28318) - 250.;
  vec2 i = p;
  float c = 1.;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1. - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + tt) / .005), p.y / (cos(i.y + tt) / .005)));
  }
  c /= 4.;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.);
}
`,Re=`
vec2 ripple(vec2 p, vec4 drop) {
  float age = drop.z;
  if (age < 0.) return vec2(0.);
  vec2 d = p - drop.xy;
  float r = length(d) + 1e-3;
  float front = age * 2.8;
  return d / r * sin(r * 5. - age * 7.) * exp(-age * .8) * smoothstep(front + .5, front - .7, r) * drop.w * 1.4;
}
`,ze=`
float dolphinShadow(vec2 p, vec4 dolphin, vec2 size) {
  vec2 q = p - dolphin.xy;
  float across = q.x * dolphin.w - q.y * dolphin.z;
  float along = q.x * dolphin.z + q.y * dolphin.w;
  return smoothstep(1., .25, length(vec2(across / size.x, along / size.y)));
}
`,Be=`6.2832`,Ve=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`,He=`
varying vec2 vUv;
${Ie}

vec4 field(float az, float e) {
  vec2 q = vec2(az * 1.9, e * 7.5);
  float w = fbm(q * .7 + 3.);
  float cl = fbm(q + w * .9);
  float cov = smoothstep(.5, .72, cl + (1. - smoothstep(.0, .3, e)) * .16)
    * smoothstep(-.02, .06, e)
    * smoothstep(.62, .25, e);
  float top = smoothstep(.35, .85, fbm(q + w * .9 + vec2(.06, .35)));
  // the haze: a wide band, leaning
  vec2 nq = vec2(az * 1.3 + e * 1.1, e * 3.2 - az * .5);
  float n1 = fbm(nq * 1.1 + 7.);
  float n2 = fbm(nq * 2.3 + n1 * 1.6 + 2.);
  float band = smoothstep(.46, .0, abs(e - .5 - .17 * sin(az * 1.1 + .6)));
  return vec4(cov, top, smoothstep(.4, .78, n2) * band, n1);
}

void main() {
  float az = (vUv.x - .5) * ${Be};
  float e = vUv.y * 2. - 1.;
  // no seam behind you: the two ends are blended into each other
  float s = smoothstep(.75, 1., abs(vUv.x - .5) * 2.);
  gl_FragColor = mix(field(az, e), field(az - sign(az) * ${Be}, e), s * .5);
}`,Ue=`
varying vec3 vDirection;
void main() {
  vDirection = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,We=`
${fe}
varying vec3 vDirection;
uniform float uTime, uBrightness, uDaylight;
uniform vec3 uZenith, uMidSky, uLowSky, uHorizon, uPlanetDirection;
uniform sampler2D tSky;
${Ae}
void main() {
  vec3 d = normalize(vDirection);
  float e = d.y;
  float az = atan(d.x, -d.z);
  vec3 c = mix(uHorizon, uLowSky, smoothstep(-.02, .13, e));
  c = mix(c, uMidSky, smoothstep(.08, .44, e));
  c = mix(c, uZenith, smoothstep(.36, .92, e));
  c = mix(c, uLowSky * .7, smoothstep(.0, -.25, e));
  vec2 uv = vec2(az / ${Be} + .5, e * .5 + .5);
  vec4 nb = texture2D(tSky, uv);
  vec4 ck = texture2D(tSky, vec2(uv.x - uTime * .000335, uv.y));
  float cov = ck.r;
  // the haze: pink into blue
  c += mix(vec3(1., .3, .78), vec3(.42, .5, 1.), smoothstep(.3, .7, nb.a)) * nb.b * .42
    * (1. - uDaylight * .85);
  c = mix(c, mix(mix(uLowSky, uMidSky, .45), mix(vec3(1., .95, .97), vec3(1.), uDaylight), ck.g),
    cov * (.8 + .15 * uDaylight));
  float pd = max(dot(d, uPlanetDirection), 0.);
  c += mix(vec3(1., .7, .9), vec3(1.), uDaylight) * (pow(pd, 60.) * .1 + pow(pd, 7.) * .07);
  // the sun: a disc whose lower half is cut by drifting bands, its glow and two streaks of flare
  vec2 vsp = vec2(az + .56, e - .2) / .115;
  float vsd = length(vsp);
  float vcut = step(.5, fract(vsp.y * 2.3 - uTime * .05)) * smoothstep(.15, -.3, vsp.y);
  vec3 vsc = mix(vec3(1., .34, .7), vec3(1., .84, .74), clamp(vsp.y * .5 + .5, 0., 1.));
  float vdisc = smoothstep(1., .96, vsd) * (1. - vcut) * (1. - uDaylight);
  c = mix(c, vsc * 1.06, vdisc * (1. - cov * .6));
  c += vsc * exp(-vsd * vsd * .9) * .16 * (1. - uDaylight);
  float flare = exp(-vsd * .5) * .11
    + exp(-abs(vsp.y) * 2.4) * exp(-abs(vsp.x) * .11) * .075
    + exp(-abs(vsp.y) * 14.) * exp(-abs(vsp.x) * .05) * .05;
  c += mix(vec3(1., .42, .78), vec3(1., .78, .72), .45) * flare * (1. - uDaylight) * (1. - cov * .5);
  float open = smoothstep(.16, .5, e) * (1. - cov) * (1. - uDaylight) * (1. - vdisc);
  // stars, more of them where the haze is
  vec2 sq = vec2(az, asin(clamp(e, -1., 1.))) * 120.;
  vec2 ci = floor(sq);
  float hs = hash(ci);
  vec2 sp = fract(sq) - .5 - (vec2(hash(ci + 3.), hash(ci + 7.)) - .5) * .6;
  float twinkle = .45 + .55 * sin(uTime * (1. + hs * 3.) + hs * 40.);
  vec3 starColor = mix(vec3(1.), vec3(1., .8, .95), hash(ci + 11.));
  c += starColor * step(.93, hs) * smoothstep(.11, 0., length(sp)) * twinkle * open * (1. + nb.b * 1.5);
  // and a few that flare: four points
  vec2 s2 = vec2(az, asin(clamp(e, -1., 1.))) * 26.;
  vec2 c2 = floor(s2);
  float h2 = hash(c2 + 31.);
  vec2 p2 = fract(s2) - .5 - (vec2(hash(c2 + 5.), hash(c2 + 9.)) - .5) * .5;
  float points = pow(max(1. - abs(p2.x) * 5., 0.), 3.) * exp(-abs(p2.y) * 46.)
    + pow(max(1. - abs(p2.y) * 5., 0.), 3.) * exp(-abs(p2.x) * 46.);
  float fl = (points + smoothstep(.06, 0., length(p2)) * .8) * step(.9, h2);
  c += vec3(1., .92, 1.) * fl * (.35 + .65 * pow(.5 + .5 * sin(uTime * (.7 + h2 * 2.) + h2 * 50.), 2.))
    * open;
  ${ge}
  gl_FragColor = vec4(c * uBrightness, 1.);
#include <colorspace_fragment>
}`,Ge=`
float ringDensity(float r) {
  float u = (r - uRingInner) / (uRingOuter - uRingInner);
  if (u < 0. || u > 1.) return 0.;
  float b = .6 + .4 * sin(u * 52.) * sin(u * 15. + 1.);
  // the gap in the ring
  float gap = smoothstep(.44, .47, u) * smoothstep(.57, .54, u);
  return smoothstep(0., .05, u) * smoothstep(1., .93, u) * b * (1. - .85 * gap);
}
`,Ke=`
varying vec3 vNormal, vLocal, vWorld;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  vLocal = position;
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,qe=`
${fe}
varying vec3 vNormal, vLocal, vWorld;
uniform float uTime, uRadius, uRingInner, uRingOuter, uGlow;
uniform vec3 uSunDirection, uRingNormal, uCenter, uColorDeep, uColorPale;
${Ie}
${Ge}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 p = normalize(vLocal);
  float lat = p.y;
  float lon = atan(p.x, p.z) + uTime * .012;
  // belts: lighter and deeper, one colour, their edges stirred
  float w1 = fbm(vec2(lon * 1.4, lat * 4.6) + vec2(uTime * .004, 0.));
  float w2 = fbm(vec2(lon * 2.8 + w1 * 2., lat * 13.) - vec2(uTime * .007, 0.));
  float y = lat + (w1 - .5) * .09 + (w2 - .5) * .04;
  float s1 = .5 + .5 * sin(y * 17.);
  float s2 = .5 + .5 * sin(y * 41. + w2 * 4. + 1.7);
  float tone = s1 * .62 + s2 * .38;
  vec2 sp = vec2(mod(lon + 1.1, ${Be}) - 3.1416, (lat + .26) * 2.8);
  float storm = smoothstep(.34, .02, length(sp * vec2(.62, 1.)));
  tone = mix(tone, 1., storm * .8);
  vec3 c = mix(uColorDeep, uColorPale, smoothstep(.1, .95, tone));
  c = mix(c, uColorDeep * .55, smoothstep(.3, 0., tone) * .5);
  float l = dot(N, uSunDirection);
  float day = smoothstep(-.5, .75, l);
  // the ring's shadow: where the ray towards the sun crosses the ring's plane
  vec3 P = vWorld - uCenter;
  float dn = dot(uSunDirection, uRingNormal);
  float tt = abs(dn) > 1e-3 ? -dot(P, uRingNormal) / dn : -1.;
  float sh = tt > 0. ? ringDensity(length(P + uSunDirection * tt) / uRadius) : 0.;
  // it never goes dark: the night side glows too
  c *= mix(.4, .96, day) * (1. - sh * .4) * (.72 + .28 * pow(max(dot(N, V), 0.), .5));
  float fr = pow(1. - max(dot(N, V), 0.), 2.6);
  c += mix(uColorPale, vec3(1.), .4) * fr * (.55 + .45 * smoothstep(-.5, .4, l)) * .62 * uGlow;
  if (uArt > .5) c = onkiArt(c, c, N, cameraPosition - vWorld);
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,Je=`
varying vec3 vLocal, vWorld;
void main() {
  vLocal = position;
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ye=`
varying vec3 vLocal, vWorld;
uniform float uTime, uRadius, uRingInner, uRingOuter;
uniform vec3 uSunDirection, uCenter, uColorPale;
${Ie}
${Ge}

void main() {
  float r = length(vLocal.xy) / uRadius;
  float d = ringDensity(r);
  float u = (r - uRingInner) / (uRingOuter - uRingInner);
  // the planet's shadow: behind the planet, as seen from the sun
  vec3 P = vWorld - uCenter;
  float along = dot(P, uSunDirection);
  float off = length(P - uSunDirection * along);
  float shd = along < 0. ? smoothstep(uRadius * 1.02, uRadius * .9, off) : 0.;
  // ice, catching the light as it goes round
  float a = atan(vLocal.y, vLocal.x) + uTime * .03;
  float glit = step(.985, hash(floor(vec2(a * 220., u * 60.)))) * (.5 + .5 * sin(uTime * 3. + a * 90.));
  vec3 c = mix(vec3(1.), uColorPale, .75) * (1. - shd * .85) + vec3(1.) * glit * 1.5 * (1. - shd);
  gl_FragColor = vec4(c, d * .5 + glit * .5 * d);
#include <colorspace_fragment>
}`,Xe=`
varying vec2 vPlane;
void main() {
  vPlane = uv - .5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,Ze=`
varying vec2 vPlane;
uniform float uGlow;
uniform vec3 uColorDeep, uColorPale;
void main() {
  float r = length(vPlane) * 6.;
  float a = pow(smoothstep(2.9, 1., r), 2.2) * .3 + pow(smoothstep(1.3, .97, r), 3.) * .34;
  gl_FragColor = vec4(mix(uColorDeep, uColorPale, .55) * a * uGlow, 1.);
#include <colorspace_fragment>
}`,Qe=`
varying vec3 vNormal;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,$e=`
varying vec3 vNormal;
uniform vec3 uSunDirection;
void main() {
  float l = smoothstep(-.2, .6, dot(normalize(vNormal), uSunDirection));
  gl_FragColor = vec4(mix(vec3(.62, .38, .78), vec3(1., .95, .98), l), 1.);
#include <colorspace_fragment>
}`,et=`
varying vec2 vPlane;
void main() {
  vPlane = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,tt=`
varying vec2 vPlane;
uniform float uProgress;
void main() {
  float a = pow(vPlane.x, 2.5) * smoothstep(.5, .0, abs(vPlane.y - .5)) * uProgress;
  gl_FragColor = vec4(vec3(1., .92, .97) * a * 1.6, 1.);
#include <colorspace_fragment>
}`,nt=new M(Math.sin(.245)*Math.cos(.47),Math.sin(.47),-Math.cos(.245)*Math.cos(.47)),Y=nt.clone().multiplyScalar(560),rt=new g(-1.16,.3,.12),it=1.32,at=2.25,ot=[[2.7,9,.05,0],[3.3,14,-.034,2.2],[4.1,7,.024,4.4]],st=[[`palm0`,-16.8,-33.2,12.5,.4],[`palm1`,17.2,-32.4,11,-2.2]],X={uZenith:z(`#4a2fd6`),uMidSky:z(`#c06af4`),uLowSky:z(`#ff8fd2`),uHorizon:z(`#ffe2ee`)},ct={uZenith:z(`#1a3ad8`),uMidSky:z(`#3f86ff`),uLowSky:z(`#a8d4ff`),uHorizon:z(`#eef7ff`)};function lt(e){let t=new n(I?1024:2048,I?512:1024,{depthBuffer:!1,minFilter:s,magFilter:s,generateMipmaps:!1,wrapS:j}),r=new T,i=new p(-1,1,1,-1,0,1),o=new a(new m(2,2),new A({depthTest:!1,depthWrite:!1,vertexShader:Ve,fragmentShader:He}));o.frustumCulled=!1,r.add(o);let c=e.getRenderTarget();return e.setRenderTarget(t),e.render(r,i),e.setRenderTarget(c),o.geometry.dispose(),o.material.dispose(),t.texture}var ut=(e,t,n,r,i)=>new a(e,new A(Object.assign({fog:!1,toneMapped:!1,uniforms:t,vertexShader:n,fragmentShader:r},i)));function dt(e,t){let n=null;try{n=Ce(e.renderer,we.dream)}catch{}let r=H(t,{coat:.42,env:.9,grain:5}),i=new l({color:0xfff0cc,toneMapped:!1,fog:!1}),a={a:{value:z(De[0].a)},b:{value:z(De[0].b)},pat:{value:0}},o=xe({color:0xffffff,roughness:.46,metalness:0,clearcoat:.6,clearcoatRoughness:.28,envMapIntensity:1.15});Ee(o,a);let s=Te(o,160,80),c=V(t,e=>e.materialName===`lamp`?i:r[e.materialName]).root,u=new d;u.add(s,c),I&&c.traverse(e=>{e.isMesh&&e.geometry.attributes.position.count<300&&(e.visible=!1)}),u.traverse(e=>{if(!e.isMesh)return;e.raycast=()=>{},e.frustumCulled=!1,e.renderOrder=-3;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.userData.skyDone||(e.userData.skyDone=!0,e.fog=!1,(e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)&&n&&(e.envMap=n,e.needsUpdate=!0))}),u.scale.setScalar(152*.82),u.position.copy(Y);let f=nt.clone().negate().multiplyScalar(.9).add(new M(0,.55,0)).normalize();return u.quaternion.setFromUnitVectors(new M(0,1,0),f),u.rotateY(-.5),u}function ft(e,t,n,r){let a=H(n,{coat:.3,env:.4,grain:5});for(let e in a)a[e]&&a[e].isMaterial&&r.apply(a[e]);let o=V(n,e=>a[e.materialName]||a[Object.keys(a)[0]]),s=new d;s.add(o.root),s.updateMatrixWorld(!0);let c=e=>{let t=e.getWorldPosition(new M).normalize(),r=new M(0,0,1).addScaledVector(t,-t.z);r.lengthSq()<1e-4&&r.set(1,0,0),r.normalize();let a=new M().crossVectors(t,r),s=new d;return s.quaternion.setFromRotationMatrix(new i().makeBasis(a,t,r)),s.position.copy(t).multiplyScalar(n.meta.r||1),o.root.add(s),s.updateMatrixWorld(!0),s.attach(e),o.root.remove(s),s.position.set(0,0,0),s.quaternion.identity(),s};for(let[n,r,i,a,s]of st){let l=o.nodes[n]||o.nodes.palm0;if(!l)continue;let u=c(l),f=new v().setFromObject(u),p=a/Math.max(.001,f.max.y-f.min.y),m=new d;m.add(u),u.position.y=-f.min.y,m.scale.setScalar(p),m.position.set(r,-.05,i),m.rotation.y=s,m.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.raycast=()=>{})}),t.add(m),L(e,m)}}function pt(e,t,n){let r=Object.assign(he(),{uTime:n,tSky:{value:lt(e.renderer)},uZenith:{value:X.uZenith.clone()},uMidSky:{value:X.uMidSky.clone()},uLowSky:{value:X.uLowSky.clone()},uHorizon:{value:X.uHorizon.clone()},uPlanetDirection:{value:nt.clone()},uBrightness:{value:1},uDaylight:{value:0}}),i=ut(new b(1500,40,24),r,Ue,We,{side:1,depthWrite:!1,depthTest:!1});return i.raycast=()=>{},i.renderOrder=-5,i.frustumCulled=!1,t.add(i),{uniforms:r,dome:i}}function mt(e,t){let n=new M(0,0,1).applyEuler(rt),r=Object.assign(he(),{uTime:t,uSunDirection:{value:Fe},uRingNormal:{value:n},uCenter:{value:Y},uRadius:{value:152},uRingInner:{value:it},uRingOuter:{value:at},uColorDeep:{value:z(`#ff4fb4`)},uColorPale:{value:z(`#ffe3f4`)},uGlow:{value:1}}),i=ut(new b(152,96,64),r,Ke,qe);i.position.copy(Y),i.rotation.z=.22,i.raycast=()=>{},i.renderOrder=-3,e.add(i);let o=ut(new ee(152*it,152*at,160,1),r,Je,Ye,{transparent:!0,depthWrite:!1,side:2});o.position.copy(Y),o.rotation.copy(rt),o.raycast=()=>{},o.renderOrder=-2,e.add(o);let s=ut(new m(912,912),r,Xe,Ze,{transparent:!0,depthWrite:!1,blending:2});s.position.copy(Y),s.raycast=()=>{},s.renderOrder=-4,e.add(s);let c=new A({fog:!1,toneMapped:!1,uniforms:{uSunDirection:{value:Fe}},vertexShader:Qe,fragmentShader:$e}),l=new M(1,0,0).applyEuler(rt),u=new M(0,1,0).applyEuler(rt),d=ot.map(([t,n,r,i])=>{let o=new a(new b(n,24,16),c);return o.raycast=()=>{},o.userData={orbit:t*152,speed:r,phase:i},o.renderOrder=-1,e.add(o),o});function f(e,t){i.rotation.y=e*.012,s.lookAt(t.position),r.uGlow.value=.92+.08*Math.sin(e*.7);for(let t of d){let n=t.userData,r=n.phase+e*n.speed;t.position.copy(Y).addScaledVector(l,Math.cos(r)*n.orbit).addScaledVector(u,Math.sin(r)*n.orbit)}}return{planet:i,ring:o,moons:d,uniforms:r,update:f}}function ht(e){let t=ut(new m(1,1),{uProgress:{value:0}},et,tt,{transparent:!0,depthWrite:!1,blending:2,side:2});t.raycast=()=>{},t.visible=!1,t.renderOrder=-1,e.add(t);let n={wait:5,at:1,from:new M,to:new M},r=new M;function i(){n.at=0,n.wait=7+Math.random()*9;let e=(Math.random()-.5)*1.5,i=.5+Math.random()*.45;n.from.set(Math.sin(e)*Math.cos(i),Math.sin(i),-Math.cos(e)*Math.cos(i)).multiplyScalar(900),n.to.copy(n.from).add(r.set((Math.random()-.5)*300,-110-Math.random()*90,0)),t.visible=!0}return{update(e){if(n.wait-=e,n.wait<0&&n.at>=1&&i(),n.at>=1)return;let{from:r,to:a}=n;n.at=Math.min(1,n.at+e/.7);let o=r.x+(a.x-r.x)*n.at,s=r.y+(a.y-r.y)*n.at;t.position.set(o,s,r.z),t.scale.set(70,2.4,1),t.rotation.z=Math.atan2(a.y-r.y,a.x-r.x)+Math.PI,t.material.uniforms.uProgress.value=Math.sin(n.at*Math.PI),n.at>=1&&(t.visible=!1)}}}function gt(e,t,n,r){let{uniforms:i,dome:a}=pt(e,t,n),o=new d;t.add(o);let s=mt(o,n),l={uniforms:i,dome:a,group:o,globe:null,globeRest:new c};B(`world`).then(n=>{let i=dt(e,n);o.add(i),l.globe=i,l.globeRest.copy(i.quaternion);try{ft(e,t,n,r)}catch(e){console.warn(`[onki3d] palms`,e)}s.planet.visible=!1,s.ring.visible=!1;for(let e of s.moons)e.visible=!1;s.uniforms.uColorDeep.value.set(`#3b6bff`),s.uniforms.uColorPale.value.set(`#bfe1ff`),U(e,t)}).catch(e=>console.warn(`[onki3d] sky globe`,e));let u=ht(o);return l.setDay=e=>{let t=i.uDaylight.value;if(Math.abs(e-t)<=.002&&(e!==0||t===0))return!1;i.uDaylight.value=e;for(let t in X)i[t].value.copy(X[t]).lerp(ct[t],e);return!0},l.update=(e,t,n)=>{s.update(e,n),N.prefersReducedMotion||u.update(t)},l}var _t=[{position:[0,.5,-12.5],lookAt:[0,7.7,W.z],fov:53,sway:[2,.5]},{position:[0,1.5,-25.4],lookAt:[0,9.3,W.z],fov:68,sway:[1.6,.5]},{position:[0,16.5,12],lookAt:[0,2.6,-30],fov:40,sway:[2.6,1.2]},{position:[-11.95,1.6,5.6],lookAt:[1.8,9.2,W.z],fov:46,sway:[1.3,.5]},{position:[0,2.1,11.2],lookAt:[0,8.9,W.z],fov:37,sway:[2.4,.7]}],vt=1.25,yt=-6;function bt(e){return e>vt?1:e>.8?1.32:1.7}function xt(e,t){let n=e.camera,a=47,o=47,s=_t[0].sway,l=new M(0,.5,-8),u=new M(0,7.7,W.z),d=new M(0,.5,-12.5),f=new M(0,7.7,W.z),p=new M,m={ax:0,ay:0,x:0,y:0},h=[0,0,0],g=new M,_=new M,v=new M,y=new M,b=new M,x=new M,S=new M(0,0,-1),C=new i,w=new c,T=new c,E=new c,D=new c,O=new c,k=()=>(e.w||innerWidth)/Math.max(1,e.h||innerHeight);function ee(){let e=k(),t=_t[0];d.fromArray(t.position),f.fromArray(t.lookAt),a=Math.min(86,t.fov*bt(e)),s=t.sway,e<=vt&&(d.z=yt)}function A(e){let t=k(),n=_t.length-1,r=Math.min(n,Math.floor(e)),i=r<n?be(.62,1,e-r):0,o=_t[r],c=_t[Math.min(n,r+1)],l=Math.hypot(c.position[0]-o.position[0],c.position[1]-o.position[1],c.position[2]-o.position[2])*.16,u=1-i;for(let e=0;e<3;e++){let t=(o.position[e]+c.position[e])/2+(e===1?l:0);d.setComponent(e,u*u*o.position[e]+2*u*i*t+i*i*c.position[e]),f.setComponent(e,o.lookAt[e]+(c.lookAt[e]-o.lookAt[e])*i)}t<=vt&&r===0&&i<.5&&(d.z=yt),a=Math.min(86,(o.fov+(c.fov-o.fov)*i)*bt(t)),s=o.sway}function te(i,a,s){let c=y.copy(Y).add(t.group.position),l=n.position.distanceTo(c),u=e.h||innerHeight,d=e.w||innerWidth,f=d/Math.max(1,u),p=R(152*.82/l*(u*.5)/Math.max(24,a.radius),.05,1.6),m=a.x/d*2-1,h=1-a.y/u*2;b.set(m*p*f,h*p,-1).normalize(),C.lookAt(n.position,c,n.up),w.setFromRotationMatrix(C),T.setFromUnitVectors(b,S),E.copy(w).multiply(T);let g=Math.tan(o*Math.PI/360);n.quaternion.slerp(E,P(i/.5));let _=r.radToDeg(2*Math.atan(g*(p/g)**+P((i-.03)/.47)));n.updateMatrixWorld();let v=a.tanHalfFov||p;return x.set(m*v*f,h*v,-1).normalize(),O.setFromUnitVectors(x,b),D.fromArray(a.quaternion).premultiply(O).premultiply(E),s.quaternion.copy(t.globeRest).slerp(D,P(i/.46)),_}function ne(){g.copy(Y).add(t.group.position).project(n);let r=(g.x*.5+.5)*e.w,i=(1-(g.y*.5+.5))*e.h,a=152/n.position.distanceTo(g.copy(Y).add(t.group.position))/Math.tan(n.fov*Math.PI/360)*e.h*.5;h[0]=R(r,-e.w,e.w*2),h[1]=R(i,-e.h,e.h*2),h[2]=Math.max(8,Math.min(e.h,a)),N.state.planetXY=h}function re(e,t,n){let r=1-Math.exp(-e*2.6),i=1-Math.exp(-e*5);m.ax+=(t-m.ax)*r,m.ay+=(n-m.ay)*r,m.x+=(m.ax-m.x)*i,m.y+=(m.ay-m.y)*i}function j(e,r,i){let c=N.state.filmPosition;c!=null&&A(c);let h=N.state.filmExit||0,y=h*h*(3-2*h),b=N.state.worldPlanet,x=b&&performance.now()-b.time<4e3&&t.globe?b:null;if(h>0&&!x){let e=P(h/.5),n=P((h-.1)/.7);f.lerp(g.copy(Y).add(t.group.position),e),a+=(19-a)*n,d.y+=e*1.6}else h>0&&(d.y+=P(h/.5)*1.6);l.lerp(d,1-Math.exp(-r*3.4)),u.lerp(f,1-Math.exp(-r*(y>0?6:3.8))),n.position.copy(l),n.position.y+=Math.sin(e*.9)*.035,i>.001?(n.position.z+=i*6.5,n.position.y+=(.3-n.position.y)*i*.85,g.copy(u),g.y-=i*6.2,n.lookAt(g)):n.lookAt(u),n.updateMatrixWorld(),_.setFromMatrixColumn(n.matrixWorld,0),v.setFromMatrixColumn(n.matrixWorld,1),p.copy(_).multiplyScalar(m.x*s[0]*.32*(1-y)).addScaledVector(v,m.y*s[1]*.4*(1-y)),n.position.y+p.y<.22&&(p.y=.22-n.position.y),n.position.add(p),o+=(a-o)*(1-Math.exp(-r*3));let S=o;t.dome.position.copy(n.position),t.group.position.copy(p);let C=t.globe;C&&(h>0&&x?S=te(h,x,C):(C.rotateY(r*.05),t.globeRest.copy(C.quaternion))),Math.abs(n.fov-S)>.005&&(n.fov=S,n.updateProjectionMatrix()),c!=null&&c>4.2&&ne()}function ie(){ee(),l.copy(d),u.copy(f)}return{pointer:m,toFirstCamera:ee,settle:ie,follow:re,update:j,offset:p}}var St=`#include <common>
uniform vec3 uSunlitLow, uSunlitHigh, uSunlitSun, uSunlitDirection;
uniform float uSunlitStrength, uSunlitUnderwater, uSunlitTime;
${Le}`,Ct=`#include <emissivemap_fragment>
{
  vec3 nW = inverseTransformDirection( normal, viewMatrix );
  vec3 vW_ = inverseTransformDirection( normalize( vViewPosition ), viewMatrix );
  vec3 dusk = diffuseColor.rgb * ( mix( uSunlitLow, uSunlitHigh, nW.y * .5 + .5 ) * .5
      + uSunlitSun * max( dot( nW, uSunlitDirection ), 0. ) * .95 )
    + vec3( 1. ) * pow( max( dot( reflect( -vW_, nW ), uSunlitDirection ), 0. ), 28. ) * .3
    + mix( uSunlitLow, uSunlitHigh, .5 ) * pow( 1. - max( dot( nW, vW_ ), 0. ), 3. ) * .25;
  if ( uSunlitUnderwater > .5 ) {
    vec3 wP = cameraPosition + ( vec4( -vViewPosition, 0. ) * viewMatrix ).xyz;
    float top = clamp( nW.y, 0., 1. );
    float cs = caustics( wP.xz * .85 + wP.y * .2, uSunlitTime * .5 );
    vec3 water = mix( vec3( .02, .1, .32 ), vec3( .6, .88, 1. ), nW.y * .5 + .5 ) * .62;
    dusk = diffuseColor.rgb * ( water + vec3( .9, 1., 1. ) * cs * top * 1.1 )
      + vec3( .55, .85, 1. ) * pow( 1. - max( dot( nW, vW_ ), 0. ), 3. ) * .4 * ( .3 + .7 * top );
  }
  totalEmissiveRadiance += dusk * uSunlitStrength;
}`,wt=`#include <begin_vertex>
{
  // share of the length from the head (0) to the tail (1): the model runs from z = 1.25 back to z = -1.5
  float alongBody = clamp( ( 1.25 - position.z ) / 2.75, 0., 1. );
  // the wave grows towards the tail (squared), so the head stays steady
  float wave = sin( uSwimPhase - alongBody * 3.4 ) * uSwimWave * alongBody * alongBody;
  // the arch bends the body round a point a little before its middle
  float fromBend = alongBody - .42;
  transformed.y += wave - uSwimArch * fromBend * fromBend * 1.5;
  // the tail swings on an arc, so it comes forward a little as it moves
  transformed.z += wave * wave * .5;
}`,Tt=9.8,Et=6.283,Dt=2.4,Ot=4.6,kt=6.2,At=2.2,jt=6.2,Mt=3,Nt=2,Pt=4,Ft=1.7,It=2.2,Lt=1.6,Rt=3.4,zt=.9,Bt=8.5,Vt=7,Ht=1.5,Ut=9,Wt=-.72,Gt=-.5,Kt=2.6,qt=5.5,Jt=2.4,Yt=1.9,Xt=6.4,Zt=2.4,Qt=5.5,$t=3.4,en=.09,tn=1.25,nn=.55;function rn(e,t,n,r,i){let a=n/r*Et;return{group:e,bend:t,index:n,scale:i,x:Math.cos(a)*J.halfWidth*.7,z:-11+Math.sin(a)*11,y:-.7,heading:a+1.6,speed:Dt,speedTarget:Dt,velocityY:0,launchSpeed:0,state:`swim`,targetX:0,targetZ:-12,retarget:0,leapAt:4+n*2.7+Math.random()*3,depth:-1.5-n*1.37%4.2,breath:2+n*1.3,pitch:0,roll:0,rollSpeed:0,rollTime:0,rollAngle:0,runUp:0,spin:!1,wake:0}}function an({view:e},t,n,r,i,a){if(!t||t.state!==`swim`||t.runUp>0)return!1;let o=0;return e.deep>.3&&(o=i?.55:1.1),t.runUp=(a||.55)+o,t.speedTarget=jt,t.spin=!!i,n!==void 0&&(t.targetX=n,t.targetZ=r,t.retarget=9),!0}function on({pod:e,target:t},n){if(!t.on)return!1;let r=t.point,i=Math.hypot(n.x-r.x,n.z-r.z),a=0;for(let t of e){let e=Math.hypot(t.x-r.x,t.z-r.z)<i;t!==n&&t.state===`swim`&&e&&a++}return a<(t.fast?Pt:Nt)}function sn(e,t,n,r){let i=e.index%3,a=t*.42+e.index*1.047;e.targetX=Math.sin(a)*(5.4+i*1.4);let o=r.position.z-9-i*3.5+Math.cos(a*.7)*3;e.targetZ=R(o,J.farZ+2,J.nearZ-1),e.speedTarget=4.6+e.index%2*1.2,e.retarget=1,!e.rollSpeed&&Math.random()<n*en&&(e.rollTime=tn,e.rollSpeed=Et/tn*(Math.random()<.5?1:-1))}function cn({view:e},t){for(let n=0;n<4;n++){t.targetX=(Math.random()*2-1)*J.halfWidth*.9,t.targetZ=J.farZ+Math.random()*(J.nearZ-J.farZ);let n=Math.hypot(t.targetX-e.eyeX,t.targetZ-e.eyeZ)>Ut;if(!e.inPool||n)break}t.retarget=5+Math.random()*6,t.runUp<=0&&(t.speedTarget=2+Math.random()*1.6)}function ln(e,t,n,r,i,a){if(e.view.underwater&&!i&&t.runUp<=0)sn(t,n,r,a);else if(i&&t.runUp<=0){let n=e.target.point;t.targetX=n.x,t.targetZ=n.z;let r=At;Math.hypot(t.x-n.x,t.z-n.z)>Mt&&(r=e.target.fast?kt:Ot),t.speedTarget=r}else((t.retarget-=r)<0||Math.hypot(t.x-t.targetX,t.z-t.targetZ)<2)&&cn(e,t)}function un(e,t,n,r,i,a){let o=t.x-n,s=t.z-r,c=Math.hypot(o,s);if(c>=i||c<=.01)return;let l=(i-c)/c*a;e.x+=o*l,e.z+=s*l}var Z={x:0,z:0};function dn({pod:e,view:t},n,r){let i=Math.hypot(n.targetX-n.x,n.targetZ-n.z)||1;Z.x=(n.targetX-n.x)/i,Z.z=(n.targetZ-n.z)/i,n.x>J.halfWidth&&(Z.x-=(n.x-J.halfWidth)*Lt),n.x<-J.halfWidth&&(Z.x+=(-J.halfWidth-n.x)*Lt),n.z>J.nearZ&&(Z.z-=(n.z-J.nearZ)*Lt),n.z<J.farZ&&(Z.z+=(J.farZ-n.z)*Lt);for(let t of e)t!==n&&un(Z,n,t.x,t.z,Rt,zt);if(t.inPool){let e=t.underwater?Vt:Bt;un(Z,n,t.eyeX,t.eyeZ,e,Ht)}let a=F(Math.atan2(Z.x,Z.z)-n.heading),o=R(a,-1.7*r,Ft*r);return n.heading+=o,n.speed+=(n.speedTarget-n.speed)*(1-Math.exp(-r*It)),n.x+=Math.sin(n.heading)*n.speed*r,n.z+=Math.cos(n.heading)*n.speed*r,o}function fn(e,t,n,r,i,a){let o=n-e,s=r-t;return R(((i-e)*o+(a-t)*s)/(o*o+s*s||1),0,1)}function pn(e,t,n,r,i,a,o){return Math.hypot(t+(r-t)*e-a,n+(i-n)*e-o)}function mn({view:e,water:t},n){let r=Xt+Math.random()*Zt,i=2*r/Tt,a=n.x+Math.sin(n.heading)*n.speed*i,o=n.z+Math.cos(n.heading)*n.speed*i,{eyeX:s,eyeZ:c}=e,l=99;e.inPool&&(l=pn(fn(n.x,n.z,a,o,s,c),n.x,n.z,a,o,s,c));let u=99;if(!e.underwater){let e=(n.x+a)*.5,t=(n.z+o)*.5,r=fn(s,c,W.x,W.z,e,t);r<.6&&(u=pn(r,s,c,W.x,W.z,e,t))}let d=.6,f=Math.abs(a)<J.halfWidth+d&&o<J.nearZ+d&&o>J.farZ-d;l>Qt&&u>$t&&f?(n.state=`air`,n.velocityY=r,n.launchSpeed=r,n.y=Math.max(n.y,-.3),n.rollSpeed=n.spin?Et/i:Math.random()<.25?Et/i*(Math.random()<.5?1:-1):0,t.splash(n.x,n.z,1.1+n.scale*.2)):(n.speedTarget=2.6,n.retarget=0)}function hn({view:e},t,n,r,i){(t.breath-=r)<0&&(t.breath=4.5+Math.random()*5,t.velocityY+=Yt);let a=Wt+(t.depth-Wt)*e.deep*(i?.45:1);t.runUp>0?a=Gt:e.underwater&&!i&&(a=-2.4+Math.sin(n*1.15+t.index*1.9)*1.55);let o=e.deep>.3?Kt:qt;t.velocityY+=((a-t.y)*o-t.velocityY*Jt)*r,t.y+=t.velocityY*r,t.y>-.16&&t.velocityY>0&&(t.velocityY*=.6)}function gn(e,t,n){let r=-Math.atan2(e.velocityY,e.speed+1);e.pitch+=(r-e.pitch)*(1-Math.exp(-t*6));let i=-n/Math.max(t,.001)*.28;e.roll+=(i-e.roll)*(1-Math.exp(-t*4)),e.bend.arch.value+=(0-e.bend.arch.value)*(1-Math.exp(-t*4)),e.rollTime<=0||(e.rollTime-=t,e.rollAngle+=e.rollSpeed*t,e.rollTime<=0&&(e.rollSpeed=0,e.rollAngle=0))}function _n(e,t,n,r,i){let a=on(e,t);ln(e,t,n,r,a,i);let o=dn(e,t,r);hn(e,t,n,r,a),gn(t,r,o),t.y>-.36&&(t.wake-=r)<0&&(t.wake=.5,e.water.splash(t.x,t.z,.32));let s=e.view;t.runUp>0?(t.runUp-=r,t.runUp<=0&&mn(e,t)):n>t.leapAt&&(s.opened||s.wet>.1)&&!N.prefersReducedMotion&&(t.leapAt=n+7+Math.random()*11,an(e,t))}function vn({water:e},t,n,r){t.velocityY-=Tt*r,t.y+=t.velocityY*r,t.x+=Math.sin(t.heading)*t.speed*r,t.z+=Math.cos(t.heading)*t.speed*r,t.pitch=-Math.atan2(t.velocityY,t.speed),t.roll+=t.rollSpeed*r;let i=1-Math.abs(t.velocityY)/t.launchSpeed;if(t.bend.arch.value+=(i*nn-t.bend.arch.value)*(1-Math.exp(-r*8)),t.y>=-.3||t.velocityY>=0)return;t.state=`swim`,t.speedTarget=2.6,t.rollSpeed=0,t.roll=F(t.roll),t.leapAt=Math.max(t.leapAt,n+5);let a=Math.min(1,-t.velocityY/9);e.splash(t.x,t.z,1.3+t.scale*.3+a*.5),t.velocityY*=.45}var yn=I?3:6,bn=1.5,xn=.26,Sn=3.5,Cn=1.5,wn=.09,Tn=.016,En=3.6,Dn=5,On=1.6,kn=.15;function An(e,t){return _e(e,ye(e)+`-dol`,e=>{e.uniforms.uSwimPhase=t.phase,e.uniforms.uSwimWave=t.wave,e.uniforms.uSwimArch=t.arch,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uSwimPhase, uSwimWave, uSwimArch;`).replace(`#include <begin_vertex>`,wt)})}function jn(e,{app:t,room:n,picks:r,sunlight:i},a,o){let s=H(e,{coat:.8,env:1e-4});s.base.envMapIntensity=0,s.base.roughness=.4,i.apply(s.base),An(s.base,a),s.base.userData.toon&&An(s.base.userData.toon,a);let c=V(e,s),l=c.nodes.dolphin;l&&(l.position.set(0,0,0),l.quaternion.identity());let u=c.root;return u.scale.setScalar(o),u.rotation.order=`YXZ`,u.userData.kind=`dolphin`,u.userData.both=!0,u.traverse(e=>{e.frustumCulled=!1}),n.add(u),L(t,u),r.push(u),u}async function Mn(e,t){let n=await B(`dolphin`);for(let r=0;r<yn;r++){let i={phase:{value:0},wave:{value:.12},arch:{value:0}},a=bn+r%3*xn,o=jn(n,t,i,a);e.push(rn(o,i,r,yn,a))}U(t.app,t.room)}function Nn(e,t){e.underwater=t.underwater,e.deep=t.deep,e.wet=t.wet,e.opened=t.opened;let n=t.eye;e.eyeX=n.x,e.eyeZ=n.z,e.inPool=n.y<5&&Math.abs(n.x)<G.halfWidth+3&&n.z<G.nearZ+4&&n.z>G.farZ}function Pn(e,t){e.group.position.set(e.x,e.y,e.z),e.group.rotation.set(e.pitch,e.heading,e.roll+e.rollAngle),e.bend.phase.value+=t*(Sn+e.speed*Cn),e.bend.wave.value=wn+e.speed*Tn}function Fn(e,t){e&&(t.y>kn?e.y=999:e.set(t.x,t.z,Math.sin(t.heading),Math.cos(t.heading)))}function In(e,t,n,r){if(e.state!==`swim`||t.wet<=.1||e.speed<=En||Math.random()>=r*Dn)return;let i=e.x-Math.sin(e.heading)*On*e.scale,a=e.z-Math.cos(e.heading)*On*e.scale;n.puff(i,e.y,a,1,.5)}function Ln(e,t){let{room:n,picks:r,water:i,under:a}=e,o=[],s={underwater:!1,deep:1,wet:0,opened:!1,eyeX:0,eyeZ:0,inPool:!1},c={pod:o,view:s,target:t,water:i};return Mn(o,e).catch(e=>console.warn(`[onki3d] dolphins`,e)),{pod:o,askLeap:(e,t,n,r,i)=>an(c,e,t,n,r,i),update(e,t,n){Nn(s,n);let r=i.uniforms.uDolphins.value;for(let i=0;i<o.length;i++){let l=o[i];l.state===`swim`?_n(c,l,e,t,n.underCamera):vn(c,l,e,t),Pn(l,t),Fn(r[i],l),In(l,s,a,t)}},of:e=>o.find(t=>t.group===e),dispose(){for(let e of o){n.remove(e.group);let t=r.indexOf(e.group);t>=0&&r.splice(t,1)}o.length=0}}}var Rn=`#include <common>
varying vec3 vWorld;
uniform sampler2D tScreen;
uniform vec4 uScreenCenter;
uniform vec2 uScreenSize;
uniform float uScreenPower, uTime, uHazeAmount;
uniform vec3 uScreenLight, uFloorPink, uFloorWhite, uStone, uLedLow, uLedHigh,
  uSkyHorizon, uSkyZenith, uSunColor, uPoolLight, uHaze;
vec3 gGn;

${Oe}
${Le}`,zn=`vec3 lightMapIrradiance = (
    bk.r * uLitKey
    + bk.g * mix( uLedLow, uLedHigh, smoothstep( .5, 2.4, vWorld.y ) )
    + bk.b * mix( uSkyHorizon, uSkyZenith, clamp( gGn.y, 0., 1. ) )
    + pow( texture2D( roughnessMap, vRoughnessMapUv ).b, 1.6 ) * uSunColor
    + pow( texture2D( map, vMapUv ).r, 1.6 ) * uPoolLight
      * ( .7 + 1.2 * caustics( vec2( vWorld.x + vWorld.z, vWorld.y * 1.3 ) * .4, uTime * .55 ) )
  ) * lightMapIntensity;`,Bn=`#include <color_fragment>
gGn = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
float topF = step( .5, abs( gGn.y ) );
{
  // the terraces: pink and white checks with a darker seam
  vec2 g = vWorld.xz / 1.6;
  vec2 fw = max( fwidth( g ), vec2( 1e-4 ) );
  vec2 tri = abs( fract( g * .5 ) - .5 ) * 2.;
  vec2 sq = smoothstep( .5 - fw, .5 + fw, tri );
  float ch = sq.x + sq.y - 2. * sq.x * sq.y;
  ch = mix( ch, .5, clamp( max( fw.x, fw.y ) * 1.6, 0., 1. ) );
  vec2 e = .5 - abs( fract( g ) - .5 );
  float seam = 1. - smoothstep( 0., .02 + max( fw.x, fw.y ), min( e.x, e.y ) );
  vec3 flo = mix( uFloorPink, uFloorWhite, ch ) * ( 1. - seam * .3 );
  // the platform and its steps: white slabs
  vec2 pg = vWorld.xz / .9;
  vec2 pe = .5 - abs( fract( pg ) - .5 );
  float plat = step( vWorld.z, -27.9 );
  float slabJoint = 1. - smoothstep( .0, .03 + max( fw.x, fw.y ) * 2., min( pe.x, pe.y ) );
  flo = mix( flo, uFloorWhite * ( 1. - slabJoint * .22 ), plat );
  // the coping round the water: small tiles, now and then an aqua one
  vec2 tq = vWorld.xz / .2;
  vec2 te = .5 - abs( fract( tq ) - .5 );
  float cop = step( .045, vWorld.y ) * step( vWorld.y, .1 ) * ( 1. - plat );
  vec3 tile = mix( vec3( .97, .99, 1. ), vec3( .55, .92, 1. ), step( .84, hash( floor( tq ) ) ) );
  float tileJoint = 1. - smoothstep( .03, .09 + max( fw.x, fw.y ) * 8., min( te.x, te.y ) );
  flo = mix( flo, tile * ( 1. - tileJoint * .4 ), cop );
  diffuseColor.rgb = mix( uStone, flo, topF );
}`,Vn=`#include <opaque_fragment>
{
  // where the reflected view ray meets the plane of the screen, in the screen's 0..1 coordinates
  vec3 Vw = normalize( vWorld - cameraPosition );
  vec3 Rw = reflect( Vw, vec3( 0., 1., 0. ) );
  float tz = ( uScreenCenter.z - vWorld.z ) / min( Rw.z, -1e-4 );
  vec3 hp = vWorld + Rw * tz;
  vec2 su = ( hp.xy - uScreenCenter.xy ) / uScreenSize + .5;
  float blur = clamp( tz * .0016, .002, .05 );
  float inx = smoothstep( -blur, blur * 2., su.x ) * smoothstep( 1. + blur, 1. - blur * 2., su.x );
  float iny = smoothstep( -blur, blur * 2., su.y ) * smoothstep( 1. + blur * 3., 1. - blur * 4., su.y );
  vec2 sc = clamp( su, .01, .99 );
  vec3 rs = (
    texture2D( tScreen, sc ).rgb * 2.
    + texture2D( tScreen, sc + vec2( blur, 0. ) ).rgb
    + texture2D( tScreen, sc - vec2( blur, 0. ) ).rgb
    + texture2D( tScreen, sc + vec2( 0., blur * 2. ) ).rgb
  ) / 5.;
  float fr = .08 + .6 * pow( 1. - max( -Vw.y, 0. ), 3. );
  gl_FragColor.rgb += mix( uScreenLight * .5, rs, .8 ) * inx * iny * fr * uScreenPower * topF
    * step( 0., hp.y );
}`,Hn=`#include <color_fragment>
gGn = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
diffuseColor.rgb = mix( vec3( .8, .97, 1. ), vec3( .5, .9, 1. ),
  hash( floor( ( vWorld.xz + vWorld.y ) / .2 ) ) );`,Un=`#include <color_fragment>
{
  gGn = normalize( cross( dFdx( vWorld ), dFdy( vWorld ) ) );
  float up = step( .7, abs( gGn.y ) );
  // blocks 1.44 long and .72 high, every other course shifted by half a block
  float al = ( vWorld.x + vWorld.z ) / 1.44;
  float rw = vWorld.y / .72;
  float rowi = floor( rw );
  float uu = al + .5 * mod( rowi, 2. );
  float bid = floor( uu );
  vec2 fj = vec2( fract( uu ), fract( rw ) );
  vec2 fwj = vec2( fwidth( al ), fwidth( rw ) ) + 1e-4;
  vec2 dm = min( fj, 1. - fj ) * vec2( 1.44, .72 );
  float px = max( fwj.x * 1.44, fwj.y * .72 );
  // the joints fade out where they get finer than a pixel, and are not drawn on tops
  float joint = ( 1. - smoothstep( .014, .014 + px * 1.3, min( dm.x, dm.y ) ) )
    * clamp( .3 + .04 / px, 0., 1. )
    * ( 1. - smoothstep( .12, .4, max( fwj.x, fwj.y ) ) )
    * ( 1. - up );
  float tint = hash( vec2( bid, rowi ) );
  float stain = valueNoise( vec2( al * .55, rw * .3 ) );
  vec3 st = uStone * ( .9 + .14 * tint * ( 1. - up ) ) * ( .92 + .1 * stain );
  st *= 1. - joint * .42;
  diffuseColor.rgb = st;
}`,Wn=`{
  float hzD = length( vWorld - cameraPosition );
  float hzL = exp( -max( vWorld.y, 0. ) * .22 );
  float haze = clamp( ( 1. - exp( -hzD * .011 ) ) * ( .25 + .75 * hzL ) * uHazeAmount, 0., .5 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, uHaze, haze );
}
#include <tonemapping_fragment>`,Gn=z(`#ff4fb6`),Kn=z(`#22d3f2`),qn=z(`#ff9fd6`),Jn=z(`#9aa2ff`),Yn=z(`#ffc59c`);function Xn(e,t,n,r){let i=ye(e)+`-pool-`+t+(r?`t`:``);return _e(e,i,e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWorld = ( modelMatrix * vec4( position, 1. ) ).xyz;`);let r=e.fragmentShader.replace(`#include <common>`,Rn).replace(/vec3 lightMapIrradiance = \([^;]*;/,zn);r=t===`floor`?r.replace(`#include <color_fragment>`,Bn).replace(`#include <opaque_fragment>`,Vn):t===`basin`?r.replace(`#include <color_fragment>`,Hn):r.replace(`#include <color_fragment>`,Un),e.fragmentShader=r.replace(`#include <tonemapping_fragment>`,Wn)})}function Zn(e,t,n,r){let i={c:{value:z(`#e9b8f3`)},k:{value:I?.32:.38}},a=i.c.value.clone(),o=z(`#cfe2ff`),s=Se(),c={uTime:n.uTime,tScreen:n.tPicture,uHaze:i.c,uHazeAmount:i.k,uScreenCenter:{value:new _(W.x,W.y,W.z,0)},uScreenSize:{value:new ae(W.w,W.h)},uScreenPower:n.uScreenPower,uScreenLight:{value:r},uFloorPink:{value:z(`#ff8fd0`)},uFloorWhite:{value:z(`#fbfbff`)},uStone:{value:z(`#eef0f7`)},uLedLow:{value:z(0)},uLedHigh:{value:z(0)},uSkyHorizon:{value:z(0)},uSkyZenith:{value:z(0)},uSunColor:{value:z(0)},uPoolLight:{value:z(0)}},l=Object.assign({},c,{uStone:{value:z(`#9f9bc8`)},uFloorPink:{value:z(`#d95fa8`)},uFloorWhite:{value:z(`#c3c5e6`)}}),u=new d;return t.add(u),B(`hall`).then(t=>{t.col&&(t.col.colorSpace=``,t.col.needsUpdate=!0);let n=H(t,{lit:s,coat:0,env:1e-4}),r=H(t,{lit:s,coat:.4,env:1e-4}),i=H(t,{lit:s,coat:.3,env:1e-4});r.base.roughness=.5;for(let[e,t,a]of[[n,`stone`,`#e6e9f2`],[r,`floor`,`#f6d4ea`],[i,`basin`,`#9fe9f7`]]){let n=e.base,r=n.userData.toon;Xn(n,t,c,!1),n.lightMapIntensity=1,n.aoMapIntensity=1,n.envMapIntensity=0,n.needsUpdate=!0,r&&(r.map=null,r.color.set(a),Xn(r,t,l,!0),r.needsUpdate=!0)}let a={floor:r,basin:i},o=V(t,e=>(a[e.objectName]||n)[e.materialName]||n.base);u.add(o.root),L(e,o.root),U(e,o.root)}).catch(e=>console.warn(`[onki3d] hall`,e)),{haze:i,uniforms:c,setDay(e){i.c.value.copy(a).lerp(o,e)},update(e,t,n,i){let a=+!!N.state.toon;s.key.value.copy(r).multiplyScalar(3.55*e*(1-a*.5)),c.uLedLow.value.copy(Kn).multiplyScalar(2.3*t*n),c.uLedHigh.value.copy(Gn).multiplyScalar(2.6*t*n),c.uSkyHorizon.value.copy(qn).multiplyScalar(.66),c.uSkyZenith.value.copy(Jn).multiplyScalar(.6),c.uSunColor.value.copy(Yn).multiplyScalar(3.1*i),c.uPoolLight.value.copy(Kn).multiplyScalar(2.3+.6*t)}}}var Qn=`
uniform float uTime, uPixelScale, uDaylight;
attribute float aSeed;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  float tw = .55 + .45 * sin(uTime * (1.3 + aSeed * 2.2) + aSeed * 31.);
  // a bulb about 10 cm across, in pixels at its distance
  gl_PointSize = clamp(uPixelScale * .1 / max(-mv.z, .5), 1.5, 16.) * (.8 + .3 * tw);
  vAlpha = tw * (1. - uDaylight * .6);
  if (aSeed < .42) vColor = vec3(1., .4, .8);
  else if (aSeed < .72) vColor = vec3(1., .94, .98);
  else vColor = vec3(.45, .7, 1.);
}`,$n=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = (smoothstep(.5, .1, d) * .55 + smoothstep(.16, 0., d)) * vAlpha;
  if (a < .02) discard;
  gl_FragColor = vec4(vColor, a);
}`,er=`
varying vec3 vColor, vWorld;
void main() {
  vColor = vec3(1.);
#ifdef USE_INSTANCING_COLOR
  vColor = instanceColor;
#endif
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,tr=`
varying vec3 vColor, vWorld;
uniform float uTime, uBrightness, uFlash;
void main() {
  float run = .74 + .26 * sin(vWorld.z * .5 + vWorld.y * .8 + uTime * 2.2);
  float dio = .84 + .16 * step(.3, fract((vWorld.x + vWorld.y + vWorld.z) * 7.));
  float fl = uFlash * (.5 + .5 * sin(vWorld.z * .9 + uTime * 14.));
  gl_FragColor = vec4(vColor * run * dio * (.85 + fl * 1.6) * uBrightness, 1.);
#include <colorspace_fragment>
}`,nr=`
varying vec3 vNormal, vWorld;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,rr=`
varying vec3 vNormal, vWorld;
uniform vec3 uLowSky, uZenith, uWater, uSunDirection;
void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 R = reflect(-V, N);
  float y = R.y;
  vec3 sky = mix(vec3(1., .96, .98), mix(uLowSky, uZenith, smoothstep(.1, .8, y)), smoothstep(0., .2, y));
  vec3 water = mix(vec3(.05, .04, .2), uWater * .9, smoothstep(-.04, -.7, y));
  vec3 c = y > 0. ? sky : water;
  c += vec3(1.) * pow(max(dot(R, uSunDirection), 0.), 40.) * 2.2;
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,ir=[.3,1.5,1.75],ar=[1.8,.36,1.25],or=[1.3,1.45,1.75];function sr(){let e=[],t=(t,n,r,i,a,o,s)=>e.push([t,n,r,i,a,o,s]);for(let e of[-1,1]){t(e*(G.halfWidth+.03),.095,-12.25,.07,.04,42.6,ir),t(e*(Me-1.27),13.93,-13.5,.07,.05,38.4,ar),t(e*(W.w/2+.07),W.y,W.z+.09,.09,W.h+.26,.07,or),t(e*14.45,Pe+.03,-33.47,6.1,.05,.07,ir);for(let n of Ne)t(e*Me,7,n+.83,.17,10.5,.03,ar),t(e*(Me-.83),7,n,.03,10.5,.17,ar)}t(0,.095,G.nearZ+.03,G.halfWidth*2+.13,.04,.07,ir),t(0,W.y+W.h/2+.08,W.z+.09,W.w+.23,.09,.07,or),t(0,W.y-W.h/2-.08,W.z+.09,W.w+.23,.09,.07,or);for(let e=1;e<=6;e++)t(0,Pe-.2*e+.2-.028,-33.5+.5*(e-1)+.02,G.halfWidth*2,.035,.05,e%2?ir:or);let{y:n,z:r,w:i,h:a}=q;for(let e of[-1,1])t(0,n+e*(a/2+.05),r+.18,i+.2,.07,.05,ar),t(e*(i/2+.05),n,r+.18,.07,a+.17,.05,ar);return e}function cr(e,t){let n=[],r=[],i=[];for(let e of[-1,1])for(let t=0;t<Ne.length-1;t++){let a=Ne[t]-.9,o=Ne[t+1]+.9,s=e*(Me-.85),c=0,l=0,u=0;for(let e=0;e<=24;e++){let t=e/24,d=a+(o-a)*t,f=9.4-5.2*t*(1-t);e&&r.push(c,l,u,s,f,d),c=s,l=f,u=d,e>0&&e<24&&(n.push(s,f-.14,d),i.push(Math.random()))}}let a=new y;a.setAttribute(`position`,new u(r,3));let s=new o(a,new E({color:2758216,transparent:!0,opacity:.75}));s.raycast=()=>{},e.add(s);let c=new y;c.setAttribute(`position`,new u(n,3)),c.setAttribute(`aSeed`,new u(i,1));let l=new h(c,new A({uniforms:t,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,fog:!1,vertexShader:Qn,fragmentShader:$n}));l.frustumCulled=!1,l.raycast=()=>{},e.add(l)}function lr(t,n){let r=sr(),i=new e(new D(1,1,1),new A({fog:!1,toneMapped:!1,uniforms:n,vertexShader:er,fragmentShader:tr}),r.length),a=new f,o=new O;r.forEach((e,t)=>{a.position.set(e[0],e[1],e[2]),a.scale.set(e[3],e[4],e[5]),a.updateMatrix(),i.setMatrixAt(t,a.matrix),i.setColorAt(t,o.setRGB(e[6][0],e[6][1],e[6][2]))}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.raycast=()=>{},i.frustumCulled=!1,t.add(i)}function ur(e,t){let n=[];for(let e=0;e<=8;e++)n.push(new M(-.2,-1.2+e*.24,0));for(let e=1;e<12;e++){let t=Math.PI-e/12*Math.PI;n.push(new M(.12+Math.cos(t)*.32,.72+Math.sin(t)*.32,0))}for(let e=0;e<=3;e++)n.push(new M(.44,.72-e*.22,0));let r=new w(new te(n),56,.038,10,!1),i=new C(.028,.028,.6,8);for(let[n,o,s]of[[G.halfWidth,-13.5,0],[-G.halfWidth,-2.5,Math.PI],[G.halfWidth,4.5,0]]){let c=new d;for(let e of[-.3,.3]){let n=new a(r,t);n.position.z=e,c.add(n)}for(let e of[-.3,-.62,-.94]){let n=new a(i,t);n.rotation.x=Math.PI/2,n.position.set(-.2,e,0),c.add(n)}c.position.set(n,0,o),c.rotation.y=s,c.scale.setScalar(1.25),c.traverse(e=>{e.raycast=()=>{}}),e.add(c)}}function dr(e,{time:t,sky:n,aqua:r,picks:i}){let o={uTime:t,uBrightness:{value:0},uFlash:{value:0}},s={uTime:t,uPixelScale:{value:900},uDaylight:n.uDaylight};cr(e,s),lr(e,o);let c=new A({fog:!1,toneMapped:!1,uniforms:{uLowSky:n.uLowSky,uZenith:n.uZenith,uWater:r,uSunDirection:{value:Fe}},vertexShader:nr,fragmentShader:rr});ur(e,c);let l=[];return B(`props`).then(t=>{let n=t.parts.find(e=>e.objectName===`star`),r=t.parts.find(e=>e.objectName===`heart`);[[n,-15.3,14.4,-35.6,1.15],[n,15.4,12.2,-35.2,.85],[r,-15.6,9.2,-34.9,.6]].forEach(([t,n,r,o,s],u)=>{if(!t)return;let d=new a(t.geometry,c);d.position.set(n,r,o),d.scale.setScalar(s),d.userData={kind:`star`,y:r,i:u,spin:0},e.add(d),l.push(d),i.push(d)})}).catch(()=>{}),{update(e,t,n,r,i){o.uBrightness.value=.3+.7*n,o.uFlash.value=r*r,s.uPixelScale.value=i;for(let n of l){let r=n.userData;r.spin=Math.max(0,r.spin-t*9),n.rotation.y+=t*(.5+r.spin),n.position.y=r.y+Math.sin(e*.8+r.i*2)*.25}}}}var fr=.06,pr=G.y-.3,mr=-2.6,hr=26,gr=14,_r=40,vr=12;function yr(e){for(;e&&!(e.userData&&e.userData.kind);)e=e.parent;return e}function br({camera:e,under:t,picks:n,dolphins:r,set:i}){let a=new x,{origin:o,direction:s}=a.ray,c=[],l=[],u=-1,d=(n,r)=>a.setFromCamera(n,r?t.camera:e);function f(){l.length=0;for(let e of r.pod)l.push(e.group);return l}function p(e){let t=((s.y>fr?pr:mr)-o.y)/s.y,n=Math.abs(s.y)>.02&&t>0?Math.min(hr,t):gr;return e.set(R(o.x+s.x*n,-J.halfWidth,J.halfWidth),R(o.y+s.y*n,K+.6,pr),R(o.z+s.z*n,J.farZ,J.nearZ)),!0}function m(e){if(s.y>-.01)return!1;let t=(G.y-o.y)/s.y,n=o.x+s.x*t,r=o.z+s.z*t;return Math.abs(n)>G.halfWidth||r>G.nearZ||r<G.farZ?!1:(e.set(n,0,r),!0)}return{get chairIndex(){return u},pick(e,t){d(e,t),c.length=0,a.intersectObjects(t?f():n,!0,c);for(let e of c){let t=yr(e.object);if(t&&t.visible)return u=t===i.chairs?e.instanceId:-1,t}return u=-1,null},waterPoint(e,t,n){return d(e,t),t?p(n):m(n)},screenPoint(e,t){if(d(e,!1),s.z>=-.01)return!1;let n=(W.z+.02-o.z)/s.z,r=o.x+s.x*n,i=o.y+s.y*n;return n<=0||Math.abs(r-W.x)>=W.w/2||Math.abs(i-W.y)>=W.h/2?!1:(t.set((r-W.x)/W.w+.5,(i-W.y)/W.h+.5),!0)},lightPoint(e,t){d(e,!0);let n=vr;return s.y<-.03?n=Math.min(_r,(K-o.y)/s.y):s.y>.03&&(n=(G.y-o.y)/s.y),t.copy(o).addScaledVector(s,n)}}}var Q=ve.cinema.cursor,xr=1.05,Sr=18,Cr=1.2,wr=14,Tr=1.4,Er=6.2,Dr=.35,Or=1.9;function kr(e){return e===`screen`?`eyes`:e===`water`?`grab`:`hand`}function Ar(e,{screen:t,set:n,underwater:r}){let i=e.userData.kind;if(i===`box`)return pe(Q.marqueeFilm,{title:t.films[e.userData.k].title});if(i===`reel`)return Q.marqueeShowreel;if(i===`seat`)return``;if(i===`camera`)return Q.camera;if(/lamp/.test(i))return n.lampsOn?Q.lampsOff:Q.lampsOn;if(i===`clap`)return Q.clapperboard;if(i===`dolphin`)return Q.dolphin;if(i===`star`)return Q.star;if(i===`water`)return r?Q.underwater:Q.water;let a=t.films[t.shown()];return pe(a.website?Q.screenSite:Q.screenOpen,{title:a.title})}function jr(e){return N.hasFinePointer?e?Q.underwater:Q.dragFilms:``}function Mr(e,{set:t,dolphins:n}){let r=e.userData.kind;r!==`seat`&&(r===`box`?(N.Film.show(e.userData.k),N.SFX.chan()):r===`reel`?(N.SFX.chan(),N.toast(ve.cinema.toasts.showreel,1800),N.go(`reel`)):r===`screen`?N.Film.open():r===`camera`||/lamp/.test(r)||r===`clap`?t.press(r):r===`dolphin`?n.askLeap(n.of(e),void 0,void 0,!0)&&(N.SFX.blip(520,.05,`sine`,.06),N.award&&N.award(`pop`)):r===`star`&&(e.userData.spin=14,N.SFX.blip(1200,.04,`sine`,.06)))}function Nr(e,t){let n=null,r=1/0;for(let i of e){if(i.state!==`swim`||i.runUp>0)continue;let e=Math.hypot(i.x-t.x,i.z-t.z);e<r&&(r=e,n=i)}return{nearest:n,distance:r}}function Pr(e,t,{tap:n,longStir:r,underwater:i},{water:a,under:o,dolphins:s}){let{nearest:c,distance:l}=Nr(s.pod,t);if(n&&(a.splash(e.waterX,e.waterZ,xr),i&&o.puff(t.x,t.y,t.z,Sr,Cr)),!c)return;let u=R(l/Er,Dr,Or);s.askLeap(c,t.x,t.z,r,u)}function Fr(e,{dolphins:t,under:n}){let r=t.of(e);t.askLeap(r,void 0,void 0,!0)&&(n.puff(r.x,r.y,r.z,wr,Tr),N.award&&N.award(`pop`))}var Ir=/camera|lamp|clap|dolphin/,Lr={userData:{kind:`water`}},Rr=9,zr=8,Br=46,Vr=3,Hr=7,Ur=4,Wr=5,Gr=1.5,Kr=.2,qr={calm:{every:.3,gap:.8,strength:.55},stirring:{every:.13,gap:.45,strength:1.02}},Jr={calm:{gap:.6,count:1,spread:.35,drift:0},stirring:{gap:.25,count:3,spread:.9,drift:3}};function Yr(){return{ndc:new ae(Rr,Rr),inside:!1,underwater:!1,hot:null,press:null,dragged:0,stirred:0,overWater:!1,strength:0,screenUv:new ae(.5,.5),lightGoal:new M,trail:{time:0,x:99,z:99}}}var Xr=e=>!!(e.press&&e.press.onWater);function Zr(e,t,n){(e.dataset.cur!==t||(e.dataset.curTag||``)!==n)&&(e.dataset.cur=t,n?e.dataset.curTag=n:delete e.dataset.curTag,N.Cursor.refresh&&N.Cursor.refresh())}function Qr(e,t,n){let{canvas:r,screen:i,set:a,aim:o}=t;if(a.highlightChair(n&&n===a.chairs?o.chairIndex:-1),n===e.hot)return;e.hot&&Ir.test(e.hot.userData.kind)&&je(e.hot,!1),e.hot=n;let s=`grab`,c=jr(e.underwater);if(n){let t=n.userData.kind;s=kr(t),Ir.test(t)&&je(n,!0),c=Ar(n,{screen:i,set:a,underwater:e.underwater})}Zr(r,s,c)}function $r(e,t,n){de(t,n,e.ndc),e.inside=n.pointerType!==`touch`,e.press&&(e.dragged=Math.max(e.dragged,Math.abs(n.clientX-e.press.x)),e.dragged>zr&&N.Cursor.lock&&N.Cursor.lock(`grabbing`))}function ei(e,t){e.inside=!1,e.ndc.set(Rr,Rr),Qr(e,t,null)}function ti(e,t,n){if(n.button)return;let{canvas:r,aim:i,target:a}=t;de(r,n,e.ndc);let o=i.pick(e.ndc,e.underwater),s=!o&&i.waterPoint(e.ndc,e.underwater,a.point);if(e.press={x:n.clientX,thing:o,onWater:s,waterX:s?a.point.x:0,waterZ:s?a.point.z:0},e.dragged=0,e.stirred=0,s)try{r.setPointerCapture(n.pointerId)}catch{}}function ni(e,t,n){let r=e.press;if(!r)return;e.press=null,N.Cursor.unlock&&N.Cursor.unlock();let i=e.dragged<=zr;if(r.onWater){let n={tap:i,longStir:e.stirred>Vr,underwater:e.underwater};Pr(r,t.target.point,n,t);return}if(e.underwater){i&&r.thing&&r.thing.userData.kind===`dolphin`&&Fr(r.thing,t);return}let a=n.clientX-r.x;Math.abs(a)>Br?(N.Film.step(a<0?1:-1),N.SFX.chan()):i&&r.thing&&Mr(r.thing,t)}function ri(e,t){let n=t.canvas,r=t=>$r(e,n,t),i=()=>ei(e,t),a=n=>ti(e,t,n),o=n=>ni(e,t,n),s=()=>{e.press=null};return n.addEventListener(`pointermove`,r),n.addEventListener(`pointerleave`,i),n.addEventListener(`pointerdown`,a),addEventListener(`pointerup`,o),addEventListener(`pointercancel`,s),()=>{n.removeEventListener(`pointermove`,r),n.removeEventListener(`pointerleave`,i),n.removeEventListener(`pointerdown`,a),removeEventListener(`pointerup`,o),removeEventListener(`pointercancel`,s)}}function ii(e,t,n){let r=e.trail,i=Xr(e),a=i?Jr.stirring:Jr.calm,o=Math.hypot(n.x-r.x,n.z-r.z);if(o<=a.gap)return;let s=(n.x-r.x)*a.drift,c=(n.z-r.z)*a.drift;t.puff(n.x,n.y,n.z,a.count,a.spread,s,c),r.x=n.x,r.z=n.z,i&&(e.stirred+=o)}function ai(e,t,n,r){let i=e.trail,a=Xr(e),o=a?qr.stirring:qr.calm,s=Math.hypot(n.x-i.x,n.z-i.z);r-i.time<=o.every||s<=o.gap||(i.time=r,i.x=n.x,i.z=n.z,t.splash(n.x,n.z,o.strength),a&&(e.stirred+=s))}function oi(e,{aim:t,target:n,under:r}){if(e.overWater=t.waterPoint(e.ndc,!0,n.point),!e.overWater)return;ii(e,r,n.point);let i=t.lightPoint(e.ndc,e.lightGoal),a=r.uniforms.uHandLight.value;a.x+=(i.x-a.x)*Kr,a.y+=(i.y-a.y)*Kr,a.z+=(i.z-a.z)*Kr}function si(e,{aim:t,target:n}){let r=t.screenPoint(e.ndc,e.screenUv),i=e.hot,a=!i||i===Lr||Xr(e);return!r&&a&&(e.overWater=t.waterPoint(e.ndc,!1,n.point)),r}function ci(e,t,n,r){let i=t.uniforms.uPointer.value,a=1-Math.exp(-r*Hr);i.x+=(e.screenUv.x-i.x)*a,i.y+=(e.screenUv.y-i.y)*a;let o=n&&!N.prefersReducedMotion?1:0;i.z+=(o-i.z)*(1-Math.exp(-r*Ur))}function li(e,{water:t,under:n,target:r},i){let a=Xr(e);r.on=e.overWater,r.fast=a;let o=0;e.overWater&&(o=a?Gr:1),e.strength+=(o-e.strength)*(1-Math.exp(-i*Wr));let s=t.uniforms.uHand.value;e.overWater?s.set(r.point.x,r.point.z,e.strength):s.z=e.strength,n.uniforms.uHandLight.value.w=e.underwater?e.strength:0}function ui(e,t,n,r){e.overWater=!1;let i=!1;e.inside&&e.underwater?oi(e,t):e.inside&&(i=si(e,t)),ci(e,t.screen,i,r),li(e,t,r),e.overWater&&!e.underwater&&ai(e,t.water,t.target.point,n)}function di(e,t){e.inside&&!e.press&&Qr(e,t,t.aim.pick(e.ndc,e.underwater)||(e.overWater?Lr:null))}function fi(e){let t=Yr(),n={...e,aim:br(e)};return{update:(e,r)=>ui(t,n,e,r),updateHot:()=>di(t,n),get hot(){return t.hot},setUnderwater(r){t.underwater=r,Qr(t,n,null),e.canvas.dataset.cur=`grab`},get aimX(){return t.inside?R(t.ndc.x,-1,1):0},get aimY(){return t.inside?R(t.ndc.y,-1,1):0},dispose:ri(t,n)}}var pi=[.04,.16,.28,.4,.52],mi=7,hi=4;function gi({app:e,section:t,canvas:n,under:r,dolphins:i,pointer:a,sunlight:o}){let{renderer:s,scene:c,camera:l}=e,u=n.parentElement||t,d=u.offsetHeight||innerHeight;N.onGeo(()=>{d=u.offsetHeight||d});let f=1,p=0,m=!1,h=0,g=1,_={underwater:!1,deep:1,wet:0,opened:!1,eye:l.position,underCamera:r.camera},v={opened:!1,surfacing:0};function y(){let e=N.geo.vh,n=N.box(t),r=u===t?n.top:Math.min(Math.max(n.top,0),n.bottom-d),i=r+(u===t?n.height:d);r<e*.5&&i>e*.5&&(v.opened=!0)}function b(e){if(!N.prefersReducedMotion)for(let t=0;t<pi.length;t++){if(e<pi[t]||p>=pi[t])continue;let n=m?r.camera.position:l.position,a=t%2?hi:-4,o=null;for(let e of i.pod)e.state!==`swim`||e.runUp>0||Math.hypot(e.x-n.x,e.z-n.z)<=mi||(!o||Math.abs(e.x-a)<Math.abs(o.x-a))&&(o=e);o&&i.askLeap(o,(t%2?1:-1)*(2+t),-14-t*3,t===2,.25)}}v.updateSurfacing=()=>{v.opened||y(),f=N.state.surfaceProgress==null?1:N.state.surfaceProgress;let e=f*f*(3-2*f);v.surfacing=(N.state.aboutProgress||0)<1?1-e:0,b(f),p=f},v.dolphinView=()=>(_.underwater=m,_.deep=g,_.wet=h,_.opened=v.opened,_.eye=m?r.camera.position:l.position,_);function x(t){let n=e.w,i=e.h,a=R(Math.round((1-t)*i),0,i);return t<=0||a>=i?(r.draw(o.uniforms),!1):(s.setScissorTest(!0),a>0&&(s.setScissor(0,0,n,a),r.draw(o.uniforms)),s.setScissor(0,a,n,i-a),s.render(c,l),s.setScissorTest(!1),!1)}return v.draw=(e,t,n)=>{let i=N.state.aboutProgress||0,o=N.state.waterLine==null?2:N.state.waterLine,s=o<1.001&&i<1,c=m;return m=s&&o<.5,h+=(+!!s-h)*(1-Math.exp(-t*4)),g+=((s&&f<.5?1:0)-g)*(1-Math.exp(-t*1.3)),c!==m&&(u.style.setProperty(`--air`,m?`0`:`1`),a.setUnderwater(m)),h>.02&&r.update(e,t),!s||(r.place(e,n.x,n.y),x(o))},v}var _i=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,vi=`
uniform sampler2D tPicture, tNextPicture;
uniform float uChange, uCrossFade, uTime, uScreenPower;
uniform vec3 uPointer;
varying vec2 vUv;
${Ae}

/** A sample with the colour channels a little apart (ca: the split). */
vec3 splitSample(sampler2D t, vec2 u, float ca) {
  return vec3(texture2D(t, u + vec2(ca, 0.)).r, texture2D(t, u).g, texture2D(t, u - vec2(ca, 0.)).b);
}

void main() {
  // depth under the pointer: the picture lies a little behind its frame
  vec2 uv = (vUv - .5) * (1. - .05 * uPointer.z) + .5 - (uPointer.xy - .5) * .044 * uPointer.z;
  // the cut: a line (ly) runs down, from just above the top (1.07) to just below the bottom; its core and glow
  float m = clamp(uChange, 0., 1.);
  float cut = step(.001, uChange) * step(uChange, .999) * (1. - step(.5, uCrossFade));
  float ly = 1.07 - m * 1.14;
  float dy = vUv.y - ly;
  float core = exp(-dy * dy * 7000.) * cut;
  float glow = exp(-dy * dy * 260.) * cut;
  vec2 u2 = vec2(uv.x + sin(vUv.y * 90. + uTime * 24.) * .004 * glow, uv.y);
  float ca = .0025 + .01 * glow;
  vec3 c;
  if (uCrossFade > .5)
    c = mix(splitSample(tPicture, u2, ca), splitSample(tNextPicture, u2, ca), m * m * (3. - 2. * m));
  else
    c = mix(splitSample(tPicture, u2, ca), splitSample(tNextPicture, u2, ca), step(0., dy) * cut);
  c *= 1. + .55 * exp(-max(dy, 0.) * 16.) * cut;
  vec3 glowColor = mix(vec3(1., .32, .74), vec3(.3, .55, 1.), .5 + .5 * sin(vUv.x * 5. + uTime * 2.));
  c += vec3(1.) * core * 1.7 + glowColor * glow * .85;
  // the light of the hand, a streak of gloss on the glass
  vec2 pd = (vUv - uPointer.xy) * vec2(1.78, 1.);
  float pl = exp(-dot(pd, pd) * 9.) * .1 * uPointer.z;
  float gs = vUv.x + vUv.y * .35 - (uPointer.x * 1.2 + .08);
  float gloss = smoothstep(.09, 0., abs(gs)) * .05 + smoothstep(.02, 0., abs(gs - .14)) * .035;
  c += vec3(1.) * pl + vec3(.8, .9, 1.) * gloss * uPointer.z;
  // fuller colour
  float lu = dot(c, vec3(.299, .587, .114));
  c = mix(vec3(lu), c, 1.18);
  c = max((c - .5) * 1.06 + .5, 0.);
  // scan lines and panel cells, faded out where they get finer than a pixel
  float fx = fwidth(vUv.y * 540.);
  float sl = 1. - .07 * (1. - smoothstep(.25, .6, fx)) * (.5 + .5 * sin(vUv.y * 3392.));
  vec2 pg = fract(vUv * vec2(960., 540.));
  float fg = max(fwidth(vUv.x * 960.), fx);
  float grid = 1. - .1 * (1. - smoothstep(.2, .5, fg)) * (1. - smoothstep(0., .18, min(pg.x, pg.y)));
  c *= sl * grid;
  // soft corners, grain, a darker rim
  vec2 vc = vUv - .5;
  c *= 1. - .18 * dot(vc, vc) * 2.2;
  c += (hash(vUv * vec2(731., 397.) + fract(uTime * 7.)) - .5) * .025;
  float vg = smoothstep(.0, .02, vUv.x) * smoothstep(1., .98, vUv.x)
    * smoothstep(0., .03, vUv.y) * smoothstep(1., .97, vUv.y);
  c *= .95 + .05 * vg;
  gl_FragColor = vec4(c * uScreenPower, 1.);
#include <colorspace_fragment>
}`,yi=`
varying vec2 vPlane;
void main() {
  vPlane = (uv - .5) * vec2(1.7, 2.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,bi=`
varying vec2 vPlane;
uniform vec3 uScreenLight;
uniform float uScreenPower;
void main() {
  vec2 d = max(abs(vPlane) - .5, 0.);
  float a = exp(-length(d * vec2(1., .6)) * 9.) * step(.0001, d.x + d.y) * .42 * uScreenPower;
  gl_FragColor = vec4((uScreenLight * .8 + .2) * a, 1.);
#include <colorspace_fragment>
}`,xi=`
varying vec2 vPlane;
void main() {
  vPlane = (uv - .5) * vec2(2.6, 1.5);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,Si=`
varying vec2 vPlane;
uniform vec3 uScreenLight;
uniform float uScreenPower, uTime, uAspect;

float streak(float y0) {
  float dy = abs(vPlane.y - y0);
  return (exp(-dy * dy * 9000.) * .85 + exp(-dy * dy * 380.) * .2) * exp(-max(abs(vPlane.x) - .4, 0.) * 1.7);
}

/** A four-point star at c, of size s. */
float star(vec2 c, float s) {
  vec2 d = (vPlane - c) * vec2(1., uAspect) / s;
  float rays = pow(max(1. - abs(d.x) * 1.3, 0.), 3.) * exp(-abs(d.y) * 36.)
    + pow(max(1. - abs(d.y) * 1.3, 0.), 3.) * exp(-abs(d.x) * 36.);
  return rays * .8 + exp(-dot(d, d) * 55.) * .7;
}

void main() {
  float tw = .55 + .45 * sin(uTime * 1.3);
  float tw2 = .55 + .45 * sin(uTime * .9 + 2.);
  float st = star(vec2(.5, .5), .085) * tw
    + star(vec2(-.5, .5), .075) * tw2
    + star(vec2(.5, -.5), .07) * tw2
    + star(vec2(-.5, -.5), .085) * tw;
  vec3 tint = mix(vec3(1., .5, .88), vec3(.5, .72, 1.), smoothstep(-.9, .9, vPlane.x));
  vec3 c = (uScreenLight * .7 + .3) * (streak(.5) + streak(-.5)) * tint;
  c += vec3(1., .94, 1.) * st * .55;
  gl_FragColor = vec4(c * uScreenPower * .6, 1.);
#include <colorspace_fragment>
}`;function Ci(e){return e.colorSpace=re,e.minFilter=e.magFilter=s,e.generateMipmaps=!1,e}function wi(e){let t=e.el&&e.el.getContext?e.el:document.createElement(`canvas`);return Ci(new S(t))}function Ti(e,t){let n=N.Film,r=n.film,i=r.length,o=r.map(e=>N.Clips.get(e.clip)),s=o.map(e=>{let t=wi(e);return t.anisotropy=4,{texture:t,version:-1,at:0}}),c=location.protocol!==`file:`&&n.vid?Ci(new oe(n.vid)):null,l={tPicture:{value:s[0].texture},tNextPicture:{value:s[0].texture},uChange:{value:0},uCrossFade:{value:0},uTime:{value:0},uScreenPower:{value:0},uPointer:{value:new M(.5,.5,0)}},u=new a(new m(W.w,W.h),new A({uniforms:l,toneMapped:!1,fog:!1,vertexShader:_i,fragmentShader:vi}));u.position.set(W.x,W.y,W.z),u.userData.kind=`screen`,e.add(u);let d=(e,n,r,i)=>new A({transparent:!0,depthWrite:!1,depthTest:i,blending:2,fog:!1,toneMapped:!1,uniforms:Object.assign({uScreenLight:{value:t},uScreenPower:l.uScreenPower},r),vertexShader:e,fragmentShader:n}),f=new a(new m(W.w*1.7,W.h*2),d(yi,bi,{},!0));f.position.set(W.x,W.y,W.z+.62),f.raycast=()=>{},f.renderOrder=3,e.add(f);let p=new a(new m(W.w*2.6,W.h*1.5),d(xi,Si,{uTime:l.uTime,uAspect:{value:W.h/W.w}},!1));p.position.set(W.x,W.y,W.z+.7),p.raycast=()=>{},p.renderOrder=4,e.add(p);let h={current:n.focus>=0?n.focus:0,pending:-1,sharp:!1},g=0,_=0;l.tPicture.value=s[h.current].texture,l.tNextPicture.value=s[h.current].texture;function v(e){let t=o[e],n=s[e],r=performance.now();if(N.Clips.touch(t),t.ver===n.version&&t.draw&&t.ctx&&r-n.at>240)try{t.draw(t.ctx,r/1e3+(t.t0||0)),t.ver++}catch{}t.ver!==n.version&&t.el&&t.el.getContext&&(n.version=t.ver,n.at=r,n.texture.needsUpdate=!0)}function y(e){return e===h.current&&h.pending<0?!1:(h.pending>=0&&(h.current=h.pending,l.tPicture.value=l.tNextPicture.value),h.sharp&&(l.tPicture.value=s[h.current].texture),h.pending=e,_=0,g=0,h.sharp=!1,l.tNextPicture.value=s[e].texture,l.uCrossFade.value=0,l.uChange.value=0,!0)}function b(e){if(h.pending>=0){if(g+=e/.9,l.uChange.value=R(g,0,1),g<1)return;h.current=h.pending,h.pending=-1,l.tPicture.value=l.tNextPicture.value,l.uChange.value=0,g=0;return}let t=n.vid;!h.sharp&&c&&n.vidK===h.current&&t.readyState>=2&&!t.paused&&t.currentTime>.04?(_!==1&&(_=1,g=0,l.tNextPicture.value=c,l.uCrossFade.value=1),g+=e/.6,l.uChange.value=R(g,0,1),g>=1&&(l.tPicture.value=c,l.uChange.value=0,l.uCrossFade.value=0,_=0,h.sharp=!0,g=0)):h.sharp&&n.vidK!==h.current&&(h.sharp=!1,l.tPicture.value=s[h.current].texture)}return{mesh:u,uniforms:l,clips:o,strips:s,state:h,count:i,films:r,keep:v,change:y,update:b,shown:()=>h.pending>=0?h.pending:h.current}}var Ei=new Map;function Di(e){let t=e&&e.atlas;if(!t||!t.url||!t.frames)return null;if(Ei.has(e))return Ei.get(e);Ei.set(e,null);let n=new Image;return n.onload=()=>{try{Ei.set(e,Oi(n,t))}catch{Ei.set(e,!1)}},n.onerror=()=>Ei.set(e,!1),n.src=t.url,null}function Oi(e,t){let n=Math.ceil(t.frames/t.columns),r=document.createElement(`canvas`);r.width=t.columns*8,r.height=n*4;let i=r.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,t.columns*t.width,n*t.height,0,0,r.width,r.height);let a=i.getImageData(0,0,r.width,r.height).data,o=new Float32Array(t.frames*3),s=8160;for(let e=0;e<t.frames;e++){let n=e%t.columns*8,i=(e/t.columns|0)*4,c=0,l=0,u=0;for(let e=0;e<4;e++)for(let t=0;t<8;t++){let o=((i+e)*r.width+n+t)*4;c+=a[o],l+=a[o+1],u+=a[o+2]}o[e*3]=c/s,o[e*3+1]=l/s,o[e*3+2]=u/s}return o}function ki(e,t){let n=e.atlas,r=n.frames;if(t){let e=t.duration||0,i=t.currentTime||0,a=e>r/n.fps+.3?i/e*r:i*n.fps;return Math.min(r-1,Math.max(0,Math.floor(a)))}let i=Math.floor((performance.now()/1e3+(e.t0||0))*n.fps)%r;return i<0?i+r:i}function Ai(e,t){let n=e.clone(),r=document.createElement(`canvas`);r.width=8,r.height=4;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=0,o=!0;t.forEach(Di);function s(e,t,r){n.setRGB(e,t,r,re);let i=Math.max(n.r,n.g,n.b,.001);n.multiplyScalar(Math.min(2.4,.6/i)*.5+.5)}function c(e){if(!e||!(e.videoWidth||e.width))return;i.drawImage(e,0,0,8,4);let t=i.getImageData(0,0,8,4).data,n=0,r=0,a=0;for(let e=0;e<t.length;e+=4)n+=t[e],r+=t[e+1],a+=t[e+2];let o=t.length/4*255;s(n/o,r/o,a/o)}function l(t,r,i,l){let u=N.Film.vid,d=Di(i);if(d){if(t-a>.14){a=t;let e=ki(i,l&&u?u:null)*3;s(d[e],d[e+1],d[e+2])}}else if(t-a>.56){a=t;try{c(l&&o?u:i.el)}catch{o=!1}}e.lerp(n,1-Math.exp(-r*6))}return{update:l}}var ji=[[-14.2,Pe,-34,-.5],[-14.9,0,-1.2,.5],[14.6,0,-6.4,-.45],[15.9,0,-3.2,-.3]],Mi=2.42,Ni=Mi*9/16,Pi=2.68,Fi=new O(1.9,.5,1.4);function Ii(e,t,n,r){let i=new d;for(let o of[-1,1]){let s=new a(new D(Mi+t*2,n,.08),e),c=new a(new D(n,Ni+t*2,.08),e);s.position.y=o*(Ni/2+r),c.position.x=o*(Mi/2+r),s.raycast=c.raycast=()=>{},i.add(s,c)}return i}function Li({app:t,room:n,picks:r,sunlight:i,screen:o}){let s={chairs:null,lampsOn:1},c=null,u=0,p=null,h=0,g=new O;B(`aero`).then(a=>{let o=H(a,{coat:.3,env:1e-4});o.base.envMapIntensity=0,o.metal.envMapIntensity=0,o.metal.metalness=.2,o.metal.color.set(9081e3),i.apply(o.base),i.apply(o.metal),o.led=new l({color:0xfff1cc,toneMapped:!1});let u=a.parts.find(e=>e.objectName===`chair`);if(u){let t=new e(u.geometry,o.base,ji.length);t.userData.kind=`seat`;let i=new f;ji.forEach(([e,n,r,a],o)=>{i.position.set(e,n,r),i.rotation.set(0,Math.PI+a,0),i.scale.setScalar(1.35),i.updateMatrix(),t.setMatrixAt(o,i.matrix),t.setColorAt(o,g.setRGB(1,1,1))}),t.instanceMatrix.needsUpdate=!0,n.add(t),r.push(t),s.chairs=t}let d=(e,i,s,c,l)=>{let u=V(a,o,t=>t.objectName!==e),d=u.nodes[e];return d&&d.position.set(0,0,0),u.root.position.set(i,0,s),u.root.rotation.y=c,u.root.scale.setScalar(l),u.root.userData.kind=e,n.add(u.root),L(t,u.root),r.push(u.root),u.root};c=d(`camera`,-15.6,-34.5,.5,1.75),c.position.y=Pe,d(`lamp`,16.1,-34.9,-.55,1.7).position.y=Pe,d(`lamp`,-15.9,-8.6,Math.PI+.75,1.5).userData.kind=`lamp2`,U(t,n)}).catch(e=>console.warn(`[onki3d] cine props`,e)),B(`props`).then(e=>{let a=H(e,{tint:0xffffff,env:1e-4});a.base.envMapIntensity=0,a.metal.envMapIntensity=0,a.metal.metalness=.25,a.metal.color.set(0xb9bfd6),i.apply(a.base),i.apply(a.metal),a.print&&(a.print.envMapIntensity=0,i.apply(a.print));let o=V(e,a,e=>!/^clap/.test(e.objectName));o.root.position.set(14.55,Pe,-34.1),o.root.rotation.y=-.42,o.root.scale.setScalar(1.75),o.root.userData.kind=`clap`,n.add(o.root),L(t,o.root),r.push(o.root),p=o.nodes.clapTop||null,p&&(p.userData.homeZ=p.rotation.z);for(let[r,i,o,s,c]of[[16.1,0,-7.9,.5,1.5],[16.4,0,-9.2,1.9,1.15]]){let l=V(e,a,e=>e.objectName!==`reel`);l.root.position.set(r,i,o),l.root.rotation.y=s,l.root.scale.setScalar(c),l.root.userData.kind=`reelprop`,n.add(l.root),L(t,l.root)}U(t,n)}).catch(e=>console.warn(`[onki3d] cine props 2`,e));let _=N.Clips.get(`reel`),v=wi(_),y=-1,b=new a(new D(q.w,q.h,.34),new l({color:1774672,toneMapped:!1}));b.position.set(0,q.y,q.z),b.raycast=()=>{},n.add(b);let x=[];for(let e=0;e<6;e++){let t=e>=o.count,i=new d,s=new a(new m(Mi,Ni),new l({map:t?v:o.strips[e].texture,toneMapped:!1}));i.add(s),i.position.set((e-2.5)*Pi,q.y,q.z+.19),i.userData={kind:t?`reel`:`box`,k:t?-1:e,pic:s,hov:0,base:i.position.clone()},n.add(i),x.push(i),r.push(i)}let S=new l({color:Fi.clone(),toneMapped:!1}),C=Ii(S,.12,.1,.07);C.position.set(-2.5*Pi,q.y,q.z+.24),n.add(C);let w=Ii(new l({color:new O(1.6,1.9,2.1),toneMapped:!1}),.1,.09,.055);w.visible=!1,n.add(w),s.panels=x;let T=-1;return s.highlightChair=e=>{let t=s.chairs;t&&e!==T&&(T>=0&&t.setColorAt(T,g.setRGB(1,1,1)),T=e,e>=0&&t.setColorAt(e,g.setRGB(1.9,1.7,2.1)),t.instanceColor.needsUpdate=!0)},s.press=e=>{e===`camera`?(u=2.4,N.SFX.blip(160,.05,`square`,.09),setTimeout(()=>N.SFX.blip(90,.09,`square`,.1),60),N.toast(ve.cinema.toasts.camera,1500),N.award&&N.award(`pop`)):/lamp/.test(e)?(s.lampsOn=+!s.lampsOn,N.SFX.click()):e===`clap`&&(h=1,N.SFX.blip(900,.03,`square`,.1),N.toast(ve.cinema.toasts.clapperboard,1200))},s.update=(e,t,n,r)=>{for(let e of x){let i=e.userData;i.hov+=(+(r===e)-i.hov)*(1-Math.exp(-t*12)),e.scale.setScalar(1+i.hov*.16),i.pic.material.color.setScalar(i.k===n?1.1:.5+i.hov*.75),e.position.y=i.base.y-i.hov*.22,e.position.z=i.base.z+i.hov*.3,e.renderOrder=i.hov>.05?5:0}w.visible=!!(r&&r.userData&&r.userData.pic),w.visible&&(w.position.copy(r.position),w.position.z+=.06,w.scale.copy(r.scale)),C.position.x+=((n-2.5)*Pi-C.position.x)*(1-Math.exp(-t*9)),S.color.copy(Fi).multiplyScalar(.75+.25*Math.sin(e*5)),N.Clips.touch(_),_.ver!==y&&_.el&&_.el.getContext&&(y=_.ver,v.needsUpdate=!0),u>0&&(u-=t),c&&(c.rotation.z=u>0?Math.sin(e*40)*.01:0),p&&(h=Math.max(0,h-t*2.6),p.rotation.z=p.userData.homeZ+Math.sin(Math.min(1,h)*Math.PI)*.5)},s}function Ri(e){let t={uSunlitLow:{value:z(`#2bd0ee`)},uSunlitHigh:{value:z(`#ffa6d8`)},uSunlitSun:{value:z(`#ffbf96`)},uSunlitDirection:{value:Fe},uSunlitStrength:{value:1},uSunlitUnderwater:{value:0},uSunlitTime:e};return{uniforms:t,apply(e){return _e(e,ye(e)+`-sunlit`,e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,St).replace(`#include <emissivemap_fragment>`,Ct)})}}}var zi=`
${fe}
${Le}
${Ae}
${Re}
${ze}
uniform float uTime, uFogDensity, uScreenPower;
uniform vec3 uDeepColor, uMidColor, uLightColor, uTileDark, uTileLight, uPink, uScreenLight;
uniform vec4 uDolphins[6], uRipples[4], uHandLight;
varying vec3 vWorld, vNormal;

/** The water between the eye and the surface, thickening with distance. */
vec3 throughWater(vec3 c) {
  float dist = length(vWorld - cameraPosition);
  return mix(c, uMidColor * .55 + uDeepColor * .45, 1. - exp(-dist * uFogDensity));
}
`,Bi=`
varying vec3 vWorld, vNormal;
void main() {
  vNormal = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Vi=`
/** The tile grid on whichever plane the surface lies in: the floor, a side wall or an end wall. */
vec2 tilePlane(vec3 n, float up) {
  if (up > .5) return vWorld.xz;
  if (abs(n.x) > .5) return vWorld.zy;
  return vWorld.xy;
}

void main() {
  vec3 n = normalize(vNormal);
  float up = clamp(abs(n.y), 0., 1.);
  vec2 grid = tilePlane(n, up) / .62;
  vec2 edge = abs(fract(grid) - .5);
  float grout = smoothstep(.43, .5, max(edge.x, edge.y));
  float tile = hash(floor(grid));
  vec3 c = mix(uTileDark, uTileLight, .25 + tile * .6);
  c = mix(c, uPink, step(.93, tile) * .75);
  c = mix(c, uLightColor, grout * .42);
  float ca = caustics(vWorld.xz * .85 + vWorld.y * .2, uTime * .5);
  c *= (.44 + .5 * up) + ca * (.3 + 1.25 * up);
  // the dolphins' shadows on the floor
  float shadow = 0.;
  for (int i = 0; i < 6; i++) shadow = max(shadow, dolphinShadow(vWorld.xz, uDolphins[i], vec2(.9, 2.8)));
  c *= 1. - shadow * .4 * up * smoothstep(-9., -3., vWorld.y);
  // the light the hand carries
  vec3 toHand = vWorld - uHandLight.xyz;
  c += (uLightColor * (.16 + ca * 1.6) + uPink * .1) * exp(-dot(toHand, toHand) * .05) * uHandLight.w;
  // the far end takes a little colour from the screen above it
  c += uScreenLight * uScreenPower * .16 * smoothstep(-16., -30., vWorld.z) * up;
  c = throughWater(c);
  c = mix(c, uDeepColor, smoothstep(-2., -12., vWorld.y) * .35);
  ${ge}
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,Hi=`
/** One long swell running along dir: its slope at p. */
vec2 swell(vec2 p, vec2 dir, float frequency, float speed, float height) {
  return dir * cos(dot(p, dir) * frequency + uTime * speed) * height;
}

void main() {
  vec3 V = normalize(vWorld - cameraPosition);
  vec2 p = vWorld.xz;
  vec2 slope = swell(p, vec2(.8, .3), 1.3, 1.1, .12)
    + swell(p, vec2(-.4, .9), 2.1, 1.6, .08)
    + swell(p, vec2(.6, -.7), 3.7, -2.2, .05)
    + swell(p, vec2(-.9, -.2), 6.3, 2.9, .03);
  vec2 rings = vec2(0.);
  for (int i = 0; i < 4; i++) rings += ripple(p, uRipples[i]);
  slope += rings * .3;
  // the hand stirs rings of its own
  vec3 toHand = vWorld - uHandLight.xyz;
  float handDistance = length(toHand);
  float handWave = sin(handDistance * 2.6 - uTime * 5.);
  float handNear = exp(-handDistance * handDistance * .03) * uHandLight.w;
  slope += toHand.xz / max(handDistance, .01) * handWave * handNear * .12;
  vec3 N = normalize(vec3(-slope.x, 1., -slope.y));
  float facing = clamp(dot(V, N), 0., 1.);
  // Snell's window: only a cone of the sky gets through; its rim shines
  // refract() gives a zero vector past the critical angle (about 48.6 degrees: cos = .661)
  vec3 T = refract(V, -N, 1.333);
  float snellWindow = dot(T, T) > .0001 ? smoothstep(.661, .8, facing) : 0.;
  float rim = smoothstep(.64, .668, facing) * smoothstep(.73, .668, facing);
  float ca = caustics(p * .33, uTime * .55);
  float caWide = caustics(p * .11 + 3., uTime * .3);
  vec2 toScreen = p - vec2(0., -34.);
  float screenNear = exp(-dot(toScreen, toScreen) * .006);
  vec3 sky = mix(
      uPink * .8 + vec3(.25, .2, .34),
      uLightColor * 1.3 + vec3(.32),
      smoothstep(.05, .8, clamp(T.y, 0., 1.))
    )
    + vec3(1.) * (ca * .6 + caWide * .2)
    + (uScreenLight * 1.6 + vec3(.35)) * uScreenPower * screenNear;
  // everywhere else the surface mirrors the deep
  vec3 R = reflect(V, N);
  float down = clamp(-R.y, 0., 1.);
  vec3 mirror = mix(
    uMidColor * 1.18 + uLightColor * .1,
    uDeepColor * .85 + uMidColor * .25,
    smoothstep(0., .7, down)
  );
  float towardsLight = clamp(.5 + .5 * dot(normalize(slope + 1e-4), vec2(.28, -.96)), 0., 1.);
  float shine = pow(towardsLight, 3.) * clamp(length(slope) * 3.2, 0., 1.);
  // troughs a shade darker, crests catching the light
  mirror *= .8 + .4 * clamp(.5 + (slope.y - slope.x * .4) * 2.6, 0., 1.);
  mirror += uLightColor * shine * .6 + vec3(1.) * ca * .28
    + uLightColor * .25 * exp(-dot(toScreen, toScreen) * .004) * uScreenPower;
  vec3 c = mix(mirror, sky, snellWindow)
    + mix(uLightColor, uPink, .3) * rim * .85
    + vec3(1.) * min(length(rings), 1.2) * .26;
  c += vec3(1.) * handNear * (.16 + .24 * (.5 + .5 * handWave));
  float dist = length(vWorld - cameraPosition);
  c = mix(c, uMidColor, 1. - exp(-dist * uFogDensity * .5));
  ${ge}
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,Ui=`
attribute float aIndex;
varying vec2 vUv;
varying float vIndex;
void main() {
  vUv = uv;
  vIndex = aIndex;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`,Wi=`
varying vec2 vUv;
varying float vIndex;
uniform float uTime;
uniform vec3 uColor;
void main() {
  float breath = .5 + .5 * sin(uTime * .7 + vIndex * 5.1) * sin(uTime * .43 + vIndex * 2.3);
  float a = smoothstep(0., .3, vUv.x) * smoothstep(1., .7, vUv.x) * pow(vUv.y, 1.6) * (.35 + .65 * breath);
  gl_FragColor = vec4(mix(uColor, vec3(1.), .5) * a * .38, 1.);
}`,Gi=(e,t,n)=>`
uniform float uPixelScale;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uPixelScale * ${e} / max(-mv.z, .4), ${t}, ${n});
}`,Ki=Gi(`.2`,`1.5`,`26.`),qi=`
void main() {
  vec2 p = gl_PointCoord - .5;
  float r = length(p);
  float ring = smoothstep(.5, .44, r) * smoothstep(.32, .4, r);
  float glint = smoothstep(.16, .04, length(p + vec2(.14, .14)));
  float a = ring * .85 + glint * .9;
  if (a < .03) discard;
  gl_FragColor = vec4(vec3(.92, .98, 1.), a);
}`,Ji=`
uniform float uPixelScale, uTime, uDepthRange[2];
attribute float aSeed;
varying float vAlpha;
void main() {
  vec3 p = position;
  float H = uDepthRange[1] - uDepthRange[0];
  p.y = uDepthRange[0] + mod(p.y - uDepthRange[0] - uTime * (.025 + aSeed * .05), H);
  p.x += sin(uTime * .21 + aSeed * 40.) * .35;
  p.z += cos(uTime * .17 + aSeed * 23.) * .35;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  gl_PointSize = clamp(uPixelScale * (.035 + aSeed * .03) / max(d, .3), 1., 6.);
  vAlpha = exp(-d * .07) * (.3 + .7 * smoothstep(uDepthRange[0], uDepthRange[1], p.y))
    * smoothstep(.3, 1.2, d);
}`,Yi=`
varying float vAlpha;
void main() {
  float a = smoothstep(.5, 0., length(gl_PointCoord - .5)) * vAlpha * .6;
  if (a < .01) discard;
  gl_FragColor = vec4(.86, .96, 1., a);
}`,Xi=Gi(`.105`,`1.5`,`14.`),Zi=`
void main() {
  vec2 p = gl_PointCoord - .5;
  float a = smoothstep(.5, .2, length(p));
  if (a < .02) discard;
  gl_FragColor = vec4(vec3(.93, .99, 1.), a * .9);
}`,$=I?60:120,Qi=I?160:420,$i=739014,ea={x:-1.8,y:-4.9,z:6.4},ta={x:0,y:-.62,z:-6.2},na={x:1.2,y:-1.3,z:-12},ra={x:0,y:.15,z:-30},ia=.86,aa=2.7,oa=1.4,sa={x:.38,y:.25,lookX:.5,roll:.02};function ca(){let e=G.farZ+2.5,t=(-1-K)/11,n=1.05,r=[],i=[],a=[],o=(e,t)=>{let n=r.length/3;r.push(...e);for(let e=0;e<4;e++)i.push(...t);return n};for(let r=0;r<11;r++){let i=-1-r*t,s=e+r*n,c=s+n,l=o([-G.halfWidth,i,s,G.halfWidth,i,s,G.halfWidth,i,c,-G.halfWidth,i,c],[0,1,0]);o([-G.halfWidth,i,c,G.halfWidth,i,c,G.halfWidth,i-t,c,-G.halfWidth,i-t,c],[0,0,1]);let u=l;a.push(u,u+2,u+1,u,u+3,u+2,u+4,u+6,u+5,u+4,u+7,u+6)}let s=o([-G.halfWidth,-1,G.farZ,G.halfWidth,-1,G.farZ,G.halfWidth,-1,e,-G.halfWidth,-1,e],[0,1,0]);a.push(s,s+2,s+1,s,s+3,s+2);let c=new y;return c.setAttribute(`position`,new u(r,3)),c.setAttribute(`normal`,new u(i,3)),c.setIndex(a),c}function la(e){return e>1.1?50:e>.7?62:74}function ua(e,n,{time:r,power:i,waterBase:o}){let{scene:s,renderer:c}=e,l=new d;l.userData.deep=!0,l.visible=!1,n.add(l);let f=Object.assign({uTime:r,uDeepColor:{value:z(`#06278f`)},uMidColor:{value:z(`#0f6ae6`)},uLightColor:{value:z(`#c8f2ff`)},uTileDark:{value:z(`#1a56d8`)},uTileLight:{value:z(`#49c4f4`)},uPink:{value:z(`#ff7ad0`)},uFogDensity:{value:.046},uDolphins:o.uDolphins,uRipples:o.uRipples,uHandLight:{value:new _(0,-99,0,0)},uScreenLight:o.uScreenLight,uScreenPower:i},he()),p=e=>new A({uniforms:f,vertexShader:Bi,side:2,fragmentShader:zi+e}),g=p(Vi),v=G.halfWidth*2,b=G.nearZ-G.farZ,x=(G.nearZ+G.farZ)/2,S=G.y-K,C=new a(new m(v,b),g);C.rotation.x=-Math.PI/2,C.position.set(0,K,x),l.add(C);for(let[e,t,n,r]of[[-G.halfWidth,x,Math.PI/2,b],[G.halfWidth,x,-Math.PI/2,b],[0,G.nearZ,Math.PI,v],[0,G.farZ,0,v]]){let i=new a(new m(r,S),g);i.position.set(e,K+S/2,t),i.rotation.y=n,l.add(i)}l.add(new a(ca(),g));let w=new a(new m(v+60,b+60),p(Hi));w.rotation.x=Math.PI/2,w.position.set(0,G.y-.01,x),l.add(w);let T=new A({uniforms:{uTime:r,uColor:f.uLightColor},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:Ui,fragmentShader:Wi});for(let e=0;e<11;e++){let t=new m(1.5+e%3*1.2,9.5);t.translate(0,-4.75,0),t.setAttribute(`aIndex`,new u([e,e,e,e],1));let n=new a(t,T);n.position.set(-9+e*5.3%18,G.y,3-e*2.9),n.rotation.z=.18+e%3*.05,n.rotation.y=e%2?.3:-.2,n.raycast=()=>{},l.add(n)}let E={position:new Float32Array($*3),speed:new Float32Array($),driftX:new Float32Array($),driftZ:new Float32Array($),next:0};for(let e=0;e<$;e++)E.position[e*3]=(Math.random()-.5)*G.halfWidth*1.9,E.position[e*3+1]=K+Math.random()*(G.y-K),E.position[e*3+2]=G.farZ+Math.random()*(G.nearZ-G.farZ),E.speed[e]=.5+Math.random();let D=new y;D.setAttribute(`position`,new ie(E.position,3));let O=new h(D,new A({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uPixelScale:{value:500}},vertexShader:Ki,fragmentShader:qi}));O.frustumCulled=!1,O.raycast=()=>{},l.add(O);let k=new Float32Array(Qi*3),ee=new Float32Array(Qi);for(let e=0;e<Qi;e++)k[e*3]=(Math.random()-.5)*G.halfWidth*2,k[e*3+1]=K+Math.random()*(G.y-K),k[e*3+2]=G.farZ+Math.random()*(G.nearZ-G.farZ+4),ee[e]=Math.random();let te=new y;te.setAttribute(`position`,new ie(k,3)),te.setAttribute(`aSeed`,new ie(ee,1));let re=new h(te,new A({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uPixelScale:O.material.uniforms.uPixelScale,uTime:r,uDepthRange:{value:[K,G.y]}},vertexShader:Ji,fragmentShader:Yi}));re.frustumCulled=!1,re.raycast=()=>{},l.add(re);let j=new ne(50,1.78,.1,240),ae=new M,oe=s.fog,se=s.background,ce=new t($i,.05),P=z($i),F={deep:l,uniforms:f,camera:j};F.puff=(e,t,n,r,i,a,o)=>{let s=E.position;for(let c=0;c<r;c++){let r=E.next=(E.next+1)%$;s[r*3]=e+(Math.random()-.5)*i,s[r*3+1]=R(t+(Math.random()-.5)*i,K+.2,G.y-.2),s[r*3+2]=n+(Math.random()-.5)*i,E.driftX[r]=(a||0)*(.4+Math.random()*.6),E.driftZ[r]=(o||0)*(.4+Math.random()*.6)}};function I(){for(let e of n.children)e.userData.airVisible=e.visible,e.userData.deep?e.visible=!0:e.userData.both||(e.visible=!1);s.fog=ce,s.background=P}function le(){s.fog=oe,s.background=se;for(let e of n.children)e.visible=e.userData.airVisible}return F.draw=e=>{I();let t=e.uSunlitStrength.value;e.uSunlitUnderwater.value=1,e.uSunlitStrength.value=1,c.render(s,j),e.uSunlitUnderwater.value=0,e.uSunlitStrength.value=t,le()},F.place=(e,t,n)=>{let r=N.state.reelExit==null?1:N.state.reelExit,i=1-r*r*(3-2*r),a=R((N.state.aboutProgress||0)/ia,0,1),o=a*(1.25-.25*a);j.position.set(ue(ea.x,ta.x,o)+t*sa.x,ue(ea.y,ta.y,o)+i*aa+n*sa.y+Math.sin(e*.6)*.05,ue(ea.z,ta.z,o)),ae.set(ue(na.x,ra.x,o)+t*sa.lookX,ue(na.y,ra.y,o)+i*oa,ue(na.z,ra.z,o)),j.lookAt(ae),j.rotateZ(Math.sin(e*.37)*.012-t*sa.roll)},F.update=(e,t)=>{let n=E.position,r=Math.exp(-t*1.6);for(let i=0;i<$;i++){let a=i*3;n[a+1]+=t*(.5+E.speed[i]*.6),n[a]+=Math.sin(e*1.3+i)*t*.12+E.driftX[i]*t,n[a+2]+=E.driftZ[i]*t,E.driftX[i]*=r,E.driftZ[i]*=r,n[a+1]>G.y-.1&&(n[a+1]=K+.2,n[a]=(Math.random()-.5)*G.halfWidth*1.9,n[a+2]=G.farZ+Math.random()*(G.nearZ-G.farZ))}D.attributes.position.needsUpdate=!0},F.resize=(e,t,n)=>{j.aspect=e/Math.max(1,t),j.fov=la(j.aspect),j.updateProjectionMatrix(),O.material.uniforms.uPixelScale.value=t*n/(2*Math.tan(j.fov*Math.PI/360))},F}var da=I?2:4,fa=`
uniform mat4 textureMatrix;
varying vec4 vMirrorCoord;
varying vec3 vWorld;
void main() {
  vMirrorCoord = textureMatrix * vec4(position, 1.);
  vec4 w = modelMatrix * vec4(position, 1.);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,pa=`
#define GLARE_TAPS ${da}
${fe}
uniform sampler2D tDiffuse;
uniform float uTime, uScreenPower, uFarEdge, uHazeAmount;
uniform vec3 uPoolColor, uScreenLight, uHand, uHaze;
uniform vec4 uRipples[4], uDolphins[6], uScreenCenter;
uniform vec2 uScreenSize;
varying vec4 vMirrorCoord;
varying vec3 vWorld;
${Ie}
${Le}
${Re}
${ze}

float luma(vec3 c) {
  return dot(c, vec3(.3, .59, .11));
}

float saturation(vec3 c) {
  float top = max(c.r, max(c.g, c.b));
  return (top - min(c.r, min(c.g, c.b))) / max(top, 1e-3);
}

/**
 * What of a mirrored colour streaks as glare: only what is bright AND coloured (the lines of light, the film,
 * not the white stone).
 */
vec3 glare(vec3 mirrored) {
  float s = saturation(mirrored);
  return mirrored * max(luma(mirrored) - .7, 0.) * s * s;
}

/**
 * The screen's glitter path: where the water sends the eye to the screen (and on towards you past its top
 * edge) it glitters. How much, at this pixel (n: the slope of the water, V: towards the eye).
 */
float glitterPath(vec3 V, vec2 n) {
  vec3 bounce = reflect(-V, normalize(vec3(n.x * .12, 1., n.y * .12)));
  float reach = (uScreenCenter.z - vWorld.z) / min(bounce.z, -1e-3);
  vec3 hit = vWorld + bounce * reach;
  float across = 1. - smoothstep(.34, .6, abs(hit.x - uScreenCenter.x) / uScreenSize.x);
  float top = uScreenCenter.y + uScreenSize.y * .5;
  float bottom = uScreenCenter.y - uScreenSize.y * .5;
  float along = 0.;
  if (hit.y > top) along = exp(-(hit.y - top) * .09);
  else if (hit.y > bottom) along = .3;
  return across * along * step(0., reach);
}

void main() {
  vec2 w = vWorld.xz;
  // the water's slope: a slow swell, a fine chop and the rings
  vec2 swell = vec2(
    valueNoise(w * .32 + vec2(uTime * .11, uTime * .07))
      + valueNoise(w * .71 - vec2(uTime * .09, uTime * .13)) * .5,
    valueNoise(w * .32 + 7. - vec2(uTime * .08, uTime * .1))
      + valueNoise(w * .71 + 3. + vec2(uTime * .12, uTime * .06)) * .5
  ) - .75;
  vec2 chop = vec2(
    valueNoise(w * 2.1 + vec2(uTime * .4, -uTime * .3)),
    valueNoise(w * 2.1 + 5. - vec2(uTime * .35, uTime * .42))
  ) - .5;
  vec2 rings = vec2(0.);
  for (int i = 0; i < 4; i++) rings += ripple(w, uRipples[i]);
  vec2 n = swell * .55 + chop * .3 + rings;
  vec3 V = normalize(cameraPosition - vWorld);
  // the flatter the view across the water, the more it mirrors (a Schlick-like curve)
  float fresnel = pow(1. - max(V.y, 0.), 2.4);
  // the tiles below, seen through the water (shifted by its slope and the angle of view)
  vec2 floorPoint = w + n * .4 - V.xz / max(V.y, .16) * .8;
  vec2 edge = abs(fract(floorPoint / .5) - .5);
  float grout = smoothstep(.44, .5, max(edge.x, edge.y));
  float ca = caustics(floorPoint * .75, uTime * .5);
  // caustics on the tiles: aqua nets, their brightest knots a little pink
  vec3 pool = uPoolColor * (.6 + .22 * hash(floor(floorPoint / .5))) * (1. - grout * .28)
    + vec3(.7, 1., 1.) * ca * .78
    + vec3(1., .5, .88) * ca * ca * .32;
  float shadow = 0.;
  for (int i = 0; i < 6; i++) shadow = max(shadow, dolphinShadow(floorPoint, uDolphins[i], vec2(.8, 2.6)));
  pool *= 1. - .5 * shadow;
  vec2 toHand = w - uHand.xy;
  float handGlow = exp(-dot(toHand, toHand) * .16) * uHand.z;
  pool += (vec3(.55, 1., .95) * (.3 + ca * 1.1) + vec3(1., .5, .85) * .12) * handGlow;
  // the mirror, shaken by the slope
  vec4 mirrorPoint = vMirrorCoord;
  mirrorPoint.xy += (swell * .3 + chop * .07 + rings * 1.6) * .012 * mirrorPoint.w;
  vec3 mirrored = texture2DProj(tDiffuse, mirrorPoint).rgb;
  // GLARE: what shines in the mirror (the screen, the pink lines of light, the lamps) runs down the water in long
  // soft streaks, pink to blue
  vec3 streaks = vec3(0.);
  for (int i = 1; i <= GLARE_TAPS; i++) {
    float reach = float(i) * .028 * mirrorPoint.w;
    float weight = 1. - float(i) / float(GLARE_TAPS + 1);
    vec4 q = mirrorPoint;
    q.y += reach;
    q.x += chop.x * .012 * mirrorPoint.w * float(i);
    streaks += glare(texture2DProj(tDiffuse, q).rgb) * weight;
    q = mirrorPoint;
    q.y -= reach;
    q.x -= chop.y * .012 * mirrorPoint.w * float(i);
    streaks += glare(texture2DProj(tDiffuse, q).rgb) * weight;
  }
  float reflectance = clamp(.13 + .82 * fresnel, 0., .95) * (1. - .45 * handGlow);
  vec3 c = mix(pool, mirrored, reflectance);
  vec3 glareColor = mix(vec3(1., .6, .92), vec3(.7, .86, 1.), .5 + .5 * sin(w.x * .35 + uTime * .2));
  c += streaks * glareColor * (.4 + .6 * fresnel) * 2.6;
  // the glitter path glints in the colour of the film
  float glints = .3 + .7 * smoothstep(.42, .95, valueNoise(w * vec2(1.1, 5.5) + vec2(0., uTime * 1.3)));
  c += (uScreenLight * .6 + vec3(.4, .22, .36)) * glitterPath(V, n) * glints * uScreenPower
    * (.35 + .65 * fresnel) * .5;
  // a thin film of colour on the swells (the holographic sheen of the pictures): pink, aqua, lilac
  float film = fresnel * 1.4 + dot(n, vec2(.9, .7)) * .8 + uTime * .03;
  vec3 iridescence = .5 + .5 * cos(6.2832 * (film + vec3(0., .33, .67)));
  c += iridescence * vec3(1., .8, 1.) * .07 * fresnel;
  // sparkles
  float sparkle = valueNoise(w * 4. + vec2(uTime * .7, -uTime * .5))
    * valueNoise(w * 6. - vec2(uTime * .4, uTime * .6) + 4.);
  c += vec3(1., .9, .97) * smoothstep(.86, .92, sparkle) * .2;
  // foam where the water meets the far wall
  float fromEdge = w.y - uFarEdge;
  float foamWidth = .9 + .5 * valueNoise(vec2(w.x * 1.3, uTime * .5));
  float foamGrain = .55 + .45 * valueNoise(vec2(w.x * 5., w.y * 5. - uTime * .8));
  float foam = smoothstep(foamWidth, 0., fromEdge) * foamGrain;
  c = mix(c, vec3(1.), foam * .75);
  // the dusk haze over the water
  c = mix(c, uHaze, clamp((1. - exp(-length(vWorld - cameraPosition) * .011)) * uHazeAmount, 0., .35));
  if (uArt > .5) c = onkiArt(c, c, normalize(vec3(n.x, 1.6, n.y)), V);
  gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,ma=4,ha=6,ga=6,_a=110,va=24,ya=.5,ba={min:.6,range:1.8},xa={min:2.4,range:3.6},Sa=2.2,Ca=9.8,wa=()=>Math.min(devicePixelRatio||1,1.5)*(I?.36:.5);function Ta(e,{time:t,power:n,lum:r,haze:i,hallUniforms:a}){let o={uArt:{value:0},uArtT:{value:0},uArtPx:{value:1},uArtA:{value:z(0)},uArtB:{value:z(0)},uTime:t,uPoolColor:{value:z(`#12d2f0`)},uScreenLight:{value:r},uScreenPower:n,uRipples:{value:Array.from({length:ma},()=>new _(0,0,-9,0))},uDolphins:{value:Array.from({length:ha},()=>new _(0,999,0,1))},uFarEdge:{value:G.farZ},uHand:{value:new M(0,0,0)},uHaze:i.c,uHazeAmount:i.k,uScreenCenter:a.uScreenCenter,uScreenSize:a.uScreenSize},s=null,c=o;try{s=new k(new m(G.halfWidth*2,G.nearZ-G.farZ),{textureWidth:Math.min(1280,Math.round(innerWidth*wa())),textureHeight:Math.min(720,Math.round(innerHeight*wa())),clipBias:.003,shader:{uniforms:Object.assign({color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},o),vertexShader:fa,fragmentShader:pa}}),s.rotation.x=-Math.PI/2,s.position.set(0,G.y,(G.nearZ+G.farZ)/2),s.userData.kind=`water`,e.add(s),c=s.material.uniforms}catch{s=null}let l=0,u=null;return{mesh:s,uniforms:c,base:o,splash(e,t,n){c.uRipples.value[l++%ma].set(e,t,0,n),u&&n>=1&&!N.prefersReducedMotion&&u.throw(e,t,n)},useSpray(e){u=e},update(e,t){for(let e of c.uRipples.value)e.z<0||(e.z+=t,e.z>ga&&(e.z=-9));c.uTime.value=e,c.uScreenPower.value=n.value,c.uScreenLight.value.copy(r),c.uArt.value=me.n.value,c.uArtT.value=me.t.value,c.uArtPx.value=me.px.value,c.uArtA.value.copy(me.a.value),c.uArtB.value.copy(me.b.value)},resize(e,t){if(!(!s||e<=8))try{s.getRenderTarget().setSize(Math.min(1280,Math.round(e*wa())),Math.min(720,Math.round(t*wa())))}catch{}}}}function Ea(e){let t=new Float32Array(330).fill(-9),n=new Float32Array(330),r=new y;r.setAttribute(`position`,new ie(t,3));let i=new h(r,new A({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uPixelScale:{value:1}},vertexShader:Xi,fragmentShader:Zi}));i.frustumCulled=!1,i.raycast=()=>{},i.userData.both=!0,e.add(i);let a=0,o=0;return{uniforms:i.material.uniforms,throw(e,r,i){for(let o=0;o<va;o++){let o=a++%_a*3,s=Math.random()*6.283,c=Math.random();t[o]=e+Math.cos(s)*c*ya,t[o+1]=.02,t[o+2]=r+Math.sin(s)*c*ya,n[o]=Math.cos(s)*(ba.min+c*ba.range),n[o+1]=(xa.min+Math.random()*xa.range)*Math.min(1.5,i),n[o+2]=Math.sin(s)*(ba.min+c*ba.range)}o=Sa},update(e){if(!(o<=0)){o-=e;for(let r=0;r<330;r+=3)t[r+1]<-1||(n[r+1]-=Ca*e,t[r]+=n[r]*e,t[r+1]+=n[r+1]*e,t[r+2]+=n[r+2]*e,t[r+1]<-.05&&(t[r+1]=-9));r.attributes.position.needsUpdate=!0}}}}var Da=z(`#7a66e0`),Oa=0xe0a6ea,ka=z(`#c3d5ff`),Aa=`#8fb0ff`,ja=1.6;function Ma(e){if(!e.crt)return;let t=e.crt.uniforms;t.uColorSplit.value=.1,t.uScanlines.value=0,t.uCurve.value=0,t.uNoise.value=0,t.uVignette.value=.16,t.uGlitch.value=0,t.uTiltBlur.value=0,e.bloom.strength=.32,e.bloom.threshold=.86,e.bloom.radius=.62}function Na(e){let n=le(e,{post:!I,fov:46});return n.camera.near=.15,n.camera.far=1700,n.camera.updateProjectionMatrix(),n.scene.background=Da.clone(),n.scene.fog=new t(Oa,.0038),Ma(n),n}async function Pa(){let e=ce(`#s-film`),t=ce(`#cineCanvas`);if(!e||!t||!N.Film)return;let n=Na(t),{scene:r,camera:i}=n,a=r.fog.color.clone(),o=new d;r.add(o);let s=z(Aa),c=Ti(o,s),l=c.uniforms.uTime,u=c.uniforms.uScreenPower,f=Zn(n,o,c.uniforms,s),p=Ri(l);await se();let m=gt(n,o,l,p);await se();let h=Ta(o,{time:l,power:u,lum:s,haze:f.haze,hallUniforms:f.uniforms});h.mesh&&n.mirrorTargets.push(h.mesh.getRenderTarget());let g=ua(n,o,{time:l,power:u,waterBase:h.base}),_=Ea(o);h.useSpray(_),await se();let v=[c.mesh],y=dr(o,{time:l,sky:m.uniforms,aqua:h.base.uPoolColor,picks:v}),b=Li({app:n,room:o,picks:v,sunlight:p,screen:c}),x=xt(n,m),S=Ai(s,c.clips),C={point:new M(0,-99,0),on:!1,fast:!1},w=Ln({app:n,room:o,picks:v,sunlight:p,water:h,under:g},C),T=fi({canvas:t,camera:i,screen:c,water:h,under:g,dolphins:w,set:b,picks:v,target:C}),E=gi({app:n,section:e,canvas:t,under:g,dolphins:w,pointer:T,sunlight:p});n.onSize=(e,t)=>{x.toFirstCamera(),_.uniforms.uPixelScale.value=t*(n.dpr||1)/(2*Math.tan(i.fov*Math.PI/360)),g.resize(e,t,n.dpr||1),h.resize(e,t)};let D=0,O=0;N.on(`film`,e=>{c.change(e)&&(O=1,E.opened&&!N.prefersReducedMotion&&Fa(w));try{N.SFX.chan()}catch{}});function k(e){let t=P((e-.04)/.62);m.setDay(t)&&(r.fog.color.copy(a).lerp(ka,t),f.setDay(t))}function ee(e,t){let n=c.state;c.keep(n.current),n.pending>=0&&c.keep(n.pending);for(let e of b.panels)e.userData.k>=0&&c.keep(e.userData.k);c.update(t);let r=n.pending>=0&&c.uniforms.uChange.value>.5?n.pending:n.current;S.update(e,t,c.clips[r],n.sharp)}n.tick=(e,t)=>{if(N.state.cinemaHidden)return!1;l.value=e,E.updateSurfacing(),E.opened&&(D=Math.min(1,D+t/(N.prefersReducedMotion?.2:ja)));let r=D*D*(3-2*D),a=R((D-.1)/.6,0,1);u.value=a*a,ee(e,t);let o=(n.h||innerHeight)*(n.dpr||1)/(2*Math.tan(i.fov*Math.PI/360)),s=b.lampsOn?1:.55;return n.bloom&&(n.bloom.strength=N.state.toon?.2:.32),O=Math.max(0,O-t*1.5),f.update(a,r,1+O*O*1.2,s),p.uniforms.uSunlitStrength.value=.85*s+.1,x.follow(t,T.aimX,T.aimY),k(N.state.filmExit||0),x.update(e,t,E.surfacing),m.update(e,t,i),b.update(e,t,c.shown(),T.hot),y.update(e,t,r,O,o),w.update(e,t,E.dolphinView()),_.update(t),h.update(e,t),T.update(e,t),T.updateHot(),E.draw(e,t,x.pointer)},t.dataset.cur=`grab`,N.state.cine=!0,document.documentElement.classList.add(`gl-cine`),x.settle(),n.onSize(n.w,n.h),U(n)}function Fa(e){let t=e.pod.filter(e=>e.state===`swim`).sort((e,t)=>e.z-t.z);for(let n of t.slice(0,2))e.askLeap(n)}export{Pa as mount};