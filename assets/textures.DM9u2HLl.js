import{y as e}from"./BaseLayout.astro_astro_type_script_index_0_lang.D7yIquxd.js";import{D as t,H as n,L as r,a as i,f as a,gt as o,i as s,it as c,m as l,o as u,ot as d,q as f,r as p,rt as m,s as h,u as g,vt as ee,wt as _}from"./three.BWxXHYtJ.js";var v={uniforms:{tDiffuse:{value:null},uTime:{value:0},uColorSplit:{value:2.2},uScanlines:{value:.16},uCurve:{value:.08},uNoise:{value:.05},uVignette:{value:.3},uGlitch:{value:0},uTiltBlur:{value:0},uAspect:{value:1.78},uGrade:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uColorSplit, uScanlines, uCurve, uNoise, uVignette, uGlitch, uTiltBlur,
      uAspect, uGrade;
    varying vec2 vUv;

    float rnd(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 uv = vUv * 2. - 1.;
      uv *= 1. + uCurve * (uv.yx * uv.yx);
      uv = uv * .5 + .5;
      // outside the curved glass: black
      if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) {
        gl_FragColor = vec4(0., 0., 0., 1.);
        return;
      }

      // glitch: horizontal tearing
      float tear = step(.93, rnd(vec2(floor(uv.y * 34.), floor(uTime * 20.)))) * uGlitch;
      uv.x += tear * .05 * sin(uTime * 80. + uv.y * 40.);

      // chromatic offset
      float off = (uColorSplit + uGlitch * 16.) / 1200. * (1. + .4 * sin(uTime * 2.7));
      vec3 c;
      c.r = texture2D(tDiffuse, uv + vec2(off, 0.)).r;
      c.g = texture2D(tDiffuse, uv).g;
      c.b = texture2D(tDiffuse, uv - vec2(off, 0.)).b;

      // tilt-shift: sharp across the middle, soft towards the top and the front
      float bl = uTiltBlur * smoothstep(.2, .56, abs(uv.y - .44));
      if (bl > .0004) {
        vec3 s = c * .22;
        for (int i = 0; i < 6; i++) {
          float a = float(i) * 1.0472 + .4;
          s += texture2D(tDiffuse, uv + vec2(cos(a) / uAspect, sin(a)) * bl).rgb * .13;
        }
        c = s;
      }

      // grade: soft S-curve inside 0..1 (brighter-than-white stays), more colour, cool shadows
      vec3 cc = clamp(c, 0., 1.);
      vec3 gc = cc * cc * (3. - 2. * cc) + (c - cc);
      c = mix(c, gc, .32 * uGrade);
      float lu = dot(c, vec3(.299, .587, .114));
      c = mix(vec3(lu), c, 1. + .12 * uGrade);
      c += vec3(-.012, .0, .02) * (1. - lu) * uGrade;

      c *= 1. - uScanlines * (sin(gl_FragCoord.y * 2.0944) * .5 + .5);
      c *= .93 + .07 * smoothstep(.0, .35, abs(fract(uv.y - uTime * .06) - .5));
      c += (rnd(uv * vec2(1920., 1080.) + uTime * 60.) - .5) * uNoise;
      c *= 1. - uVignette * smoothstep(.3, .85, distance(uv, vec2(.5)));
      gl_FragColor = vec4(c, 1.);
    }`},y=e.PERF,b=!e.hasFinePointer||(navigator.hardwareConcurrency||8)<=4||innerWidth<800,x=Math.min(window.devicePixelRatio||1,b?y.maxDPRLow:y.maxDPR),S=[],C=null;function te(e){C=e}function ne(n,{post:r=!1,alpha:i=!1,fov:a=50}={}){let o=y.aa===!1?!1:!r||!b&&(window.devicePixelRatio||1)<1.75,s=new _({canvas:n,antialias:o,alpha:i,powerPreference:`high-performance`});s.setPixelRatio(x);let l=new c,u=new f(a,1,.1,400),d=new t(0xffffff,9079450,0);l.add(d);let p={canvas:n,renderer:s,scene:l,camera:u,hemi:d,w:0,h:0,dpr:x,dprMax:x,vis:e.watch(n,`60px`),tick:null,onSize:null,onToon:null,composer:null,toonRoots:[],mirrorTargets:[],resized:!1};r&&re(p),p.size=()=>ie(p),p.size(),p.setDPR=e=>{p.dprMax=e,p.w=0,p.size()};let m=()=>{p.resized=!0};return`ResizeObserver`in window?new ResizeObserver(m).observe(n):addEventListener(`resize`,m),S.push(p),p}function re(e){e.post=!0,e.bloom={strength:.35,radius:.6,threshold:.82,enabled:!0},e.crt={uniforms:o.clone(v.uniforms)},e.fxMake=()=>{let t=new u(e.renderer),n=e.bloom,r=e.crt.uniforms;t.setPixelRatio(e.dpr),t.addPass(new s(e.scene,e.camera));let a=new p(new ee(256,256),n.strength,n.radius,n.threshold);a.enabled=n.enabled,t.addPass(a);let o=new h(v);for(let e in r)o.uniforms[e]&&(o.uniforms[e].value=r[e].value);t.addPass(o),t.addPass(new i),e.composer=t,e.bloom=a,e.crt=o,t.setSize(Math.max(2,e.w),Math.max(2,e.h))}}function ie(e){let t=e.canvas.getBoundingClientRect(),n=Math.max(2,t.width|0),r=Math.max(2,t.height|0);if(n===e.w&&r===e.h)return;let i=b?y.maxPixLow:y.maxPix,a=Math.max(.5,Math.min(e.dprMax,Math.sqrt(i/(n*r))));a!==e.dpr&&(e.dpr=a,e.renderer.setPixelRatio(a),e.composer&&e.composer.setPixelRatio(a)),e.w=n,e.h=r,e.renderer.setSize(n,r,!1),e.composer&&e.composer.setSize(n,r),e.camera.aspect=n/r,e.camera.updateProjectionMatrix(),e.onSize&&e.onSize(n,r)}function ae(t,n,r){t.resized&&(t.resized=!1,t.size());let i=t.renderer.info.render.frame;return t.tick(n,r)===!1?(C&&t.renderer.info.render.frame!==i&&C.after(t,n,!0),!1):(t.post&&e.state.fx?(t.composer||t.fxMake(),t.crt.uniforms.uTime.value=n,t.composer.render()):(t.renderer.render(t.scene,t.camera),C&&C.after(t,n,!1)),!0)}var w=1500,oe=26,se=21,T=.55,E={quality:1,lastFrame:0,frames:0,elapsed:0,slowFrames:0,hold:0,calm:0,backoff:4,tried:!1,pending:0};function D(e,t){let n=e-E.lastFrame;if(E.lastFrame=e,!t||n>400||document.hidden||y.adapt===!1||(E.elapsed+=n,E.frames++,n>oe&&E.slowFrames++,E.elapsed<=w))return;let r=E.elapsed/E.frames,i=E.slowFrames/E.frames;if(E.elapsed=0,E.frames=0,E.slowFrames=0,E.hold>0){E.hold--;return}let a=E.quality;r>se||i>.3?(a=Math.max(T,E.quality*.85),E.tried&&(E.backoff=Math.min(40,E.backoff*2)),E.tried=!1,E.calm=0):E.quality<1&&i<.06?++E.calm>=E.backoff&&(a=Math.min(1,E.quality*1.12),E.calm=0,E.tried=!0):(E.calm=0,i<.06&&(E.tried=!1)),a!==E.quality&&(E.quality=a,E.hold=1,E.pending=a)}function O(){e.addLoop((t,n,r)=>{if(E.pending){for(let e of S)e.setDPR(x*E.pending);E.pending=0}let i=!1;for(let r of S)r.vis.on&&r.tick&&!e.state.idle&&ae(r,t,n)&&(i=!0);D(r,i)})}var k=e=>new l(e),A=(e,t,n)=>Math.max(t,Math.min(n,e)),ce=(e,t,n)=>e+(t-e)*n;function le(e,t,n){let r=A((n-e)/(t-e),0,1);return r*r*(3-2*r)}function j(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}function M(e){let t=A(e,0,1);return t*t*t*(t*(t*6-15)+10)}var N=e=>Math.atan2(Math.sin(e),Math.cos(e));function P(e,t,n){let r=e.getBoundingClientRect();return n.set((t.clientX-r.left)/r.width*2-1,-((t.clientY-r.top)/r.height)*2+1),n}function F(e){try{return getComputedStyle(document.documentElement).getPropertyValue(e).trim()}catch{return``}}var I=`
uniform float uArt, uArtT, uArtPx;
uniform vec3 uArtA, uArtB;

/** The key light of every drawn style: fixed, in view space (from the upper right, towards the eye). */
const vec3 ART_KEY = vec3(.4, .74, .54);

float artHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

/** Distance from p to the centre of the nearest dot of a halftone screen turned by angle, cells cell pixels wide. */
float artDots(vec2 p, float angle, float cell) {
  float c = cos(angle);
  float s = sin(angle);
  return length(fract(mat2(c, -s, s, c) * p / cell) - .5);
}

/** 0 on a hatch line, 1 halfway between two: lines turned by angle, spacing pixels apart. */
float artLines(vec2 p, float angle, float spacing) {
  return abs(fract(dot(p, vec2(cos(angle), sin(angle))) / spacing) - .5) * 2.;
}

/** COMIC: flat colour, the shade printed in dots. */
vec3 artComic(vec3 albedo, float lit, vec2 pixel) {
  float dark = 1. - lit;
  float spot = artDots(pixel, .7854, 5.2);
  float ink = 1. - smoothstep(-.07, .07, spot - smoothstep(.22, 1., dark) * .74);
  vec3 light = albedo * 1.16 + .025;
  vec3 shade = albedo * vec3(.36, .3, .52);
  vec3 c = mix(light, shade, ink);
  c = mix(c, shade * .72, smoothstep(.9, .94, dark));
  return c + step(.972, lit) * .3;
}

/** SKETCH: toned paper, the form hatched in pencil, the outline drawn where the surface turns away. */
vec3 artSketch(vec3 albedo, float luminance, float lit, float rim, vec2 pixel) {
  float dark = 1. - lit;
  vec3 paper = mix(vec3(.9, .86, .76), albedo, .2);
  vec3 pencil = mix(vec3(.04, .04, .09), albedo * .26, .55);
  float tone = dark * dark * 1.25 + (1. - smoothstep(0., .5, luminance)) * .5;
  float wobble = sin(pixel.x * .07 + pixel.y * .05) * 1.5;
  // three layers of hatching, each starting at a darker tone
  float hatch = (1. - smoothstep(0., .36, artLines(pixel + wobble, .6, 5.))) * smoothstep(.2, .34, tone);
  hatch = max(hatch, (1. - smoothstep(0., .36, artLines(pixel - wobble, -.75, 5.))) * smoothstep(.46, .6, tone));
  hatch = max(hatch, (1. - smoothstep(0., .42, artLines(pixel, 1.5708, 4.))) * smoothstep(.72, .84, tone));
  hatch = max(hatch, smoothstep(.6, .78, rim) * .85);
  float grain = artHash(floor(pixel * .7));
  return mix(paper * (.95 + .07 * grain), pencil, hatch * (.74 + .26 * grain));
}

/** PAPER: every facet a folded sheet (vp: the view vector, whose derivatives give the facet). */
vec3 artPaper(vec3 albedo, vec3 vp, vec2 pixel) {
  vec3 facet = normalize(cross(dFdx(vp), dFdy(vp)));
  float fold = smoothstep(-.5, .92, dot(facet, ART_KEY));
  fold = floor(fold * 5. + .5) / 5.;
  vec3 c = mix(albedo * vec3(.5, .45, .64), albedo * 1.2 + vec3(.05, .04, 0.), fold);
  return c * (.95 + .1 * artHash(floor(pixel * .8) + fold * 9.));
}

/** RISO: two inks on cream stock, overprinted; warm colours take more of the first ink. */
vec3 artRiso(vec3 albedo, float luminance, float lit, vec2 pixel) {
  float warm = clamp((albedo.r - albedo.b) * 1.6 + .5, 0., 1.);
  float tone = 1. - lit * (.5 + .5 * luminance);
  float dot1 = artDots(pixel, .2618, 4.4);
  float dot2 = artDots(pixel + 1.7, 1.309, 4.4);
  float ink1 = 1. - smoothstep(-.07, .07, dot1 - mix(.2, .7, warm) * tone + .03);
  float ink2 = 1. - smoothstep(-.07, .07, dot2 - mix(.78, .34, warm) * smoothstep(.34, .92, tone) + .03);
  vec3 c = vec3(.93, .9, .8) * mix(vec3(1.), uArtA, ink1 * .92) * mix(vec3(1.), uArtB, ink2 * .9);
  return c * (.93 + .1 * artHash(floor(pixel)));
}

/** NEON: a dark body, its edges and contour lines lit in its own colour. */
vec3 artNeon(vec3 albedo, float lit, float rim) {
  vec3 glow = normalize(albedo + .06) * 1.75;
  float lines = 1. - smoothstep(0., .16, abs(fract(lit * 6. - uArtT * .1) - .5) * 2.);
  return albedo * .05 + vec3(.012, .008, .03) + glow * (pow(rim, 2.3) * 1.7 + lines * .45 * (.35 + .65 * rim));
}

/**
 * The selected style for a surface of colour albedo with normal n, seen along vp (both in view space). The first
 * argument (the colour as lit) is not used: every style draws from the albedo.
 */
vec3 onkiArt(vec3 shaded, vec3 albedo, vec3 n, vec3 vp) {
  vec3 N = normalize(n);
  vec3 V = normalize(vp);
  float luminance = dot(albedo, vec3(.2126, .7152, .0722));
  float lit = smoothstep(-.4, .9, dot(N, ART_KEY));
  float rim = 1. - clamp(dot(N, V), 0., 1.);
  vec2 pixel = gl_FragCoord.xy / uArtPx;
  if (uArt < 1.5) return artComic(albedo, lit, pixel);
  if (uArt < 2.5) return artSketch(albedo, luminance, lit, rim, pixel);
  if (uArt < 3.5) return artPaper(albedo, vp, pixel);
  if (uArt < 4.5) return artRiso(albedo, luminance, lit, pixel);
  return artNeon(albedo, lit, rim);
}
`,L=`if (uArt > .5) c = onkiArt(c, c, ART_KEY, ART_KEY);`,R=e=>e.customProgramCacheKey();function z(e,t,n){let r=e.onBeforeCompile;return e.onBeforeCompile=(e,t)=>{r(e,t),n(e,t)},e.customProgramCacheKey=()=>t,e}var B=[`BAKED`,`TOON`,`COMIC`,`SKETCH`,`PAPER`,`RISO`,`NEON`],V={n:{value:0},t:{value:0},px:{value:1},a:{value:k(`#ff2fb3`)},b:{value:k(`#1500f5`)}},H=()=>({uArt:V.n,uArtT:V.t,uArtPx:V.px,uArtA:V.a,uArtB:V.b});function U(e){return z(e,R(e)+`-art`,e=>{Object.assign(e.uniforms,H()),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+I).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
if ( uArt > .5 ) gl_FragColor.rgb = onkiArt( gl_FragColor.rgb, diffuseColor.rgb, normal, vViewPosition );`)})}var W={TOON:.0042,COMIC:.0056,SKETCH:.003},G=new d({side:1,uniforms:{uInkWidth:{value:W.TOON}},vertexShader:`
    attribute vec3 oNormal;
    uniform float uInkWidth;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.);
      vec3 n = normalize(normalMatrix * oNormal);
      mv.xyz += n * uInkWidth * max(.6, -mv.z);   // constant width on screen
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    void main() {
      gl_FragColor = vec4(.02, .02, .05, 1.);
    }`});function K(e){if(e.getAttribute(`oNormal`))return;let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=new Map,i=Array(t.count),a=new Float32Array(t.count*3),o=e=>Math.round(e*2e3);for(let e=0;e<t.count;e++){let a=`${o(t.getX(e))}_${o(t.getY(e))}_${o(t.getZ(e))}`;i[e]=a;let s=r.get(a);s||r.set(a,s=[0,0,0]),s[0]+=n.getX(e),s[1]+=n.getY(e),s[2]+=n.getZ(e)}for(let e=0;e<t.count;e++){let t=r.get(i[e]),n=Math.hypot(t[0],t[1],t[2])||1;a[e*3]=t[0]/n,a[e*3+1]=t[1]/n,a[e*3+2]=t[2]/n}e.setAttribute(`oNormal`,new g(a,3))}function q(e,t){e.hemi.intensity=t?1.5:0;for(let n of e.toonRoots)n.traverse(e=>{if(!e.isMesh||e.userData.ink||e.userData.sel)return;let n=e.material;if(!n||Array.isArray(n))return;let i=n.userData.pbr||n,a=i.userData.toon;if(a){if(e.material=t?a:i,t&&i.userData.outline!==!1&&!e.userData.inkMesh&&e.geometry.getAttribute(`normal`)){K(e.geometry);let t=new r(e.geometry,G);t.userData.ink=!0,t.raycast=()=>{},e.add(t),e.userData.inkMesh=t}e.userData.inkMesh&&(e.userData.inkMesh.visible=t)}});e.onToon&&e.onToon(t)}function ue(t,n){t.toonRoots.push(n),e.state.toon&&q(t,!0)}function de(e,t){let n=e.toonRoots.indexOf(t);n>=0&&e.toonRoots.splice(n,1)}function J(){V.a.value.set(F(`--c2`)||`#ff2fb3`),V.b.value.set(e.state.look===`noir`?`#1d3fd0`:F(`--c1`)||`#1500f5`)}function Y(t){let n=(Math.round(t)%B.length+B.length)%B.length,r=B[n];e.state.art=n,V.n.value=Math.max(0,n-1),G.visible=r in W,G.uniforms.uInkWidth.value=W[r]??W.TOON;let i=n>0;if(i!==e.state.toon){e.state.toon=i;for(let e of S)q(e,i);document.documentElement.classList.toggle(`toon`,i),e.emit(`toon`,i)}document.documentElement.dataset.art=r.toLowerCase(),e.emit(`art`,n)}function fe(t){Y(t===void 0?e.state.art+1:t?Math.max(1,e.state.art):0)}function pe(t){e.state.mirror=t===void 0?!e.state.mirror:!!t,e.emit(`mirror`,e.state.mirror)}function X(){e.state.toon=!1,e.state.mirror=!1,e.state.art=0,e.ARTS=B,e.setArt=Y,e.setToon=fe,e.setMirror=pe,J(),e.on(`look`,()=>setTimeout(J,30))}var me={hero:{landmarks:{tv:{cursor:`PLAY SHOWREEL`,label:`SHOWREEL ▸`},clapperboard:{cursor:`OPEN FILM + TV`,label:`FILM + TV ▸`},handheld:{cursor:`OPEN INTERACTIVE`,label:`INTERACTIVE ▸`},teeth:{cursor:`SAY HELLO`,label:`CONTACT ▸`}},bubbleCursor:`POP THE BUBBLE`,windowCursor:`DRAG ME`,skyCursor:`DRAG: LOOK AROUND`,lookingAround:`LOOK AROUND`},clapperboard:{production:`PROD.`,productionName:`ONKI INC.`,roll:`ROLL`,rollName:`A023`,scene:`SCENE`,take:`TAKE`,director:`DIRECTOR`,directorName:`YOU?`,camera:`CAMERA`,cameraName:`A`,frameRate:`24 FPS`,date:`DATE`,boxes:[`DAY`,`NIGHT`,`INT`,`EXT`,`SYNC`]},tv:{showreelChannel:`ONKI SHOWREEL`,playing:`PLAY ▶`,tapeSpeed:`SP`,channel:`CH {n}`,clickToOpen:`CLICK = OPEN`,controls:{powerOn:`POWER ON`,power:`POWER`,antenna:`WIGGLE`,channelDown:`CH −`,channelUp:`CH +`,dimmer:`DIMMER`,brighter:`BRIGHTER`,channel:`CHANNEL`,brightness:`BRIGHTNESS`,contrast:`CONTRAST`},toasts:{showreel:`that was the showreel: here it is, full screen`,external:`{title} lives at {site}`,project:`from the tv: the page of “{title}”`}},cinema:{cursor:{dragFilms:`drag: next film`,underwater:`they follow · click: call one up`,marqueeFilm:`screen it: {title}`,marqueeShowreel:`the showreel`,camera:`action!`,lampsOff:`lamps off`,lampsOn:`lamps on`,clapperboard:`clap!`,dolphin:`jump!`,star:`spin it`,water:`stir the water`,screenSite:`visit site: {title}`,screenOpen:`open: {title}`},toasts:{camera:`and… action!`,clapperboard:`take one`,showreel:`the showreel, full screen`}},world:{title:`UNIQUE *UNIVERSES.*`,titleLabel:`Unique universes.`,intro:`Everything we make lives on one small planet. Scroll for the tour — six stops — or pick a place.`,introShort:`Everything we make lives on one small planet.`,tourDone:`World tour complete. Now say hello.`,planetNumber:`the planet`,placeNumber:`{n} / {total}`,scrollWord:`scroll`,hintFirst:`start the tour: {place}`,hintNext:`next place: {place}`,hintLast:`next: interactive`,takeTheTour:`TAKE THE TOUR`,sayHello:`SAY HELLO`,visited:`VISITED {n}/{total}`,pointHint:`POINT AT A PLACE · CLICK TO VISIT`,tourDoneToast:`WORLD TOUR COMPLETE ★ NEXT: INTERACTIVE`,ringWords:[`LIVE ACTION`,`ANIMATION`,`INTERACTIVE`,`ORIGINAL STORIES`,`WORLDS FOR SCREENS`],shouts:[`WE SHOOT FILMS.`,`WE BUILD INTERACTIVE WORLDS.`,`WE STAY CURIOUS.`,`ACTION!`,`CUT! PERFECT.`,`HELLO, VISITOR.`],dogBarks:`WOOF!`,goodDog:`GOOD DOG!`,goodDogAgain:`GOOD DOG! ×{n}`,cursor:{spin:`DRAG TO SPIN`,visit:`VISIT: {place}`,greet:`SAY HI: {place}`,dog:`PET THE DOG`,plane:`CATCH IT`,throwBall:`CLICK TO THROW A BALL`,lookAround:`DRAG TO LOOK AROUND`,spinOrThrow:`DRAG TO SPIN · CLICK TO THROW`,backToOrbit:`BACK TO ORBIT`,spinOrVisit:`DRAG TO SPIN · CLICK A PLACE`}},interactive:{titleScreenKeys:[`A = OPEN`,`B = EJECT`,`< > = NEXT`],cursor:{rotate:`ROTATE`,eject:`EJECT`,insert:`INSERT {title}`,openProject:`OPEN PROJECT`,play:`PLAY`,press:`PRESS`},coach:{click:`CLICK`,tap:`TAP`,move:`PAD: MOVE THE DOG`,moveSmall:`MOVE`,open:`2 · PRESS A: OPEN THE PROJECT`,openSmall:`2 · A: OPEN IT`,eject:`{click} IT AGAIN: EJECT`,ejectSmall:`TAP: EJECT`,next:`PAD: NEXT CARTRIDGE`,insert:`INSERT: {title}`,pick:`1 · PICK A CARTRIDGE`,pickSmall:`1 · TAP A CARTRIDGE`,play:`OR PRESS A: PLAY ONKI CATCH`}},hello:{letterCursor:`WRITE TO {address}`,mailboxCursor:`WRITE TO US`},finale:{surfClips:[`drive`,`sea`,`eye`,`forest`],originalLook:`ORIGINAL`,remoteKeys:{pwr:`POWER`,mus:`MUSIC ON / OFF`,padU:`NEXT CLIP`,padR:`NEXT CLIP`,padD:`PREVIOUS CLIP`,padL:`PREVIOUS CLIP`,keyR:`LOOK: {noir}`,keyG:`LOOK: {gum}`,keyB:`BACK TO THE ORIGINAL LOOK`,keyY:`PUT THE REMOTE DOWN`},cursor:{powerOn:`POWER ON`,enterFilms:`ENTER: OPEN FILM + TV`,enterProject:`ENTER: OPEN PROJECT`,enterShowreel:`ENTER: OPEN SHOWREEL`,openFilms:`OPEN FILM + TV`,openProject:`OPEN PROJECT`,openShowreel:`OPEN SHOWREEL`,turning:`TURN IT`,remote:`CLICK: PICK UP THE REMOTE`,turn:`DRAG: TURN THE TV`},tvOff:`TV IS OFF`,showreel:`SHOWREEL`,stayTuned:`STAY TUNED.`,channelCount:`CH {n} / {total}`},footer:{topButton:`TOP`,cursor:{top:`BACK TO TOP`,key:`WIND IT UP`,chomp:`CLICK: CHOMP`}}};function he(e,t){return e.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e)}function Z(e,t,r,i){let o=document.createElement(`canvas`);o.width=e,o.height=t;let s=o.getContext(`2d`);r(s,e,t);let c=new a(o);return c.colorSpace=m,i&&(c.magFilter=c.minFilter=n,c.generateMipmaps=!1),{texture:c,canvas:o,ctx:s}}function ge(e,t,n=0){let r=e/2;return Z(e,e,i=>{let a=i.createRadialGradient(r,r,n,r,r,r);for(let[e,n]of t)a.addColorStop(e,n);i.fillStyle=a,i.fillRect(0,0,e,e)}).texture}var Q=null,$=-1;function _e(){return Q||(Q=new a(e.Stickers.atlas()),Q.colorSpace=m,Q.anisotropy=4,e.addLoop(()=>{e.Stickers.ver!==$&&($=e.Stickers.ver,Q.needsUpdate=!0)})),Q}export{O as A,M as C,S as D,N as E,b as M,y as N,ne as O,ce as S,P as T,I as _,he as a,F as b,de as c,V as d,H as f,L as g,z as h,me as i,x as j,te as k,q as l,R as m,_e as n,ue as o,U as p,ge as r,X as s,Z as t,K as u,A as v,le as w,j as x,k as y};