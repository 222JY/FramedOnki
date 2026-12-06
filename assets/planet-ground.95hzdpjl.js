import{L as e,T as t,dt as n}from"./three.BWxXHYtJ.js";import{h as r,m as i}from"./textures.DM9u2HLl.js";var a=[{a:`#3b33ff`,b:`#1a0fd4`,pat:0},{a:`#3a3a48`,b:`#1b1b23`,pat:1},{a:`#43b03e`,b:`#2a8a28`,pat:2}],o=`
uniform vec3 uGroundColorA, uGroundColorB;
uniform float uGroundPattern;
varying vec3 vGroundPoint;

float onkiCheck(vec3 p, float T) {
  vec3 a = abs(p);
  float m = max(a.x, max(a.y, a.z));
  vec3 f = (p / m * .5 + .5) * T;
  vec3 dom = step(m - 1e-4, a); // the face the direction points through
  vec3 c = clamp(floor(f), 0., T - 1.);
  vec3 fw = fwidth(p);
  float w = max(fw.x, max(fw.y, fw.z)) * .5 * T / m + 1e-5;
  vec3 g = mix(abs(fract(f - .5) - .5) / w, vec3(1e3), dom);
  return mix(.5, mod(c.x + c.y + c.z, 2.), clamp(min(g.x, min(g.y, g.z)), 0., 1.));
}

float onkiRings(vec3 p, float N) {
  float f = (asin(clamp(p.y, -1., 1.)) / 3.14159265 + .5) * N;
  float g = abs(fract(f - .5) - .5) / (fwidth(f) + 1e-5);
  return mix(.5, mod(floor(f), 2.), clamp(g, 0., 1.));
}

float onkiGround(vec3 p) {
  if (uGroundPattern < .5) return onkiCheck(p, 6.);
  if (uGroundPattern < 1.5) return onkiRings(p, 15.);
  return onkiCheck(p, 12.);
}
`,s=`
diffuseColor.rgb = mix( uGroundColorA, uGroundColorB, onkiGround( normalize( vGroundPoint ) ) );
#ifdef USE_AOMAP
diffuseColor.rgb *= mix( 1., texture2D( aoMap, vAoMapUv ).r, .85 );
#endif`;function c(e,t){return r(e,i(e)+`-ground`,e=>{e.uniforms.uGroundColorA=t.a,e.uniforms.uGroundColorB=t.b,e.uniforms.uGroundPattern=t.pat,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGroundPoint;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGroundPoint = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+o).replace(`#include <color_fragment>`,`#include <color_fragment>`+s)})}function l(r,i,a){let o=new t,s=new e(new n(1,i,a),r);return s.name=`planet`,o.add(s),o}export{l as n,c as r,a as t};