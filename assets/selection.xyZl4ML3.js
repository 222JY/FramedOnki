import{L as e,c as t,ot as n,yt as r}from"./three.BWxXHYtJ.js";import{u as i,y as a}from"./textures.DM9u2HLl.js";var o=[`#ff2fb3`,`#37e6ff`,`#86e52b`,`#ffffff`,`#9dff3a`,`#19c4ff`],s={value:a(`#86e52b`)},c={value:1},l={value:0},u={value:1};function d(e,t){return new n({side:1,uniforms:{uInkWidth:{value:e},uStrength:c,uColor:t},vertexShader:`
      attribute vec3 oNormal;
      uniform float uInkWidth, uStrength;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        vec3 n = normalize(normalMatrix * oNormal);
        // the push grows with distance, so the outline keeps its width on screen
        float w = uInkWidth * uStrength * max(.6, -mv.z);
        mv.xyz += n * w;
        mv.xyz += normalize(mv.xyz) * w * 3.2;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.);
        #include <colorspace_fragment>
      }`})}var f=d(.0165,s),p=d(.0062,{value:a(`#0a0a12`)}),m=new n({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uStrength:c,uColor:s,uTime:l,uPixelRatio:u},vertexShader:`
    varying vec3 vNormal;
    varying vec3 vToEye;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.);
      vNormal = normalize(normalMatrix * normal);
      vToEye = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    uniform vec3 uColor;
    uniform float uStrength, uTime, uPixelRatio;
    varying vec3 vNormal;
    varying vec3 vToEye;
    void main() {
      float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vToEye))), 1.3);
      vec2 p = gl_FragCoord.xy / (9. * uPixelRatio);
      p = vec2(p.x + p.y, p.x - p.y) * .7071;
      p.y += uTime * .5;
      vec2 f = fract(p) - .5;
      float r = mix(.15, .36, fr) * min(1., uStrength * 1.2);
      float d = 1. - smoothstep(r - .1, r, length(f));
      float d2 = 1. - smoothstep(r - .1, r, length(f - vec2(.14, .14)));
      float a = max(d, d2 * .6);
      float wash = (.16 + .34 * fr) * (.8 + .2 * sin(uTime * 5.));
      // the dot in the signal colour, its shadow in ink, the wash between them in the signal colour again
      vec3 inked = mix(uColor, vec3(.04, .04, .07), step(.02, a) * (1. - d));
      vec3 color = mix(inked, uColor, max(d, 1. - step(.02, a)));
      gl_FragColor = vec4(color, max(a * mix(.8, 1., fr), wash) * min(1., uStrength * 1.5));
      #include <colorspace_fragment>
    }`}),h=new t,g=new r,_=/decal|print|gnd|screen|lcd|face/,v=0,y=0,b=null,x=0;function S(t,n){let r=0;n&&(h.setFromObject(t),r=h.getSize(g).length()*.5*.3),t.traverse(t=>{if(!t.isMesh||t.userData.ink||t.userData.sel||t.isSprite)return;let a=t.material;if(!(!a||a.transparent||_.test(t.name))&&t.geometry.getAttribute(`normal`)){if(n&&!t.userData.selMesh){if(t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),t.geometry.boundingSphere.radius*t.getWorldScale(g).x<r)return;i(t.geometry);let n=[new e(t.geometry,f),new e(t.geometry,p),new e(t.geometry,m)];n[2].renderOrder=6;for(let e of n)e.userData.sel=!0,e.raycast=()=>{},e.castShadow=!1,t.add(e);t.userData.selMesh=n}if(t.userData.selMesh)for(let e of t.userData.selMesh)e.visible=n}})}function C(e,t){e&&(t?(b&&b!==e&&S(b,!1),b=null,e.userData.selCol??(e.userData.selCol=x++%o.length),s.value.set(o[e.userData.selCol]),S(e,!0),v=1):(b=e,v=0))}function w(e,t){y+=(v-y)*(1-Math.exp(-Math.min(.05,t)*(v?12:7))),b&&y<.05&&(S(b,!1),b=null),c.value=y*(1+Math.sin(e*4)*.06),l.value=e,u.value=Math.min(2,window.devicePixelRatio||1)}export{w as n,C as t};