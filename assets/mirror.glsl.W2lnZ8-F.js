import{y as e}from"./BaseLayout.astro_astro_type_script_index_0_lang.D7yIquxd.js";import{L as t,Q as n,f as r,ft as i,ot as a,pt as o,yt as s}from"./three.BWxXHYtJ.js";import{S as c,i as l,v as u}from"./textures.DM9u2HLl.js";import{i as d,l as f,n as p,s as m,t as h}from"./pack-materials.DMrL3U7N.js";import{t as g}from"./noise.glsl.9a-NmU1W.js";var _=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,v=`
  ${g}

  // Power collapses the picture to a line, then to a dot: where centred (c, -.5..5) lands on the picture.
  vec2 powerCollapse(vec2 c) {
    float squashY = max(uPower * uPower, .004);
    float squashX = mix(.02, 1., smoothstep(0., .35, uPower));
    return vec2(c.x / squashX, c.y / squashY) + .5;
  }

  float insidePicture(vec2 p) {
    return step(0., p.x) * step(p.x, 1.) * step(0., p.y) * step(p.y, 1.);
  }

  // A red, a green and a blue emitter side by side in every cell (cell: position in cells), anti-aliased.
  vec3 emitterMask(vec2 cell) {
    vec2 f = fract(cell);
    float lineX = max(.03, fwidth(cell.x) * .55);
    float lineY = max(.05, fwidth(cell.y) * .55);
    vec3 fromEmitter = abs(vec3(f.x) - vec3(.1667, .5, .8333));
    vec3 across = 1. - smoothstep(vec3(.125 - lineX), vec3(.125 + lineX), fromEmitter);
    return across * (1. - smoothstep(.4 - lineY, .4 + lineY, abs(f.y - .5)));
  }

  // How much the emitters show: cells smaller than about half a pixel fade out before they could shimmer.
  float emitterVisibility(vec2 cell) {
    float cellPixels = max(fwidth(cell.x), fwidth(cell.y));
    return (1. - smoothstep(.2, .48, cellPixels)) * (1. - uToon);
  }
`,y=`
  varying vec2 vUv;
  uniform sampler2D map;
  uniform float uTime, uPower, uStatic, uBrightness, uContrast, uToon, uFlatPicture;
  ${v}
  void main() {
    vec2 c = vUv - .5;
    vec2 p = powerCollapse(c);
    float inside = insidePicture(p);
    // static: torn lines and snow
    p.x += (hash(vec2(floor(p.y * 120.), floor(uTime * 30.))) - .5) * .012 * (.3 + uStatic * 8.)
      * (1. - uFlatPicture);
    vec3 col = texture2D(map, p).rgb;
    float snow = hash(floor(p * vec2(160., 120.)) + floor(uTime * 40.));
    col = mix(col, vec3(snow), clamp(uStatic * 3., 0., .92));
    col = (col - .5) * uContrast + .5;
    col *= uBrightness;
    // red, green and blue emitters (as the full-screen reel), only visible from close
    vec2 cell = p * vec2(320., 240.);
    col = mix(col, col * (vec3(.18) + emitterMask(cell) * 3.5), emitterVisibility(cell) * .45);
    col *= 1. - .4 * dot(c, c) * 2. * (1. - uFlatPicture);
    col = col * 1.2 + vec3(.008, .012, .02) * uPower; // a lit tube is never quite black
    col *= inside * (1. + 2.5 * (1. - smoothstep(0., .25, uPower)));
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`,b=`
  varying vec2 vUv;
  uniform sampler2D tPicture, tNextPicture;
  uniform float uTime, uPower, uStatic, uBrightness, uContrast, uToon, uChange, uSeed, uCrop;
  uniform vec2 uCells;
  ${v}
  // A sample of the clip (cropped to the wall by uCrop) with the colour channels split by k.
  vec3 splitSample(sampler2D clip, vec2 q, float k) {
    vec2 split = vec2(.014 * k, 0.);
    vec2 u = vec2((q.x - .5) * uCrop + .5, q.y);
    return vec3(texture2D(clip, u + split).r, texture2D(clip, u).g, texture2D(clip, u - split).b);
  }

  // The picture: a glowing line runs down it during a change, the next clip above the line.
  vec3 picture(vec2 p) {
    float cut = step(.0001, uChange) * step(uChange, .9999);
    float dy = p.y - (1.07 - uChange * 1.14);
    float core = exp(-dy * dy * 6000.) * cut;
    float glow = exp(-dy * dy * 240.) * cut;
    vec2 q = vec2(fract(p.x + sin(p.y * 70. + uTime * 20.) * .004 * glow), p.y);
    vec3 c = mix(
      splitSample(tPicture, q, glow * 1.5 + uStatic * 2.),
      splitSample(tNextPicture, q, glow * 1.5),
      step(0., dy) * cut
    );
    c *= 1. + .5 * exp(-max(dy, 0.) * 16.) * cut;
    vec3 glowColor = mix(vec3(1., .32, .74), vec3(.3, .55, 1.), .5 + .5 * sin(p.x * 5. + uTime * 2.));
    c += vec3(1.) * core * 1.6 + glowColor * glow * .8;
    c = mix(c, vec3(hash(p * vec2(160., 120.) + floor(uTime * 40.))), clamp(uStatic * 2.2, 0., .8));
    return c;
  }

  void main() {
    vec2 c0 = vUv - .5;
    vec2 p = powerCollapse(c0);
    float inside = insidePicture(p);
    vec2 cell = p * uCells;
    vec3 col = picture((floor(cell) + .5) / uCells);
    col = (col - .5) * uContrast + .5;
    col = max(col, 0.) * uBrightness;
    vec3 led = col * (vec3(.18) + emitterMask(cell) * 3.5);
    col = mix(col, led, emitterVisibility(cell) * .58);
    col *= 1. - .26 * dot(c0, c0) * 2.;
    col *= inside * (1. + 2.5 * (1. - smoothstep(0., .25, uPower)));
    col += vec3(.006, .008, .014) * uPower * inside;
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`,x=()=>({uTime:{value:0},uPower:{value:1},uStatic:{value:0},uBrightness:{value:1},uContrast:{value:1},uToon:{value:0}});function S(e){return new a({uniforms:{map:{value:e.texture},...x(),uFlatPicture:{value:0}},vertexShader:_,fragmentShader:y})}function C(e){return new a({uniforms:Object.assign(x(),e.uniforms),vertexShader:_,fragmentShader:b})}var w=[{coat:.1,tint:2762272,led:3669916},{coat:.9,tint:0xd9d5c9,led:0xff2a2a},{coat:.6,tint:5906298,led:0xff2a2a}],T=2.4,E=l.tv.controls,D=[E.channelDown,E.channelUp,E.dimmer,E.brighter],O=new n,k=new s(0,0,1),A=null;function j(e,t,n){if(!A){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(255,255,255,.75)`),n.addColorStop(.5,`rgba(255,255,255,.16)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),A=new r(e)}e.geometry.computeBoundingBox();let a=e.geometry.boundingBox,c=a.getCenter(new s),l=a.getSize(new s),u=new i(new o({map:A,color:t,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,opacity:.9}));return u.position.copy(c),u.scale.setScalar(Math.max(l.x,l.y,l.z,.01)*(n||5)),u.raycast=()=>{},u.renderOrder=4,e.add(u),u}var M=(e,t)=>e.kind===`dial`&&t===0||e.kind===`knob`&&t===2;function N(e,t){if(!t)return``;let n=+(t.id||``).replace(/\D/g,``);switch(t.kind){case`screen`:return e.powerTarget<.5?E.powerOn:``;case`pwr`:return E.power;case`ant`:return E.antenna;case`btn`:return e.version===0?D[n]:n?E.channelUp:E.channelDown;default:return M(t,n)?E.channel:n===0?E.brightness:E.contrast}}function P(t){t.powerTarget<.5?(t.powerTarget=1,e.SFX.power(!0)):t.program.open()}function F(t,n){let r=t.program;if(t.version===0){let e=+n.id.slice(3);e<2?r.step(e?1:-1):r.bright=u(r.bright+(e===3?.15:-.15),.4,1.6)}else r.step(n.id===`btn0`?-1:1);r.hold=T,e.SFX.chan(),t.powerTarget=1}function I(t,n){let r=t.program;n.part.spinVelocity+=9;let i=+n.id.slice(4);M(n,i)?(r.step(1),r.hold=T,e.SFX.chan()):i===0?r.bright=r.bright>1.3?.6:r.bright+.2:r.contrast=r.contrast>1.4?.7:r.contrast+.2}function L(t,n){n&&(n.kind===`screen`?P(t):(n.part.press=1,e.SFX.click(),n.id===`pwr`?(t.powerTarget=+!t.powerTarget,e.SFX.power(!!t.powerTarget)):n.kind===`btn`?F(t,n):n.kind===`knob`||n.kind===`dial`?I(t,n):n.kind===`ant`&&(n.part.spinVelocity+=5,t.program.snow=.5,e.SFX.chan())))}function R(e,t,n){for(let r of e.controls){let i=r.node;if(r.press=Math.max(0,r.press-n*6),r.hover+=(+(e.hovered===r)-r.hover)*(1-Math.exp(-n*14)),r.pushes&&(i.position.z=i.userData.home.z-r.press*.008-r.hover*.0035),(r.hover>.01||i.scale.x!==1)&&i.scale.setScalar(1+r.hover*.07),e.hovered===r&&e.powerTarget>.5)e.program.osd=Math.max(e.program.osd||0,.5);else if(r.spinVelocity+=(-60*r.swing-6*r.spinVelocity)*n,r.swing+=r.spinVelocity*n,r.name[0]===`a`){let e=r.swing*.25+Math.sin(t*1.3+r.name.charCodeAt(3))*.012;i.quaternion.copy(i.userData.homeQ).multiply(O.setFromAxisAngle(k,e))}else r.angle+=r.spinVelocity*n*.6,i.rotation.z=r.angle}}async function z(n,r,i){let a=await f(`crt`+n),o=w[n],l=h(a,{lit:i,...o}),u=r.led?C(r):S(r),g=d(),{root:_,nodes:v}=m(a,e=>e.materialName===`screen`?u:l[e.materialName]),y=v.screen.children[0],b=new t(y.geometry,g);b.position.z=.002,b.renderOrder=3,v.screen.add(b),p(l.base),p(l.metal),_.traverse(e=>{e.isMesh&&e.material===l.led&&j(e,o.led,6)});let x=Object.keys(v).filter(e=>/^(btn|pwr|knob|dial|ant)/.test(e)).map(e=>({name:e,node:v[e],pushes:/^(btn|pwr)/.test(e),angle:0,swing:0,spinVelocity:0,press:0,hover:0})),T=a.meta.screen,E={version:n,root:_,nodes:v,program:r,tube:u,glass:g,controls:x,meta:a.meta,screenMesh:y,center:new s(T[0],T[1],-T[4]),screenWidth:T[2],screenHeight:T[3],powerTarget:1,power:1,hovered:null,pickables:[y].concat(x.map(e=>e.node.children[0]))},D=new Map([[y,{kind:`screen`}]]);for(let e of x){let t={kind:e.name.replace(/\d+$|[LR]$/,``),id:e.name,part:e};for(let n of e.node.children)D.set(n,t)}return E.hit=e=>D.get(e)||null,E.tag=e=>N(E,e),E.use=e=>L(E,e),E.tick=(t,n,i)=>{r.tick(t,n,i),E.power=c(E.power,E.powerTarget,E.powerTarget?.14:.2);let a=u.uniforms;a.uTime.value=t,a.uPower.value=E.power,a.uStatic.value=r.snow,a.uBrightness.value=r.bright,a.uContrast.value=r.contrast,a.uToon.value=+!!e.state.toon,a.uFlatPicture&&(a.uFlatPicture.value=r.fit||0),R(E,t,n)},E}var B=`
vec3 softReflection(sampler2D t, vec4 p, float b) {
  vec2 u = p.xy / p.w;
  vec3 c = texture2D(t, u).rgb * .2;
  vec3 straight = texture2D(t, u + vec2(b, 0.)).rgb + texture2D(t, u - vec2(b, 0.)).rgb
    + texture2D(t, u + vec2(0., b * 1.7)).rgb + texture2D(t, u - vec2(0., b * 1.7)).rgb;
  vec3 diagonal = texture2D(t, u + vec2(b, b) * .7).rgb + texture2D(t, u - vec2(b, b) * .7).rgb
    + texture2D(t, u + vec2(b, -b) * .7).rgb + texture2D(t, u + vec2(-b, b) * .7).rgb;
  return c + straight * .125 + diagonal * .075;
}
`;export{z as n,B as t};