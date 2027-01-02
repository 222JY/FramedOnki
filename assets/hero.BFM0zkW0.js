import{Ct as e,D as t,E as n,F as r,I as i,J as a,K as o,L as s,N as c,O as l,Q as u,R as d,S as f,St as p,T as m,V as h,W as g,X as _,Y as v,Z as y,bt as b,c as ee,ct as te,d as ne,dt as re,et as ie,f as ae,ft as oe,h as se,it as ce,k as le,m as ue,mt as de,n as fe,ot as x,pt as pe,rt as me,st as he,u as ge,vt as S,x as _e,xt as ve,y as ye,yt as C}from"./three.BWxXHYtJ.js";import{E as be,F as xe,x as Se,y as w}from"./BaseLayout.astro_astro_type_script_index_0_lang.D7yIquxd.js";import{M as T,N as Ce,O as we,S as E,T as Te,_ as D,b as O,c as Ee,d as De,f as k,g as A,i as j,l as Oe,o as M,t as N,v as P,w as F,y as I}from"./textures.DM9u2HLl.js";import{a as ke,c as L,f as Ae,h as je,l as Me,s as Ne,t as Pe}from"./pack-materials.DMrL3U7N.js";import{n as Fe,t as Ie}from"./mirror.glsl.W2lnZ8-F.js";import{t as Le}from"./handheld.BhJoDAtE.js";import{t as Re}from"./teeth.Dxy7NSwT.js";import{n as ze}from"./program.CwTuw7ck.js";import{n as R,r as Be,t as Ve}from"./noise.glsl.9a-NmU1W.js";import{t as He}from"./selection.xyZl4ML3.js";var Ue=`
  varying vec3 vN, vW;
  void main() {
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 w = modelMatrix * vec4(position, 1.);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,We=`
  varying vec3 vN, vW;
  uniform vec3 uTop, uMid, uLow, uGA, uGB, uSun, uSd;

  // the world round the bubble: sky over meadow, a few clouds, the sun
  vec3 env(vec3 d) {
    float y = d.y;
    vec3 sk = mix(uLow, uMid, smoothstep(0., .3, y));
    sk = mix(sk, uTop, smoothstep(.3, 1., y));
    vec3 gr = mix(uGA, uGB, clamp(smoothstep(-.8, -.02, y) + .18 * sin(d.x * 9.) * sin(d.z * 7.), 0., 1.));
    vec3 c = mix(gr, sk, smoothstep(-.02, .02, y));
    float cloud = sin(d.x * 5. + 1.) * sin(y * 9. + 2.) + .3;
    c = mix(c, vec3(1.), smoothstep(.5, .78, cloud) * smoothstep(.05, .3, y) * .55);
    return c + uSun * pow(max(dot(d, normalize(uSd)), 0.), 80.) * 1.2;
  }

  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(vW - cameraPosition);
    float nv = max(dot(-V, N), 0.);
    float fr = pow(1. - nv, 2.6);
    vec3 d = normalize(vec3(V.x - N.x * 1.15, -(V.y * .4 + N.y * 1.3), V.z + .35)); // a lens: the world upside down
    vec3 c = env(d) * (.86 + .14 * nv);
    vec3 R = reflect(V, N);
    c = mix(c, env(R) * 1.05, fr * .85);
    c += vec3(1.) * pow(max(dot(R, normalize(uSd)), 0.), 140.) * .9;
    c += vec3(1.) * smoothstep(.55, .92, fr) * .24;
    #ifdef CHROME
    // a mirror: only what is round it, harder and brighter
    c = env(R);
    float lu = dot(c, vec3(.3, .6, .1));
    c = mix(vec3(lu), c, .72);
    c = pow(c, vec3(1.35)) * 1.3;
    c += vec3(1.) * pow(max(dot(R, normalize(uSd)), 0.), 60.) * 1.4;
    c += vec3(.7, .82, 1.) * smoothstep(.6, 1., fr) * .5;
    c *= .82 + .18 * nv;
    #endif
    // two window highlights
    float win = smoothstep(.78, .86, N.x * .92 + N.y * .1) * smoothstep(.5, .2, abs(N.y - .12));
    c += vec3(1.) * win * .55;
    win = smoothstep(.8, .88, -N.x * .92 + N.y * .1) * smoothstep(.45, .15, abs(N.y + .02));
    c += vec3(1.) * win * .4;
    gl_FragColor = vec4(min(c, vec3(1.3)), 1.);
    #include <colorspace_fragment>
  }`,Ge=[[12.2,8.3,-9,1.7],[-12.6,4.6,-7,1.35],[2.4,10.6,-15,1.05]];function Ke(){return N(128,128,e=>{e.clearRect(0,0,128,128),e.translate(64,64),e.globalCompositeOperation=`lighter`;for(let t=0;t<4;t++){e.save(),e.rotate(t*Math.PI/4);let n=t%2?19:63,r=t%2?1.1:1.9,i=e.createLinearGradient(-n,0,n,0);i.addColorStop(0,`rgba(255,255,255,0)`),i.addColorStop(.4,`rgba(255,236,250,.5)`),i.addColorStop(.5,`rgba(255,255,255,1)`),i.addColorStop(.6,`rgba(255,236,250,.5)`),i.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=i,e.beginPath(),e.moveTo(-n,0),e.quadraticCurveTo(0,-r,n,0),e.quadraticCurveTo(0,r,-n,0),e.fill(),e.restore()}let t=e.createRadialGradient(0,0,0,0,0,12);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.22,`rgba(255,240,252,.85)`),t.addColorStop(.55,`rgba(255,160,222,.2)`),t.addColorStop(1,`rgba(255,160,222,0)`),e.fillStyle=t,e.beginPath(),e.arc(0,0,12,0,6.2832),e.fill()}).texture}var z=new ee,B=new C,qe=new C;function Je(e,t,n){let r=Ke(),i=[];function a(e,t,n,a,o,s){let c=new oe(new pe({map:r,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,opacity:0}));return c.position.set(t,n,a),c.scale.setScalar(o),c.renderOrder=15,c.raycast=()=>{},e.add(c),i.push({sprite:c,size:o,phase:s??Math.random()*9,speed:1.1+Math.random()*1.3}),c}function o(e,t,n,r,i){e.updateWorldMatrix(!0,!0),z.setFromObject(e),z.isEmpty()||(B.set(E(z.min.x,z.max.x,t),E(z.min.y,z.max.y,n),E(z.min.z,z.max.z,r)),e.worldToLocal(B),e.getWorldScale(qe),a(e,B.x,B.y,B.z,i/(qe.x||1)))}let c=new x({uniforms:{uTop:{value:t.top},uMid:{value:t.mid},uLow:{value:t.low},uGA:{value:t.groundDeep},uGB:{value:t.groundLit},uSun:{value:t.sun},uSd:{value:new C(-.4,.6,.7)}},vertexShader:Ue,fragmentShader:We}),l=c.clone();l.uniforms=c.uniforms,l.defines={CHROME:1},l.needsUpdate=!0;let u=Ge.map(([t,r,i,o],u)=>{let d=new s(new re(1,40,28),u===1?l:c);d.position.set(t,r,i),d.scale.setScalar(o),d.castShadow=!0,d.name=`orb`,e.add(d);let f={mesh:d,x:t,y:r,z:i,radius:o,phase:u*2.1,pop:0,back:0,size:1};return a(d,-.5,.6,.64,.6,u*1.7),n.add(d,j.hero.bubbleCursor,()=>{f.pop>0||f.back>0||(f.pop=1,w.SFX.blip(880,.08,`sine`,.08),setTimeout(()=>w.SFX.blip(1320,.06,`sine`,.06),70))}),f});function d(t,n,r){if(t.pop>0){if(t.pop-=r*5,t.size=1+(1-t.pop)*.5,t.pop<=0){t.size=0,t.back=2.2;for(let r=0;r<5;r++){let r=t.radius,i=a(e,t.mesh.position.x+(Math.random()-.5)*r*2.2,t.mesh.position.y+(Math.random()-.5)*r*2.2,t.mesh.position.z+.6,r*1.5,Math.random()*9);i.userData.die=n+1.1}}}else t.back>0?(t.back-=r,t.size=0,t.back<=0&&(t.size=.02)):t.size<1&&(t.size=Math.min(1,t.size+r*(1.02-t.size)*4+r*.2));t.mesh.visible=t.size>0,t.mesh.scale.setScalar(t.radius*t.size),t.mesh.position.set(t.x+Math.sin(n*.31+t.phase)*.5,t.y+Math.sin(n*.62+t.phase*1.7)*.42,t.z)}return{glint:a,attachGlints(e){for(let[t,n,r,i,a]of e){let e=t(),s=`gl`+n;e&&!e.userData[s]&&e.children.length&&(e.userData[s]=1,o(e,n,r,i,a))}},update(t,n,r,a,o){let s=1-P(a*3,0,1);for(let e=i.length-1;e>=0;e--){let n=i[e];if(!n.sprite.parent){i.splice(e,1);continue}let a=(.5+.5*Math.sin(t*n.speed+n.phase))**6;n.sprite.material.opacity=a*r*s,n.sprite.scale.setScalar(n.size*(.55+.65*a)),n.sprite.material.rotation=n.phase+t*.15}c.uniforms.uSd.value.copy(o);for(let e of u)d(e,t,n);for(let n=e.children.length-1;n>=0;n--){let r=e.children[n];r.isSprite&&r.userData.die&&t>r.userData.die&&e.remove(r)}}}}var V=1024,H=700,Ye=`#0b0b10`,U=`#f3f0e8`,Xe=`rgba(243,240,232,.62)`,Ze=`22px "Departure Mono",monospace`,Qe=`px "Anton","Archivo",Impact,sans-serif`,W=j.clapperboard,$e=6,et=.4;function tt(e,t){let n=O(`--c3`)||`#86e52b`,r=O(`--c2`)||`#ff2fb3`;e.fillStyle=Ye,e.fillRect(0,0,V,H),e.strokeStyle=U,e.lineWidth=4,e.strokeRect(2,2,1020,696);let i=(t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};i(0,206,V,206),i(0,446,V,446),i(0,584,V,584),i(420,206,420,446),i(722,206,722,446),i(512,446,512,584),i(300,584,300,H);let a=(t,n,r)=>{e.font=Ze,e.fillStyle=Xe,e.textAlign=`left`,e.textBaseline=`top`,e.fillText(t,n,r)},o=(t,n,r,i,a,o)=>{e.font=i+Qe,e.fillStyle=a||U,e.textAlign=o||`left`,e.textBaseline=`alphabetic`,e.fillText(t,n,r)};a(W.production,26,22),o(W.productionName,24,182,138),a(W.roll,26,224),o(W.rollName,24,420,168),a(W.scene,446,224),o(String(t.scene),444,420,168),a(W.take,748,224),o(String(t.take),746,420,168,n),a(W.director,26,462),o(W.directorName,24,568,88,r),a(W.camera,538,462),o(W.cameraName,536,568,88),o(W.frameRate,998,568,44,Xe,`right`);let s=new Date;a(W.date,26,600),o(be(s.getDate())+`.`+be(s.getMonth()+1)+`.`+String(s.getFullYear()).slice(2),24,684,62),nt(e,s,n),t.flash>0&&(e.fillStyle=`rgba(255,255,255,`+(t.flash*.8).toFixed(2)+`)`,e.fillRect(0,0,V,H))}function nt(e,t,n){let r=t.getHours(),i=r>6&&r<19,a=[i,!i,!0,!1,!0];W.boxes.forEach((t,r)=>{let i=330+r*138;e.strokeStyle=U,e.lineWidth=3,e.strokeRect(i,622,30,30),a[r]&&(e.fillStyle=n,e.fillRect(i+6,628,18,18)),e.font=Ze,e.fillStyle=U,e.textAlign=`left`,e.textBaseline=`top`,e.fillText(t,i+40,627)})}async function rt(e){let t=await Me(`slate`),n=Pe(t,{coat:.6,tint:0xffffff,lit:e,surface:`gloss`,rim:!0}),r=N(V,H,()=>{});r.texture.anisotropy=8;let i=ke({map:r.texture,roughness:.3,metalness:0,clearcoat:.7,clearcoatRoughness:.08,envMapIntensity:.9}),{root:a,nodes:o}=Ne(t,e=>e.materialName===`face`?i:n[e.materialName]),s={root:a,nodes:o,meta:t.meta,take:1,scene:12,open:et,openVelocity:0,openTarget:et,hold:0,flash:0},c=o.slateTop;s.paint=()=>{tt(r.ctx,s),r.texture.needsUpdate=!0},s.paint(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(s.paint),w.on(`look`,()=>setTimeout(s.paint,40)),s.clap=()=>{s.hold>0||(s.openTarget=0,s.hold=.34,s.openVelocity=-14)};function l(){s.take++,s.take>$e&&(s.take=1,s.scene++),s.flash=1,s.paint(),w.SFX.clap()}return s.tick=(e,t)=>{s.openVelocity+=((s.openTarget-s.open)*520-s.openVelocity*30)*t,s.open+=s.openVelocity*t,s.open<0&&(s.open=0,s.openVelocity<-1&&s.openTarget===0&&l(),s.openVelocity=0),s.hold>0&&(s.hold-=t,s.hold<=0&&(s.openTarget=et)),s.flash>0&&(s.flash=Math.max(0,s.flash-t*5),s.paint()),c.rotation.z=s.open+(s.hold>0?0:Math.sin(e*1.1)*.012)},s}var G=j.hero.landmarks,K=8.2,it=1.1;function at(e){e.traverse(e=>{e.isMesh&&!/decal|print|screen|led|gnd/.test(e.name)&&(e.castShadow=!0,e.receiveShadow=!/chrome/.test(e.name))})}function ot(e,t,n,r,i){let a=ze({start:0}),o=new m;t.add(o);let s={program:a,tvHolder:o,tvPos:new C,tv:null,slate:null,clap:null,hand:null,teeth:null},c=!1;async function l(t){if(!c){c=!0;try{let r=await Fe(t,a,n);s.tv&&(o.remove(s.tv.root),Ee(e,s.tv.root)),s.tv=r,r.root.scale.setScalar(K),r.root.position.set(0,-(r.meta.floor||0)*K,.43*K);let c=L(`crt`+t,.8);c&&r.root.add(c),o.add(r.root),M(e,r.root),at(r.root),i()}catch(e){console.warn(`[onki3d] tv`,e)}c=!1}}s.tvSpot=r.add(o,G.tv.cursor,e=>{if(!s.tv)return;let t=s.tv.hit(e);t&&t.kind!==`screen`?s.tv.use(t):w.go(`reel`)},G.tv.label,8.6),l(w.state.ver.crt),w.on(`ver`,e=>{e===`crt`&&l(w.state.ver.crt)});function u(n){let i=new m;i.add(n.root),n.root.position.y=-(n.meta.floor||0);let a=L(`slate`,.8);a&&n.root.add(a),t.add(i),M(e,i),at(i),r.add(i,G.clapperboard.cursor,()=>{n.clap(),setTimeout(()=>w.openWin(`w-film`),420)},G.clapperboard.label,3.4),s.slate=n,s.clap=i}function d(n){n.home=new C(99,2,0),n.root.scale.setScalar(2.6),t.add(n.root),M(e,n.root),at(n.root),r.add(n.root,G.handheld.cursor,()=>w.openWin(`w-inter`),G.handheld.label,3.1),s.hand=n}function f(n,i){n.split=0,n.hideTop=!0,n.topGroup.visible=!1,n.root.scale.setScalar(it);let a=L(`teeth`+i,.75);a&&(n.inner.add(a),n.floor=a.userData.floor),t.add(n.root),M(e,n.root),at(n.root),r.add(n.root,G.teeth.cursor,()=>{n.chomp=1,w.SFX.clap(),setTimeout(()=>w.openWin(`w-contact`),300)},G.teeth.label,1.5),s.teeth=n}return s.ready=(async()=>{let e=w.state.ver.teeth,[t,r,i]=await Promise.allSettled([rt(n),Le(w.state.ver.hand,{carts:!1,lit:n}),Re(e,n)]);t.status===`fulfilled`?u(t.value):console.warn(`[onki3d] slate`,t.reason),r.status===`fulfilled`?d(r.value):console.warn(`[onki3d] hand`,r.reason),i.status===`fulfilled`?f(i.value,e):console.warn(`[onki3d] teeth`,i.reason)})(),s.glintTargets=[[()=>s.tv&&s.tv.root,.1,.95,1,1.5],[()=>s.tv&&s.tv.root,.93,.2,1,.9],[()=>s.teeth&&s.teeth.root,.22,.88,1,.95],[()=>s.hand&&s.hand.root,.24,.93,1,.9],[()=>s.clap,.92,.96,1,.75]],s.layout=(e,t)=>{let{mobile:n,aspectScale:r}=e;if(n?(s.tvPos.set(0,0,-16),o.rotation.y=0,o.scale.setScalar(P(e.aspect/.5,.7,1.25)*.95)):(s.tvPos.set(t(.305,-6.5),0,-6.5),o.rotation.y=-.3,o.scale.setScalar(r)),o.position.copy(s.tvPos),s.clap&&(s.clap.scale.setScalar(n?1.4:3*r),s.clap.position.set(n?t(-.66,-7):t(-.21,-4.8),0,n?-7:-4.8),s.clap.rotation.y=.42),s.hand&&(s.hand.root.scale.setScalar(n?1.5:2.6*r),s.hand.home.set(n?t(.6,-4):t(.8,-3.5),n?e.cameraY+(.5-e.pitchShift)*e.fovTan*14:e.cameraY+2.1*r,n?-4:-3.5)),s.teeth){let e=n?1.2:it*r*1.28;s.teeth.root.scale.setScalar(e),s.teeth.root.position.set(n?t(.5,-4.5):t(.17,1.2),-(s.teeth.floor||-.62)*e+.01,n?-4.5:1.2)}},s.update=(e,t,n,r,i)=>{s.tv&&s.tv.tick(e,t,n),s.slate&&s.slate.tick(e,t);let a=s.hand;a&&(a.root.position.set(a.home.x,a.home.y+Math.sin(e*1.1)*.14,a.home.z),a.root.rotation.set(Math.sin(e*.7)*.1-.1,-.5+Math.sin(e*.45)*.35,.12),a.tick(e,t));let o=s.teeth;if(o){o.root.rotation.y=(r?-.4:.35)+Math.sin(e*.6)*.12;let n=Math.abs(Math.sin(e*9))*(Math.sin(e*.7)>.86?.3:0);o.tick(e,t,i?.9:.12+n)}},s}var q=Math.tan(r.degToRad(25)),st=1.1,ct=.85,lt=.42,ut=9,dt=.13,ft=1.9,pt=.045,mt=.93;function ht(e,t,n,r){let a={aim:{x:0,y:0},parallax:{x:0,y:0},yaw:0,pitch:0,leanSpot:null,leanTime:0,zoomDistance:12,home:new C,homeQ:new u,endQ:new u,end:new C,screenCenter:new C,screenNormal:new C,lookMatrix:new i,ray:new ie,center:new S(0,0),temp:new C};return function(i,o,s){let c=w.hasFinePointer&&w.state.pointerX!=null&&!w.topPage(),l=c?P(w.state.pointerX/innerWidth*2-1,-1,1):0,u=c?P(1-w.state.pointerY/innerHeight*2,-1,1):0,d=1-Math.exp(-o*2.4),f=1-Math.exp(-o*5);a.aim.x+=(l-a.aim.x)*d,a.aim.y+=(u-a.aim.y)*d,a.parallax.x+=(a.aim.x-a.parallax.x)*f,a.parallax.y+=(a.aim.y-a.parallax.y)*f,(!t.orbiting&&(t.orbitHold-=o)<0||s>.02)&&(t.orbitYawTarget=E(t.orbitYawTarget,0,.04),t.orbitPitchTarget=E(t.orbitPitchTarget,0,.04)),a.yaw=E(a.yaw,t.orbitYawTarget,.1),a.pitch=E(a.pitch,t.orbitPitchTarget,.1);let p=a.parallax.x*ct,m=n.cameraY+a.parallax.y*lt,h=Math.sin(i*.37)*.05,g=Math.sin(i*.29+1.3)*.04;a.home.set(p*Math.cos(a.yaw)+14*Math.sin(a.yaw)+h,m+a.pitch*ut+g,-4+14*Math.cos(a.yaw)-p*Math.sin(a.yaw)),e.position.copy(a.home),e.rotation.order=`YXZ`,t.selected===a.leanSpot?a.leanTime=0:(a.leanTime+=o,(!t.selected||a.leanTime>dt)&&(a.leanSpot=t.selected,a.leanTime=0)),t.punch=Math.max(0,t.punch-o*ft);let _=F(0,1,t.punch);e.rotation.set(-a.parallax.y*.028-a.pitch*.55-n.pitch+Math.sin(i*.31)*.0025,a.parallax.x*.052+a.yaw+Math.sin(i*.23)*.003,0),_>.001&&(a.ray.setFromCamera(t.pointer.x>5?a.center:t.pointer,e),e.position.addScaledVector(a.ray.ray.direction,a.zoomDistance*pt*_)),a.leanSpot&&(a.zoomDistance=E(a.zoomDistance,a.leanSpot.root.getWorldPosition(a.temp).distanceTo(a.home),.1));let v=50-st*_*(1-s);Math.abs(v-e.fov)>.01&&(e.fov=v,e.updateProjectionMatrix());let y=r.tv,b=r.program;if(s>0&&y){a.homeQ.copy(e.quaternion),r.tvHolder.updateMatrixWorld(!0),a.screenCenter.copy(y.center).applyMatrix4(y.root.matrixWorld),a.screenNormal.set(0,0,1).transformDirection(y.root.matrixWorld);let t=K*r.tvHolder.scale.x,n=Math.min(y.screenWidth*t/(2*q*e.aspect),y.screenHeight*t/(2*q))*mt;a.end.copy(a.screenCenter).addScaledVector(a.screenNormal,n),a.lookMatrix.lookAt(a.end,a.screenCenter,e.up),a.endQ.setFromRotationMatrix(a.lookMatrix);let i=F(0,1,s);e.position.lerpVectors(a.home,a.end,i),e.quaternion.slerpQuaternions(a.homeQ,a.endQ,i),b.fit=i*i,b.fitAspect=e.aspect}else b.fit&&=0}}var gt=84,_t=1.5,vt=40,yt=.08,bt=.62;function xt(e,t){return t.moon?`NIGHT`:e<.32?`DAY`:e<.47?`DUSK`:e<.82?`NIGHT`:`DAWN`}function St(e){let t=e,n=null,r=0;return{get time(){return t},get gliding(){return n!=null},advance(e){if(n!=null){let r=((n-t)%1+1)%1,i=e*_t;r<=i?(t=n,n=null):t=(t+i)%1}else r>0?r-=e:t=(t+e/gt)%1},glideTo(e){n=(e%1+1)%1,r=vt},toggleDayNight(){let e=!(t<.32||t>=.9);return n=e?yt:bt,r=vt,!e}}}var Ct=`
  varying vec3 vW;
  #ifdef MIRROR
  uniform mat4 textureMatrix;
  varying vec4 vP;
  #endif
  void main() {
    vW = (modelMatrix * vec4(position, 1.)).xyz;
    #ifdef MIRROR
    vP = textureMatrix * vec4(position, 1.);
    #endif
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,wt=`
  ${D}
  uniform float uT, uNeon, uRefl, uMode, uHaze, uDim;
  uniform vec3 uA, uB, uH, uNC, uPC, uW1, uW2, uDimC;
  uniform vec4 uPool;
  varying vec3 vW;
  ${R}
  #ifdef MIRROR
  uniform sampler2D tDiffuse;
  varying vec4 vP;
  // a polished floor, not a mirror: nine taps soften what it shows
  ${Ie}
  #endif

  // Mode 0: an anti-aliased checker in world space, thin grid lines that turn neon at night.
  vec3 checker(vec2 w, float pool, out float gloss) {
    vec2 grid = w / 3.2;
    vec2 pixel = max(fwidth(grid), vec2(1e-4));
    vec2 tri = abs(fract(grid * .5) - .5) * 2.;
    vec2 squares = smoothstep(.5 - pixel, .5 + pixel, tri);
    float check = squares.x + squares.y - 2. * squares.x * squares.y;
    float far = clamp(max(pixel.x, pixel.y) * 1.7, 0., 1.);
    check = mix(check, .5, far);
    vec3 c = mix(uA, uB, check);
    c *= 1. + (hash(floor(grid)) - .5) * .08 * (1. - far); // no two tiles exactly alike
    vec2 edge = .5 - abs(fract(grid) - .5);
    float seam = min(edge.x, edge.y);
    c *= 1. - (1. - smoothstep(0., .05, seam)) * .14 * (1. - far); // soft bevel beside every seam
    float line = 1. - smoothstep(0., .011 + max(pixel.x, pixel.y), seam);
    c = mix(c, mix(uB * 1.5, uNC * 1.8, uNeon), line * (.3 + .7 * uNeon) * (1. - far));
    c += uPC * pool * (.3 + .7 * check);
    gloss = 1. - check * .22;
    return c;
  }

  // Mode 1: a meadow, slow bands of light as wind over grass; blades and their tips near the lens.
  vec3 meadow(vec2 w, float d, float pool) {
    float bands = valueNoise(w * .045) * .58 + valueNoise(w * .13 + 7.) * .3 + valueNoise(w * .5) * .12;
    vec3 c = mix(uA, uB, smoothstep(.2, .8, bands));
    float fade = exp(-d * .045);
    float blades = valueNoise(w * vec2(15., 3.4)) * valueNoise(w * vec2(3.4, 15.) + 5.);
    c *= 1. + (blades - .25) * .75 * fade;
    float tip = smoothstep(.25, .7, valueNoise(w * 27.)) * valueNoise(w * 63. + 2.);
    c += uB * tip * .55 * exp(-d * .075); // the tips catch the sun, near the lens
    vec3 V = normalize(cameraPosition - vW);
    c = mix(c, uB * 1.2 + vec3(.07, .09, .03), pow(1. - max(V.y, 0.), 3.) * .38); // seen along the ground it shines
    c += uPC * pool * .25 * c;
    return c;
  }

  // Mode 2: water over small tiles in three blues, light crawling over them, a glitter.
  vec3 water(vec2 w, float pool) {
    vec2 grid = w / 1.5;
    vec2 edge = abs(fract(grid) - .5);
    float grout = smoothstep(.455, .5, max(edge.x, edge.y));
    float tile = hash(floor(grid));
    vec3 bottom = mix(uW1 * .62, mix(uW1, uW2, .55), tile);
    bottom = mix(bottom, uW2 * 1.05, grout * .6);
    float tt = uT * .55;
    vec2 q = w * .85 + vec2(sin(w.y * 1.25 + tt), cos(w.x * 1.05 - tt)) * .62;
    float ca = pow(.5 + .5 * sin(q.x * 2.3 + tt) * sin(q.y * 2.1 - tt * 1.3), 3.)
      + pow(.5 + .5 * sin((q.x + q.y) * 1.7 - tt) * sin((q.x - q.y) * 1.9 + tt * .7), 3.);
    float far = clamp(max(fwidth(grid.x), fwidth(grid.y)) * 1.4, 0., 1.);
    vec3 c = mix(bottom, mix(uW1, uW2, .4), far) * (.78 + ca * .6 * (1. - far * .7));
    float sparkle = valueNoise(w * 6. + vec2(uT * 1.3, -uT * .9)) * valueNoise(w * 9.5 - vec2(uT * .8, uT * 1.2) + 4.);
    c += vec3(1.) * smoothstep(.62, .7, sparkle) * (.5 + .5 * uRefl) * (1. - far);
    c += uPC * pool * .18;
    return c;
  }

  void main() {
    vec2 w = vW.xz;
    float d = length(w - cameraPosition.xz);
    // the pool of light the scene stands in
    float fromPool = length(w - uPool.xy) / uPool.z;
    float pool = uPool.w * exp(-fromPool * fromPool * 1.5);
    float gloss = 1.;
    vec3 c;
    if (uMode < .5) {
      c = checker(w, pool, gloss);
    } else if (uMode < 1.5) {
      c = meadow(w, d, pool);
      gloss = 0.;
    } else {
      c = water(w, pool);
    }
    #ifdef MIRROR
    vec3 V = normalize(cameraPosition - vW);
    float fresnel = pow(1. - max(V.y, 0.), 2.2);
    vec4 mirrorPoint = vP;
    if (uMode > 1.5) {
      // the water is never quite still
      vec2 stir = vec2(valueNoise(w * .9 + uT * .5), valueNoise(w * .9 - uT * .4 + 9.)) - .5;
      mirrorPoint.xy += stir * .06 * mirrorPoint.w;
    }
    vec3 mirrored = softReflection(tDiffuse, mirrorPoint, .0026);
    c = mix(c, mirrored, clamp(uRefl * (.36 + .6 * fresnel) * gloss, 0., .92));
    #endif
    c = mix(c, uH, 1. - exp(-d * d * uHaze));
    // seen in the chrome the ground is a mid mauve, not green (uDim, only while the environment is captured)
    c = mix(c, uDimC * (.8 + .4 * dot(c, vec3(.3, .59, .11))), uDim * .86);
    // the drawn styles reach the ground too
    ${A}
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,Tt=320,Et=220,Dt=-78;function Ot(){return{uT:{value:0},uA:{value:I(0)},uB:{value:I(0)},uH:{value:I(0)},uNeon:{value:0},uNC:{value:I(`#ff2fb3`)},uRefl:{value:.8},uMode:{value:0},uHaze:{value:16e-5},uDim:{value:0},uDimC:{value:I(0)},uPC:{value:I(0)},uW1:{value:I(`#1466e8`)},uW2:{value:I(`#8fdcff`)},...k(),uPool:{value:new b(0,-5,16,0)}}}function kt(e,t){let n=new s(new v(Tt,Et),new x({uniforms:Ot(),vertexShader:Ct,fragmentShader:wt,extensions:{derivatives:!0}}));n.rotation.x=-Math.PI/2,n.position.set(0,0,Dt),e.scene.add(n);let r={plain:n,mirror:null,mirrorOn:!1,uniforms:[n.material.uniforms]};function i(){try{let n=new fe(new v(Tt,Et),{textureWidth:Math.min(1600,Math.round(e.w*e.dpr*.75)),textureHeight:Math.min(900,Math.round(e.h*e.dpr*.75)),clipBias:.002,shader:{uniforms:Object.assign({color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},Ot()),vertexShader:`#define MIRROR
`+Ct,fragmentShader:`#define MIRROR
`+wt}});n.rotation.x=-Math.PI/2,n.position.set(0,0,Dt),e.scene.add(n),r.mirror=n,r.uniforms.push(n.material.uniforms),t()}catch{r.mirror=null}}function a(e){e&&!r.mirror&&i(),r.mirrorOn=!!(e&&r.mirror),r.mirror&&(r.mirror.visible=r.mirrorOn),n.visible=!r.mirrorOn}return a(w.state.mirror),w.on(`mirror`,a),r.update=(e,t,n)=>{let i=r.mirror&&r.mirror.material.uniforms;for(let a of r.uniforms)a.uT.value=e,a.uNeon.value=t.neon,a.uNC.value.copy(n.neonColor),a.uA.value.copy(t.groundDeep),a.uB.value.copy(t.groundLit),a.uH.value.copy(t.horizon),a.uRefl.value=w.state.toon?.25:.8,a.uMode.value=a===i&&n.wmode!=null?n.wmode:n.mode,a.uW1.value.copy(t.mid).lerp(t.top,.25),a.uW2.value.copy(t.low).lerp(t.mid,.2),a.uHaze.value=n.mode?18e-6:16e-5,a.uPC.value.copy(t.poolColor),a.uPool.value.w=t.pool},r.setPool=(e,t,n)=>{for(let i of r.uniforms)i.uPool.value.set(e,t,n,0)},r}var At=1;function J(e,t,n){return N(e,t,r=>{let i=r.createImageData(e,t),a=i.data;for(let r=0;r<t;r++)for(let i=0;i<e;i++){let o=(r*e+i)*4;a[o]=a[o+1]=a[o+2]=255,a[o+3]=255*P(n((i+.5)/e*2-1,(r+.5)/t*2-1),0,1)}r.putImageData(i,0,0)}).texture}function jt(){return{glow:J(128,128,(e,t)=>{let n=Math.hypot(e,t);return(Math.exp(-n*n*10)*.85+Math.exp(-n*4.2)*.32)*(1-F(.8,1,n))}),ring:J(128,128,(e,t)=>{let n=Math.hypot(e,t);return Math.exp(-(((n-.8)/.055)**2))*.85+Math.exp(-(((n-.78)/.2)**2))*.1}),disc:J(64,64,(e,t)=>{let n=Math.hypot(e,t);return(1-F(.72,.98,n))*(.34+.3*n*n)}),hex:J(64,64,(e,t)=>{let n=Math.abs(e),r=Math.abs(t),i=Math.max(r,n*.866+r*.5);return(1-F(.82,.9,i))*(.26+.5*F(.25,.88,i))}),streak:J(256,32,(e,t)=>(Math.exp(-Math.abs(e)*2.6)*(1-Math.abs(e))*.8+Math.exp(-e*e*40)*.35)*Math.exp(-t*t*3.2)*(1-F(.7,1,Math.abs(t))))}}var Mt=[[`glow`,.7,.7,0,`#ffcdec`,.46,!0],[`glow`,.17,.17,0,`#ffffff`,.62,!0],[`streak`,1.2,.085,0,`#ffc2e8`,.3,!0],[`streak`,.8,.045,0,`#c2d4ff`,.2,!0],[`hex`,.056,.056,.36,`#ff8fd2`,.2],[`disc`,.03,.03,.58,`#a4c0ff`,.26],[`ring`,.21,.21,.84,`#ffcaee`,.13],[`ring`,.192,.192,.84,`#a8c2ff`,.09],[`hex`,.044,.044,1.24,`#a8f2c0`,.14],[`disc`,.085,.085,1.5,`#ff86cc`,.09],[`ring`,.4,.4,1.92,`#ffb6e2`,.055]],Y=new C;function Nt(e,t,n){let i=jt(),a=new m;e.add(a),t.layers.enable(At);let o=Mt.map(([e,t,n,r,o,s,c])=>{let l=new oe(new pe({map:i[e],color:o,blending:2,transparent:!0,depthTest:!!c,depthWrite:!1,toneMapped:!1,fog:!1,opacity:0}));return l.renderOrder=c?-8:16,l.layers.set(At),l.raycast=()=>{},l.frustumCulled=!1,a.add(l),{sprite:l,width:t,height:n,along:r,strength:s,distance:c?90:1,kind:e}}),s=0;function c(e,i,c,l,u){let d=(1-u)*F(.3,.44,l)*(1-P(c*2.6,0,1))*(De.n.value>.5?0:1)*(w.state.toon?.5:1);if(s+=(d-s)*(1-Math.exp(-i*3)),s<.004){a.visible=!1;return}let f=n.uniforms.uSun.value;t.updateMatrixWorld(),Y.set(n.card.position.x+(f.x-.5)*420,n.card.position.y+(f.y-.5)*170,n.card.position.z).project(t);let p=Y.x,m=Y.y,h=Y.z>1?0:1-F(1.02,1.5,Math.max(Math.abs(p),Math.abs(m))),g=1-F(.25,1.4,Math.hypot(p,m)),_=s*h*(.84+.32*g)*(.96+.04*Math.sin(e*1.7));if(_<.004){a.visible=!1;return}a.visible=!0,a.position.copy(t.position),a.quaternion.copy(t.quaternion);let v=Math.tan(r.degToRad(t.fov*.5)),y=v*t.aspect;for(let e of o){let n=1-e.along;e.sprite.position.set(p*n*y*e.distance,m*n*v*e.distance,-e.distance),e.sprite.scale.set(e.width*2*v*e.distance,e.height*2*v*e.distance,1),e.sprite.material.opacity=e.strength*_,e.kind===`streak`&&(e.sprite.material.rotation=p*.035-t.rotation.z)}}return{update:c}}var Pt=.985,Ft=.5,It=.02;function Lt({floor:e,meadow:t,sky:n},{palette:r,mirrorBlend:i,grassOn:a}){let o=r.mode===1,s=t.loaded&&o;e.mirror&&(e.mirror.visible=e.mirrorOn),e.plain.visible=!e.mirrorOn&&!(s&&i<It),t.plate.visible=s&&i<Pt,t.blades.visible=o&&!e.mirrorOn&&i<Ft&&a,n.hills.visible=o&&i<Ft&&!s}var Rt=103,zt=885,Bt=new ue(`#ffffff`);function Vt(e){let t=w.Logo.polys(e,5),n=e=>e.map(e=>new S(e[0]-Rt,zt-e[1])),r=new te(n(t[0]));for(let e=1;e<t.length;e++)r.holes.push(new o(n(t[e])));return new _e(r,{depth:84,bevelEnabled:!0,bevelThickness:7,bevelSize:4.5,bevelSegments:3,curveSegments:1})}function Ht(e,t,n,r){let i=new m,a=[],o=ke({color:2059263,roughness:.13,metalness:.92,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.55});return w.Logo.order.forEach((e,t)=>{let n=Vt(w.LOGO.parts[e]);n.computeBoundingBox();let r=n.boundingBox.getCenter(new C);n.translate(-r.x,-r.y,-r.z);let c=new s(n,o);c.position.set(r.x,r.y,0),a.push({mesh:c,baseX:r.x,baseY:r.y,push:0,pushVelocity:0,turn:0,turnVelocity:0,swell:0,swellVelocity:0,drop:0,phase:t*.7}),i.add(c)}),t.add(i),M(e,i),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Me(`title`).then(t=>{let s=t.meta.s||.01,c=Pe(t,{coat:.8,lit:n,surface:`gloss`,grain:s}).base;c.envMapIntensity=1.95,c.roughness=.085,c.metalness=.95,c.clearcoat=1,c.clearcoatRoughness=.02;let l=1/s,u=w.state.toon;u&&Oe(e,!1),(t.meta.order||w.Logo.order).forEach((e,n)=>{let r=t.parts.find(t=>t.objectName===`L_`+e),i=a[n];if(!r||!i)return;let o=r.geometry.clone();o.scale(l,l,l),o.computeBoundingSphere(),o.computeBoundingBox(),i.mesh.clear(),delete i.mesh.userData.inkMesh,delete i.mesh.userData.selMesh,i.mesh.geometry.dispose(),i.mesh.geometry=o,i.mesh.material=c});let d=L(`title`,.62);d&&(d.scale.setScalar(l),d.position.multiplyScalar(l),i.add(d)),o.dispose(),o=c,u&&Oe(e,!0),r()}).catch(e=>console.warn(`[onki3d] title`,e)),{group:i,letters:a,raise(){for(let e of a)e.drop=1},setColors(e,t){o.color.copy(e.titleFace).lerp(Bt,.07),o.emissive.copy(e.titleFace).multiplyScalar(e.neon*(t.moon?.22:.55)),o.userData.toon.color.copy(e.titleFace),o.userData.toon.emissive.copy(e.titleFace).multiplyScalar(e.neon*.4)},update(e,t,n,r){for(let r=0;r<a.length;r++){let i=a[r];if(n>=0&&i.drop>0){let e=n-.25-r*.07;e>0&&(i.drop=Math.max(0,1-e/.55))}let o=i.drop,s=o>0?o*o*2400:0;i.pushVelocity+=(-90*i.push-9*i.pushVelocity)*t,i.push+=i.pushVelocity*t,i.turnVelocity+=(-70*i.turn-7*i.turnVelocity)*t,i.turn+=i.turnVelocity*t,i.swellVelocity+=(-120*i.swell-10*i.swellVelocity)*t,i.swell+=i.swellVelocity*t,i.mesh.position.set(i.baseX,i.baseY+Math.sin(e*1.3+i.phase)*5+s,i.push),i.mesh.rotation.set(Math.sin(e*.9+i.phase)*.03,i.turn+Math.sin(e*.7+i.phase)*.05,Math.sin(e*1.1+i.phase)*.012),i.mesh.scale.setScalar(1+i.swell*.05),i.mesh.visible=o<1}i.rotation.y+=(r-i.rotation.y)*.05}}}var Ut=.85,Wt=1.78,Gt=.6,Kt=1.1,qt=r.degToRad(25),Jt={wide:{pitch:0,cameraHeight:.43,titleHeight:.335,titleWidth:.245,titleLeft:.86,pool:{fromTvX:-4,fromTvZ:3,radius:19},hillCrest:5.4,hillX:8},phone:{pitch:.15,cameraHeight:.82,titleHeight:.26,titleWidth:.6,pool:{fromTvX:0,fromTvZ:6,radius:14},hillCrest:3.4,hillX:30}},Yt=310,Xt=236,Zt=150,Qt=2.226,$t=-96,en=.13;function tn(e,t,n){let r=t<Ut,i=r?Jt.phone:Jt.wide;return e.mobile=r,e.aspect=t,e.aspectScale=r?1:P(t/Wt,Gt,Kt),e.pitch=i.pitch,e.pitchShift=Math.tan(e.pitch)/q,e.cameraY=i.cameraHeight*n,i}function nn(e,t,n,r,i){let a=Math.min(t.titleHeight*2*i,t.titleWidth*2*r*737/793)/737;e.group.scale.setScalar(a);let o=n?-793*a/2:-r*t.titleLeft;e.group.position.set(o,.02,-2)}function rn(e,t,n,r){let i=t.cameraY/Math.tan(qt+t.pitch),a=e.bladeUniforms;if(a.uPx.value=2*q/Math.max(200,r),t.mobile){let e=Math.atan(q*n)*1.25+.05;a.uPiv.value.set(0,10),a.uP.value.set(-e,e,-(i+5.2),-(i-1.4))}else a.uPiv.value.set(0,-4),a.uP.value.set(-1.45,1.45,14-(i+5.4),14-(i-1.75))}function an(e,t,n,r){let i=n.mobile?Yt:Math.max(Xt,Zt*r),a=i/Qt,o=n.cameraY+t.hillCrest;e.plate.scale.set(i,a,1),e.plate.position.set(t.hillX,o-en*a,$t)}function on({app:e,camera:t,view:n,title:r,landmarks:i,meadow:a,floor:o},s,c){let l=s/c,u=q*12,d=u*l,f=tn(n,l,u);nn(r,f,n.mobile,d,u),i.layout(n,(e,n)=>e*q*(10-n)*t.aspect),rn(a,n,l,c*e.dpr);let p=i.tvPos,m=f.pool;o.setPool(p.x+m.fromTvX,p.z+m.fromTvZ,m.radius),an(a,f,n,l)}var sn=new ue(`#ffffff`),cn=new ue,ln=new C;function un(e){let n=e.scene,r=new ye(0xfff1dc,2.4);r.position.set(-10,16,12),r.target.position.set(2,0,-6),n.add(r,r.target);let i=new _(0xff2fb3,60,70,1.6);i.position.set(12,7,-12),n.add(i);let a=new ye(0xbfd0ff,0);a.position.set(-9,9,15),a.target.position.set(2,2,-6),n.add(a,a.target);let o=new t(0xffffff,4210784,0);n.add(o);let c=new _(0xcfe0ff,0,30,1.7);n.add(c);let l={sun:r,rim:i,front:a,fill:o,tvGlow:c,shade:null,shadows:!1,sunDirection:new C};if(!T){e.renderer.shadowMap.enabled=!0,e.renderer.shadowMap.type=1,e.renderer.shadowMap.autoUpdate=!1,r.castShadow=!0,r.shadow.mapSize.set(1024,1024);let t=r.shadow.camera;t.left=-24,t.right=24,t.top=20,t.bottom=-16,t.near=1,t.far=90,t.updateProjectionMatrix(),r.shadow.bias=-5e-4,r.shadow.normalBias=.04,r.shadow.radius=7;let i=new s(new v(120,90),new he({opacity:.3,transparent:!0,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(0,.015,-14),i.receiveShadow=!0,i.renderOrder=1,n.add(i),l.shade=i,l.shadows=!0}return l.updateSunDirection=()=>l.sunDirection.copy(r.position).sub(r.target.position).normalize(),l.setColors=(e,t,n)=>{let s=w.state.toon;r.color.copy(e.sun),r.intensity=e.key*(s?1.1:.6),n.key.value.copy(e.sun).lerp(sn,.55).multiplyScalar(e.front*.5),cn.copy(t.neonColor).multiplyScalar(2.2),n.rim.value.copy(e.sun).multiplyScalar(e.key*.62).lerp(cn,e.neon*.7),n.rim2.value.copy(e.mid).lerp(sn,.3).multiplyScalar(.8+e.neon*1.2),n.fill.value.copy(e.groundLit).lerp(e.poolColor,.35).multiplyScalar(.9+e.pool*1),i.color.copy(t.neonColor),i.intensity=50+e.neon*140,o.color.copy(e.mid).lerp(sn,.55),o.groundColor.copy(e.groundLit).lerp(e.poolColor,.3),o.intensity=e.fill*(s?.4:1),a.color.copy(e.sun).lerp(sn,.5),a.intensity=e.front*(s?.7:.42)},l.updateTvGlow=(e,t,n)=>{n&&(c.position.copy(n.center).applyMatrix4(n.root.matrixWorld),ln.set(0,0,1).transformDirection(n.root.matrixWorld),c.position.addScaledVector(ln,2.6),c.intensity=(8+t.neon*40)*n.power*(.92+.08*Math.sin(e*13)))},l.placeSun=(e,t)=>{let n=E(12.5,3.4,F(.2,.46,e))*(1-t)+13*t;r.position.set(E(-13,11,t),n,E(-15,-17,t))},l}var dn=`
  uniform vec3 uGA, uGB;
  uniform float uDay;

  vec3 sward(float l) {
    vec3 soil = uGA * .3 + vec3(.006, .004, 0.);
    vec3 middle = mix(uGA, uGB, .45);
    vec3 tip = uGB * 1.5 + vec3(.07, .05, .06) * uDay;
    vec3 c = mix(soil, uGA, smoothstep(0., .2, l));
    c = mix(c, middle, smoothstep(.15, .5, l));
    c = mix(c, uGB, smoothstep(.42, .78, l));
    return mix(c, tip, smoothstep(.75, 1., l));
  }

  ${R}`,fn=`
  varying vec2 vUv;
  void main() {
    vUv = vec2(uv.x * 3. - 1., uv.y);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,pn=`
  ${D}
  uniform sampler2D tMap;
  uniform vec3 uHz;
  uniform float uA, uT;
  varying vec2 vUv;
  ${dn}
  void main() {
    float y = vUv.y;
    float near = 1. - smoothstep(0., .64, y);
    float dz = 1. / max(.74 - y, .08);
    vec2 ground = vec2((vUv.x - .5) * dz, dz); // where on the ground this is (the slope seen at a slant)
    // wind: gusts roll across from the left; where one passes the picture is pulled sideways a little
    float gustPhase = ground.x * 1.7 + ground.y * .9 - uT * 1.05;
    float gust = smoothstep(.35, 1., sin(gustPhase) * .5 + .5) * (.55 + .45 * sin(gustPhase * .37 + uT * .21));
    float sway = .5 + .5 * sin(vUv.x * 9. - uT * .62 + sin(y * 7. + uT * .3) * 1.2);
    float shiver = sin(vUv.x * 74. + y * 46. - uT * 2.5) * .001 + sin(vUv.x * 23. - uT * 1.35) * .0017;
    vec2 uv = vUv;
    uv.x += shiver * (.3 + .7 * sway) * (.35 + .65 * near) + gust * .0022 * near;
    vec4 t = texture2D(tMap, uv);
    float a = t.a * uA;
    if (a < .004) discard;
    float l = clamp((dot(t.rgb, vec3(.3, .59, .11)) - .1) / .3, 0., 1.);
    vec3 c = mix(sward(l), t.rgb, .06 * uDay);
    c *= mix(.76, 1.1, smoothstep(.15, .6, y)); // crest in the sun, foot in the shade
    // cloud shadows
    vec2 cloudPoint = ground * vec2(.9, .55) + vec2(-uT * .018, uT * .006);
    float cloud = valueNoise(cloudPoint) * .65 + valueNoise(cloudPoint * 2.3 + 7.) * .35;
    c *= 1. - smoothstep(.52, .8, cloud) * .24 * uDay;
    c += (uGB * 1.5 + .06) * gust * smoothstep(.4, .9, l) * .2 * uDay; // a gust: lit sides flash
    c = mix(c, uHz, smoothstep(.46, .66, y) * .16 + .012); // the air
    ${A}
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * a, a);
  }`,mn=`
  uniform float uT, uWk, uPx;
  uniform vec2 uPiv;
  uniform vec4 uP;
  attribute vec4 aRoot, aShape;
  varying float vH, vS, vK, vT;
  void main() {
    // the root: on a ring round the pivot (angle and radius between the limits in uP), jittered
    float angle = mix(uP.x, uP.y, aRoot.x);
    float radius = mix(uP.z, uP.w, aRoot.y);
    vec3 root = vec3(uPiv.x + radius * sin(angle) + aRoot.z, 0., uPiv.y + radius * cos(angle) + aRoot.w);
    float h = position.y; // 0 at the root, 1 at the tip
    float height = aShape.x;
    float seed = aShape.w;
    float gustPhase = root.x * .38 + root.z * .22 - uT * 1.15;
    float gust = smoothstep(.15, 1., sin(gustPhase) * .5 + .5) * (.55 + .45 * sin(gustPhase * .43 + uT * .19));
    float flutter = sin(uT * 2.3 + seed * 37.) * .5 + .5;
    vec2 lean = normalize(vec2(sin(aShape.z), cos(aShape.z)) + vec2(1.3 * gust * uWk, 0.));
    vec2 across = vec2(lean.y, -lean.x);
    float bend = .28 + seed * .3 + (gust * .42 + flutter * .06) * uWk;
    float curve = h * h;
    float width = max(aShape.y * (1. - pow(h, 1.5)), uPx * distance(root, cameraPosition) * 1.3 * (1. - h * .7));
    float reach = bend * curve * height;
    vec3 p = root + vec3(lean.x * reach, h * height * (1. - .38 * bend * curve), lean.y * reach);
    p += vec3(across.x, 0., across.y) * position.x * width * .5;
    vH = h;
    vS = position.x;
    vK = .8 + .35 * fract(seed * 7.31) + gust * .3 * uWk;
    vT = fract(seed * 3.71) * .55;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  }`,hn=`
  ${D}
  varying float vH, vS, vK, vT;
  ${dn}
  void main() {
    vec3 tint = mix(vec3(1.), vec3(.8, 1., 1.18), vT); // some blades bluer
    vec3 c = sward(.12 + .88 * vH) * vK * (.84 + .3 * (1. - abs(vS))) * tint;
    ${A}
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,X=T?760:2400;function gn(){let e=new le,t=[];for(let e of[0,.34,.6,.82])t.push(-1,e,0,1,e,0);t.push(0,1,0),e.setAttribute(`position`,new f(t,3)),e.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6,6,7,8]);let n=new Float32Array(X*4),r=new Float32Array(X*4),i=91,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<X;){let t=a(),i=a()**.62,o=4+(a()*6|0),s=1.15+(a()-.5)*2;for(let c=0;c<o&&e<X;c++,e++){let l=e*4;n[l]=t,n[l+1]=i,n[l+2]=(a()-.5)*.22,n[l+3]=(a()-.5)*.16;let u=a()<.12?1.38:1,d=a()<.15?1.5:1;r[l]=(.4+.48*a())*(.72+.5*i)*u,r[l+1]=(.026+.03*a())*d,r[l+2]=s+(c-o/2)*.3+(a()-.5)*.45,r[l+3]=a()}}return e.setAttribute(`aRoot`,new l(n,4)),e.setAttribute(`aShape`,new l(r,4)),e.instanceCount=X,e}function _n(e,t,n){let r={tMap:{value:null},uA:{value:1},uT:{value:0},uGA:{value:t.groundDeep},uGB:{value:t.groundLit},uHz:{value:t.low},uDay:{value:1},...k()},i=new s(new v(3,1),new x({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:r,vertexShader:fn,fragmentShader:pn}));i.renderOrder=-9,i.visible=!1,i.raycast=()=>{},i.frustumCulled=!1,e.add(i);let a={plate:i,uniforms:r,loaded:!1,blades:null,bladeUniforms:null};new de().load(xe(`media/meadow-hill.webp`),e=>{e.colorSpace=me,e.wrapS=h,e.anisotropy=4,r.tMap.value=e,a.loaded=!0,n()},void 0,()=>{}),a.bladeUniforms={uT:r.uT,uWk:{value:1},uPx:{value:.001},uPiv:{value:new S(0,-4)},uP:{value:new b(-1.45,1.45,3.4,10.6)},uGA:r.uGA,uGB:r.uGB,uDay:r.uDay,...k()};let o=new s(gn(),new x({side:2,uniforms:a.bladeUniforms,vertexShader:mn,fragmentShader:hn}));return o.frustumCulled=!1,o.raycast=()=>{},o.visible=!1,e.add(o),a.blades=o,a}var vn={dream:{mode:1,wmode:0,moon:0,clouds:1,rainbow:1,top:[`#0820b0`,`#3b2a9c`,`#020618`,`#2a52dc`],mid:[`#1f5fe8`,`#ff86b4`,`#0a1854`,`#8fb6ff`],low:[`#c4e2ff`,`#ffcce6`,`#20408a`,`#ffe2f0`],groundDeep:[`#0a5a12`,`#1c5a3a`,`#05241a`,`#0c6418`],groundLit:[`#1cb920`,`#58b47e`,`#14583a`,`#30c430`],horizon:[`#c2eca4`,`#f4d2ec`,`#16345a`,`#caf0b2`],haze:[`#ffa8dc`,`#ff94cc`,`#4a2c98`,`#ffc0e4`],titleFace:[`#ff3fb0`,`#ff6aa8`,`#ff8ae0`,`#ff5cbc`],orb:[`#fffaf8`,`#ffb4d4`,`#e6ecff`,`#fff0f6`],sun:[`#fff6fb`,`#ffb8d8`,`#9ab0ff`,`#ffeef6`],poolColor:[`#e6ffe0`,`#ffb6dc`,`#7cc8ff`,`#eaffe6`],neon:[0,.1,.7,.1],star:[0,.12,1,.08],bloom:[.36,.42,.62,.38],key:[2.9,2,.8,1.9],fill:[.2,.24,.6,.26],front:[1.9,1.5,.9,1.5],shade:[.4,.38,.26,.38],pool:[.16,.14,.3,.14],gridColor:`#7cd8ff`,crt:[.2,0,.004,.032,.1],alt:{clouds:.55,rainbow:0,big:1,top:[`#ff8fd2`,`#8a5ce0`,`#12063c`,`#ffa8dc`],mid:[`#ffbfe4`,`#ff8fc0`,`#3a1a80`,`#ffd0ea`],low:[`#fff2fa`,`#ffd0e8`,`#7a3ab0`,`#fff4f8`],groundDeep:[`#10a2b6`,`#2a62b8`,`#0a1656`,`#16acbe`],groundLit:[`#ff8cca`,`#ff9cc8`,`#b450d2`,`#ff9cd2`],horizon:[`#ffe2f2`,`#ffc6e0`,`#5a2a90`,`#ffe8f2`],haze:[`#ffd8f0`,`#ffb8de`,`#6a3ab0`,`#ffe0f2`],titleFace:[`#2f7dff`,`#7a5cff`,`#4fd8ff`,`#3f8bff`],orb:[`#fff4fb`,`#ffb0d4`,`#f0e6ff`,`#fff0f6`],sun:[`#fff0f8`,`#ffbcd8`,`#b8a8ff`,`#ffe8f0`],poolColor:[`#ffd0f0`,`#ffb0d8`,`#ff5cd8`,`#ffd8f0`],neon:[.18,.3,1,.25],star:[0,.2,1,.1],bloom:[.42,.46,.64,.42],key:[2.5,1.9,.8,1.9],fill:[.22,.24,.6,.26],front:[1.9,1.5,.9,1.5],shade:[.36,.34,.26,.34],pool:[.3,.3,.5,.3],gridColor:`#ff5cc8`,crt:[.3,.018,.004,.036,.1]}},noir:{mode:0,moon:1,clouds:.22,rainbow:0,top:[`#01020a`,`#06040a`,`#000002`,`#03040e`],mid:[`#0a1030`,`#260c16`,`#04040e`,`#101838`],low:[`#3a1e40`,`#b23a26`,`#170b1c`,`#4a4a66`],groundDeep:[`#03030a`,`#070406`,`#010102`,`#04050b`],groundLit:[`#0d1028`,`#1c0d12`,`#07070f`,`#12162a`],horizon:[`#241630`,`#6a2418`,`#0e0812`,`#2a2c40`],haze:[`#2a1834`,`#5a1a2c`,`#120a1a`,`#2a2238`],titleFace:[`#f2ead8`,`#f2ead8`,`#ff3b30`,`#f2ead8`],orb:[`#f2ead8`,`#ff6a4a`,`#f2ead8`,`#f2ead8`],sun:[`#cfd8ff`,`#ffb8a0`,`#aab6ff`,`#dcd8ea`],poolColor:[`#6a74ff`,`#ff5a3a`,`#ff3b30`,`#8a90c8`],neon:[.78,.62,1,.66],star:[.9,.5,1,.6],bloom:[.32,.28,.46,.28],key:[1.7,1.4,1.1,1.5],fill:[.62,.54,.46,.6],front:[1.3,1.15,1,1.25],shade:[.5,.48,.4,.5],pool:[.26,.24,.34,.24],gridColor:`#4ab4ff`,crt:[.22,0,.004,.03,.12]},gum:{mode:1,wmode:0,moon:0,clouds:1,rainbow:1,top:[`#0a3ed8`,`#3848c8`,`#03061a`,`#2f6ae8`],mid:[`#3a8cff`,`#ff9ac8`,`#0a1444`,`#8fc4ff`],low:[`#d4ecff`,`#ffd2ea`,`#1f3670`,`#eaf7ff`],groundDeep:[`#0b6416`,`#205c3a`,`#082614`,`#0e6a1a`],groundLit:[`#22c428`,`#5cb880`,`#1a5a2c`,`#34cc34`],horizon:[`#b9ea8e`,`#f2d6ec`,`#14304a`,`#c8f0a4`],haze:[`#ffb4e0`,`#ffa0d2`,`#3a3a8a`,`#ffc8e8`],titleFace:[`#ff2f8a`,`#ff2f8a`,`#ff8ae0`,`#ff2f8a`],orb:[`#fffaf6`,`#ffb4d2`,`#e6ecff`,`#fff0f6`],sun:[`#fff6fb`,`#ffb8d6`,`#9ab0ff`,`#ffeef6`],poolColor:[`#e6ffe0`,`#ffb6dc`,`#7cff5a`,`#eaffe6`],neon:[0,.1,.8,.1],star:[0,.1,1,.08],bloom:[.05,.11,.36,.09],key:[2.8,1.9,.7,1.8],fill:[.05,.14,.55,.16],front:[1.9,1.5,.85,1.5],shade:[.5,.44,.28,.44],pool:[.16,.14,.3,.14],gridColor:`#7cff5a`,crt:[.2,0,.004,.03,.08]}},yn=[`top`,`mid`,`low`,`groundDeep`,`groundLit`,`horizon`,`haze`,`titleFace`,`orb`,`sun`,`poolColor`],bn=[`neon`,`star`,`bloom`,`key`,`fill`,`front`,`shade`,`pool`];function xn(e){for(let t of yn)e[t]&&(e[t]=e[t].map(I));return e.gridColor&&(e.neonColor=I(e.gridColor)),e}var Sn={};for(let e in vn)Sn[e]=xn(vn[e]),vn[e].alt&&xn(vn[e].alt);function Cn(){let e={neon:0,star:0,bloom:.3,key:2,fill:0,front:1,shade:.3,pool:0};for(let t of yn)e[t]=I(0);return e}function wn(e,t){return e<.3?Z(t,0,0,0):e<.42?Z(t,0,1,F(.3,.42,e)):e<.52?Z(t,1,2,F(.42,.52,e)):e<.8?Z(t,2,2,0):e<.9?Z(t,2,3,F(.8,.9,e)):Z(t,3,0,F(.9,1,e))}function Z(e,t,n,r){return e.from=t,e.to=n,e.blend=r,e}var Tn={from:0,to:0,blend:0},En=I(0);function Dn(e,t,n,r){let{from:i,to:a,blend:o}=wn(n,Tn);for(let n of yn)e[n].copy(t[n][i]).lerp(t[n][a],o);for(let n of bn)e[n]=E(t[n][i],t[n][a],o);let s=t.alt;if(!(!s||r<=.002)){for(let t of yn)s[t]&&e[t].lerp(En.copy(s[t][i]).lerp(s[t][a],o),r);for(let t of bn)s[t]&&(e[t]=E(e[t],E(s[t][i],s[t][a],o),r))}}var On=T?240:560,kn=`
  uniform float uG, uPx;
  uniform vec3 uTg;
  attribute vec4 aD; // start of its flight (share of the dive), size, colour index, turn
  varying vec3 vC;
  varying float vA;

  // the palette, by colour index: blue, pink, green or white
  vec3 pixelColor(float index) {
    if (index < 1.) return vec3(.16, .42, 1.);
    if (index < 2.) return vec3(1., .27, .72);
    if (index < 3.) return vec3(.5, .92, .2);
    return vec3(1.);
  }

  void main() {
    float k = clamp((uG - aD.x) / .45, 0., 1.); // how far through its flight
    float e = k * k * (3. - 2. * k);
    vec3 p = mix(position, uTg, e);
    vec3 d = p - uTg;
    float angle = e * 2.6 * aD.w;
    float cs = cos(angle);
    float sn = sin(angle);
    p = uTg + vec3(d.x * cs - d.y * sn, d.x * sn + d.y * cs, d.z);
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uPx * .11 * aD.y * (1. - e * .8) / max(-mv.z, .5), 1., 22.);
    vA = smoothstep(0., .1, k) * (1. - smoothstep(.86, 1., k));
    vC = pixelColor(aD.z);
  }`,An=`
  varying vec3 vC;
  varying float vA;
  void main() {
    vec2 q = abs(gl_PointCoord - .5);
    float m = max(q.x, q.y);
    if (m > .5 || vA < .01) discard;
    gl_FragColor = vec4(mix(vC, vC * .5, step(.36, m)), vA);
  }`;function jn(e){let t=new Float32Array(On*3),n=new Float32Array(On*4);for(let e=0;e<On;e++){let r=Math.random()*6.283,i=3+Math.random()*15;t[e*3]=Math.cos(r)*i*1.25,t[e*3+1]=1.5+Math.sin(r)*i*.62,t[e*3+2]=-9+Math.random()*13,n[e*4]=Math.random()*.42,n[e*4+1]=.5+Math.random()*1.1,n[e*4+2]=Math.floor(Math.random()*4),n[e*4+3]=Math.random()*2-1}let r=new ne;r.setAttribute(`position`,new ge(t,3)),r.setAttribute(`aD`,new ge(n,4));let i={uG:{value:0},uPx:{value:600},uTg:{value:new C(0,1,0)}},a=new y(r,new x({uniforms:i,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,vertexShader:kn,fragmentShader:An}));return a.frustumCulled=!1,a.visible=!1,a.renderOrder=6,a.raycast=()=>{},e.add(a),{update(e,t,n){let r=!w.prefersReducedMotion&&e>.015&&e<.97;a.visible=r,r&&(i.uG.value=e,i.uPx.value=t,n&&(n.getWorldPosition(i.uTg.value),i.uTg.value.z+=.5))}}}var Mn=9;function Nn(e,t,n,r,i,o,s){let c=new ie,l=[],u=[],d=new a,f=new C(0,0,1),p=new C,m=o.letters,h=-1,g=0,_=0,v=0,y=(t,n)=>{je(e,t,n)&&w.Cursor.refresh()};function b(){c.setFromCamera(n.pointer,t),r.hot=null,r.hotObject=null;let e=1e9;for(let t of r.list){if(!t.root||!t.root.visible)continue;l.length=0;let n=c.intersectObject(t.root,!0,l)[0];n&&n.distance<e&&(e=n.distance,r.hot=t,r.hotObject=n.object)}u.length=0,i.collectPickables(u);for(let e of m)u.push(e.mesh);l.length=0;let a=c.intersectObjects(u,!1,l)[0];a&&a.distance<e&&(r.hot=null,r.hotObject=null);let o=s.tv;if(r.hot===s.tvSpot&&o){l.length=0;let e=c.intersectObjects(o.pickables,!1,l)[0];r.hotObject=e?e.object:null}let d=!r.hot&&a&&a.object.userData.win||null,f=-1;if(!r.hot&&a&&!d)for(let e=0;e<m.length;e++)m[e].mesh===a.object&&(f=e);if(f>=0&&f!==h&&(m[f].pushVelocity+=9,m[f].swellVelocity+=1),h=f,i.hover=d,r.hot!==n.selected&&(n.selected&&He(n.selected.root,!1),n.selected=r.hot,n.selected&&He(n.selected.root,!0)),r.hot){let e=r.hot.tag;if(r.hot===s.tvSpot&&o){let t=o.hit(r.hotObject);t&&t.kind!==`screen`&&(e=o.tag(t))}y(`hand`,e)}else d?y(`grab`,(d.clip&&d.clip.label?d.clip.label+` — `:``)+j.hero.windowCursor):y(`grab`,j.hero.skyCursor)}e.addEventListener(`pointermove`,t=>{Te(e,t,n.pointer),n.pointerIn=!0,n.orbiting&&(n.orbitYawTarget=P(n.orbitYawTarget+(t.clientX-_)*.0034,-.78,.78),n.orbitPitchTarget=P(n.orbitPitchTarget+(t.clientY-v)*.0018,-.1,.2)),(i.drag||n.orbiting)&&(g+=Math.abs(t.clientX-_)+Math.abs(t.clientY-v),_=t.clientX,v=t.clientY)}),e.addEventListener(`pointerleave`,()=>{n.pointerIn=!1,i.drag||n.pointer.set(Mn,Mn),n.selected&&(He(n.selected.root,!1),n.selected=null,r.hot=null)});let ee=t=>{try{e.setPointerCapture(t.pointerId)}catch{}};e.addEventListener(`pointerdown`,t=>{if(!t.button&&(Te(e,t,n.pointer),b(),!r.hot)){if(i.hover){let e=i.hover;i.drag=e,e.held=!0,g=0,_=t.clientX,v=t.clientY,ee(t),w.Cursor.lock(`grabbing`),d.set(f,-e.z)}else if(h>=0){let e=m[h];e.turnVelocity+=26,e.pushVelocity+=60,n.kick(.5)}else t.pointerType===`mouse`&&(w.state.reelGrow||0)<.05&&(n.orbiting=!0,g=0,_=t.clientX,v=t.clientY,ee(t),w.Cursor.lock(`grabbing`,j.hero.lookingAround))}});let te=()=>{n.orbiting&&(n.orbiting=!1,n.orbitHold=3.5,w.Cursor.unlock());let e=i.drag;e&&(e.held=!1,e.age=Math.min(e.age,e.life-4),i.drag=null,w.Cursor.unlock())};return e.addEventListener(`pointerup`,te),e.addEventListener(`pointercancel`,te),e.addEventListener(`click`,e=>{r.hot&&(w.state.reelGrow||0)<.3?(e.stopPropagation(),n.punch=1,r.hot.act(r.hotObject)):(g>8||h>=0)&&(e.stopPropagation(),g=0)},!0),{update(){n.pointerIn&&!i.drag&&b();let e=i.drag;e&&(c.setFromCamera(n.pointer,t),c.ray.intersectPlane(d,p)&&(e.velocityX=(p.x-e.targetX)*2,e.targetX=p.x,e.targetY=Math.max(e.width*.36,p.y)))}}}var Pn=45,Fn=34,In=2,Ln=5,Rn=2.5,zn=4;function Bn(e,t){let n=0,r=0,i=0,a=0,o=0,s=Ln,c=t.shadows;function l(){n++,n===1?e.setDPR(Math.max(1,e.dpr*.72)):n===2?w.state.mirror?w.setMirror(!1):s=0:n===3?(c=!1,t.sun.castShadow=!1,t.shade&&(t.shade.visible=!1),e.setDPR(Math.max(.8,e.dpr*.8))):(e.bloom.enabled=!1,e.setDPR(Math.max(.7,e.dpr*.85)))}function u(e){if(Ce.adapt===!1||n>=zn)return;if(w.state.covered||document.hidden){r=0,i=a=0;return}let t=e-r;if(r=e,t<=0||t>1e3||(s-=t/1e3)>0||(i+=t,a++,a<Pn))return;let c=i/a;i=a=0,o=c>Fn?o+1:0,o<In||(o=0,s=Rn,l())}return{check:u,pause(){r=0},get shadowsOn(){return c}}}var Vn=T?64:160,Hn=1,Un=5,Wn=8,Gn=.25,Kn=.46;function qn(e){return T?Wn:e?Hn:Un}function Jn(e,t,n){let{app:r,scene:i,world:a,sky:o,floor:s,meadow:c,lights:l,ladder:u,spots:d}=t;a.visible=!1,o.card.visible=!1,o.dome.visible=!0,s.plain.visible=!0,c.plate.visible=!1,c.blades.visible=!1,s.mirror&&(s.mirror.visible=!1),l.shade&&(l.shade.visible=!1);for(let e of d.labels)e.visible=!1;let f=s.plain.material.uniforms;f.uDim.value=+(n.palette.mode===1),f.uDimC.value.copy(n.current.haze).lerp(n.current.top,Gn).multiplyScalar(Kn),e.update(r.renderer,i),f.uDim.value=0,a.visible=!0,o.card.visible=!0,o.dome.visible=!1,Lt(t,n),l.shade&&(l.shade.visible=u.shadowsOn);for(let e of d.labels)e.visible=!0}function Yn(e){let t=new p(Vn,{type:n}),r=new se(.5,400,t);r.position.set(0,2.4,2),e.add(r),e.environment=t.texture;let i=0;return{markDirty(){i=0},update(e,t,n,a){e<=i||(i=e+qn(t),Jn(r,n,a))}}}var Xn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,Zn=`
  varying vec2 vUv;
  uniform float uT, uTc, uStar, uMk, uCl, uRb, uBig;
  uniform vec3 uTop, uMid, uLow, uOrb, uHz;
  uniform vec2 uSun, uMoon;
  uniform sampler2D tCl;
  ${D}
  ${Ve}

  // A four-point star: two thin crossed streaks (reach: the inverse of their length, sharpness: of their width).
  float fourPoints(vec2 d, float reach, float sharpness) {
    return pow(max(1. - abs(d.x) * reach, 0.), 3.) * exp(-abs(d.y) * sharpness)
      + pow(max(1. - abs(d.y) * reach, 0.), 3.) * exp(-abs(d.x) * sharpness);
  }

  void main() {
    float y = vUv.y + (hash(gl_FragCoord.xy) - .5) * .006; // a breath of dither: no banding
    // the part of the card that is ever seen runs from the horizon (v ~ .34) to v ~ .7
    vec3 c = mix(uLow, uMid, smoothstep(.17, .37, y));
    c = mix(c, uTop, smoothstep(.37, .74, y));
    vec2 aspect = vec2(420. / 170., 1.);
    vec2 q = vUv * aspect;
    float toSun = distance(q, uSun * aspect);
    float toMoon = distance(q, uMoon * aspect);

    // the rainbow, behind everything
    float bow = distance(q, vec2(.6 * aspect.x, -.12));
    float hue = clamp((bow - .8) / .085, 0., 1.);
    float band = smoothstep(0., .02, bow - .8) * (1. - smoothstep(0., .02, bow - .865));
    vec3 rainbow = clamp(abs(mod((1. - hue) * 4.7 + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
    c += rainbow * band * .5 * uRb * smoothstep(.1, .3, vUv.y);

    // clouds: the cloud picture, slid along by the time since it was drawn
    vec4 clouds = texture2D(tCl, vec2(vUv.x + (uT - uTc) * .0016194, vUv.y));
    float cover = clouds.r;
    vec3 cloud = mix(mix(uMid, vec3(.62, .7, .9), .62), vec3(1.08), clouds.g) * (.74 + .3 * uLow);
    c = mix(c, cloud, cover * uCl * smoothstep(.09, .19, vUv.y));

    // the air over the horizon, in the colour of the hour
    float haze = exp(-max(vUv.y - .335, 0.) * 21.) * smoothstep(.16, .335, vUv.y);
    c = mix(c, uHz, haze * .58);

    // the sun: disc, halo, a four-point star and a faint ring
    float sun = smoothstep(.034, .03, toSun) * .9 + exp(-toSun * toSun * 110.) * .55 + exp(-toSun * toSun * 11.) * .14;
    c += uOrb * sun * (1. - uMk);
    vec2 fromSun = q - uSun * aspect;
    float rays = fourPoints(fromSun, 7., 30.);
    rays += .45 * fourPoints(mat2(.7071, -.7071, .7071, .7071) * fromSun, 12., 46.);
    c += uOrb * (rays * .95 + .1 * smoothstep(.014, 0., abs(toSun - .12))) * (1. - uMk);

    // the big striped sun of the reflective-floor world
    if (uBig > .01) {
      vec2 centre = vec2(.56 * aspect.x, .335);
      float fromCentre = distance(q, centre);
      float disc = smoothstep(.168, .164, fromCentre);
      float height = (q.y - centre.y) / .165;
      float cut = step(.5, fract((height + 1.) * 5.5 - uT * .05)) * smoothstep(.15, -.2, height);
      vec3 sunColor = mix(vec3(1., .42, .72), vec3(1., .88, .97), clamp(height * .5 + .5, 0., 1.));
      c = mix(c, sunColor * 1.12, disc * (1. - cut) * uBig * (1. - uMk * .2));
      c += sunColor * exp(-fromCentre * fromCentre * 14.) * .22 * uBig;
    }

    // a crescent moon: a disc with a slightly smaller one taken out of it, and a glow
    float bite = smoothstep(.0205, .0175, distance(q, (uMoon + vec2(.0036, .0026)) * aspect));
    float crescent = max(smoothstep(.022, .019, toMoon) - bite * .94, 0.);
    c += vec3(.9, .93, 1.) * (crescent * .95 + exp(-toMoon * toMoon * 150.) * .22) * uMk;

    // stars, twinkling where there is no cloud
    vec2 cell = floor(vUv * vec2(1100., 440.));
    float star = step(.9985, hash(cell));
    float twinkle = .5 + .5 * sin(uT * 2. + hash(cell + 3.) * 40.);
    c += star * uStar * twinkle * smoothstep(.22, .5, vUv.y) * (1. - cover * uCl);
    c = min(c, vec3(2.4));
    ${A}
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,Qn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`,$n=`
  varying vec2 vUv;
  uniform float uT;
  ${Be(5)}
  void main() {
    vec2 q = vUv * vec2(420. / 170., 1.);
    vec2 cp = vec2(q.x * 1.3 + uT * .006, vUv.y * 3.6);
    float warp = fbm(cp * .5 + 3.);
    // where the towers stand
    float mask = smoothstep(.36, .64, fbm(vec2(q.x * .62 + uT * .003, 2.3) + warp * .35));
    float lowBank = (1. - smoothstep(.05, .62, vUv.y)) * .24;
    float density = fbm(cp + warp * .9) * .82 + mask * .3 + lowBank;
    // the same a little towards the sun: the difference says how lit the top is
    float densityTowardsSun = fbm(cp + vec2(.045, .085) + warp * .9) * .82 + mask * .3 + lowBank;
    float cover = smoothstep(.585, .625, density);
    float lit = clamp(.5 + (density - densityTowardsSun) * 6.5 + (vUv.y - .3) * .35, 0., 1.);
    float lining = smoothstep(.585, .6, density) * (1. - smoothstep(.6, .66, density));
    gl_FragColor = vec4(cover, clamp(lit + lining * .55, 0., 1.), 0., 1.);
  }`,er=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,tr=`
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uLow, uHz, uSun, uSd;
  uniform float uSoft;
  ${R}

  // A soft glow round a direction (sharpness: the power of its fall-off).
  float glowTowards(vec3 n, vec3 dir, float sharpness) {
    return pow(max(dot(n, normalize(dir)), 0.), sharpness);
  }

  void main() {
    vec3 n = normalize(vDir);
    vec3 c = mix(uLow, uMid, smoothstep(-.05, .3, n.y));
    c = mix(c, uTop, smoothstep(.3, .95, n.y));
    vec2 cq = vec2(atan(n.x, n.z) * 2.2, n.y * 6.);
    float clouds = valueNoise(cq) * .55 + valueNoise(cq * 2.1 + 5.) * .3 + valueNoise(cq * 4.3 + 9.) * .15;
    float cover = smoothstep(.5, .68, clouds + (1. - smoothstep(0., .5, n.y)) * .16) * smoothstep(.02, .1, n.y);
    c = mix(c, vec3(1.) * (.7 + .3 * uLow), cover * .9);
    c = mix(c, uHz, exp(-abs(n.y - .03) * 9.) * .55);
    c += uSun * 5. * glowTowards(n, uSd, 40.) + uSun * .6 * glowTowards(n, uSd, 4.);
    // the soft boxes
    c += uSun * uSoft * (.55 * glowTowards(n, vec3(-.6, .5, .6), 3.) + .4 * glowTowards(n, vec3(.7, .3, -.6), 4.));
    gl_FragColor = vec4(c, 1.);
  }`,nr=`
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vN = normalize(mat3(modelMatrix) * normal);
    vW = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,rr=`
  ${D}
  varying vec3 vN;
  varying vec3 vW;
  uniform vec3 uA, uB, uH, uS;
  ${R}
  void main() {
    float l = clamp(dot(normalize(vN), normalize(uS)) * .5 + .5, 0., 1.);
    float patches = valueNoise(vW.xy * .03) * .6 + valueNoise(vW.xy * .09 + 4.) * .4;
    vec3 c = mix(uA, uB, smoothstep(.25, .95, l * .7 + patches * .42));
    c = mix(c, uH, .34);
    ${A}
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,ir=420,ar=170,or=6,sr=[[86,-56,-168,230,92,70],[-150,-44,-188,190,70,60],[250,-30,-200,120,50,50]];function cr(t){let n=T?1024:1536,r=new e(n,Math.round(n*ar/ir),{depthBuffer:!1,minFilter:c,magFilter:c,generateMipmaps:!1}),i={uT:{value:0}},a=new ce,o=new g(-1,1,1,-1,0,1),l=new s(new v(2,2),new x({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:Qn,fragmentShader:$n}));return l.frustumCulled=!1,a.add(l),{texture:r.texture,render:e=>{i.uT.value=e;let n=t.getRenderTarget();t.setRenderTarget(r),t.render(a,o),t.setRenderTarget(n)}}}function lr(e,t){let n={uT:{value:0},uTop:{value:t.top},uMid:{value:t.mid},uLow:{value:t.low},uHz:{value:t.haze},uStar:{value:0},uOrb:{value:t.orb},uSun:{value:new S(.42,.6)},uMoon:{value:new S(.56,.7)},uMk:{value:0},uCl:{value:1},uRb:{value:1},uBig:{value:0},tCl:{value:null},uTc:{value:0},...k()},r=new s(new v(ir,ar),new x({depthWrite:!1,uniforms:n,vertexShader:Xn,fragmentShader:Zn}));r.position.set(0,26,-110),r.renderOrder=-10,e.scene.add(r);let i=cr(e.renderer);n.tCl.value=i.texture;let a=-99,o=new s(new re(180,24,12),new x({side:1,depthWrite:!1,uniforms:{uTop:{value:t.top},uMid:{value:t.mid},uLow:{value:t.low},uHz:{value:t.haze},uSun:{value:t.sun},uSd:{value:new C(-.4,.6,.7)},uSoft:{value:0}},vertexShader:er,fragmentShader:tr}));o.visible=!1,e.scene.add(o);let c=new x({uniforms:{uA:{value:I(0)},uB:{value:I(0)},uH:{value:I(0)},uS:{value:new C(-.4,.8,.5)},...k()},vertexShader:nr,fragmentShader:rr}),l=new m,u=new re(1,48,24);for(let e of sr){let t=new s(u,c);t.position.set(e[0],e[1],e[2]),t.scale.set(e[3],e[4],e[5]),l.add(t)}return e.scene.add(l),{card:r,uniforms:n,dome:o,hills:l,updateClouds(e){e-a<=or||(a=e,i.render(e),n.uTc.value=e)},updateHills(e,t){let n=c.uniforms;n.uA.value.copy(e.groundDeep),n.uB.value.copy(e.groundLit),n.uH.value.copy(e.horizon),n.uS.value.copy(t)}}}var ur=.283,dr=.488,fr=.567,pr=.2,mr=.012,hr=.7,gr=1.5;function _r(e,t,n,r,i){let a=t.alt,o=e.uniforms;o.uT.value=i,o.uStar.value=n.star;let s=t.clouds==null?1:t.clouds,c=a&&a.clouds!=null?a.clouds:1;o.uCl.value=E(s,c,r)*(1-hr*n.star),o.uRb.value=(t.rainbow||0)*(1-r)*(1-n.star)*(1-n.neon),o.uBig.value=a&&a.big?r:0}function vr({sky:e,lights:t},n,r,i,a){let o=E(.522,.16,F(.16,.46,i))+(i>.86?E(-.5,0,F(.86,1,i)):0),s=n.moon?1:F(.44,.54,i)*(1-F(.82,.9,i)),c=e.uniforms;c.uSun.value.set(ur,o);let l=n.moon?fr+Math.sin(i*6.2832)*mr:E(pr,fr,s);c.uMoon.value.set(dr,l),c.uMk.value=s,t.placeSun(i,s);let u=t.updateSunDirection(),d=e.dome.material.uniforms;d.uSd.value.copy(u),d.uSoft.value=r.fill*gr,a.sunY=o,a.moonUp=s,a.direction=u}var yr=320,br=64,xr=`700 19px "Onki Sans",Arial,sans-serif`;function Sr(e,t,n,r){e.clearRect(0,0,yr,br),e.font=xr,`letterSpacing`in e&&(e.letterSpacing=`2px`);let i=t.toUpperCase(),a=n?34:0,o=Math.min(300,e.measureText(i).width+30+a),s=yr/2-o/2-3;if(e.fillStyle=`#000`,e.fillRect(s+5,14,o,40),e.fillStyle=r?`#000`:`#fff`,e.fillRect(s,9,o,40),e.strokeStyle=r?`#fff`:`#000`,e.lineWidth=3,e.strokeRect(s+1.5,10.5,o-3,37),n){e.fillStyle=r?`#ff2fb3`:`#000`,e.fillRect(s+o-a,9,a,40),r&&(e.fillStyle=`#fff`,e.fillRect(s+o-a,9,3,40)),e.fillStyle=r?`#000`:`#fff`;let t=s+o-a/2-4;e.beginPath(),e.moveTo(t,21),e.lineTo(t+9,29),e.lineTo(t,37),e.closePath(),e.fill()}e.fillStyle=r?`#fff`:`#000`,e.textAlign=`left`,e.textBaseline=`middle`,e.fillText(i,s+15,30)}function Cr(e,t){let n=/ ▸$/.test(t),r=t.replace(/ [▸✶]$/,``),i=!1,a=N(yr,br,e=>Sr(e,r,n,i)),o=()=>{Sr(a.ctx,r,n,i),a.texture.needsUpdate=!0};try{document.fonts.load(`700 19px "Onki Sans"`).then(o)}catch{}let s=new oe(new pe({map:a.texture,transparent:!0,depthTest:!1,toneMapped:!1,opacity:0}));return s.scale.set(3.2,.64,1),s.renderOrder=20,e.add(s),s.userData.invert=e=>{e!==i&&(i=e,o())},s}var wr=new C,Q=new C;function Tr(e,t){let n={list:[],labels:[],hot:null,hotObject:null};return n.add=(t,r,i,a,o)=>{let s={root:t,tag:r,act:i,lab:null,ly:o||0,hover:0};return a&&(s.lab=Cr(e,a),n.labels.push(s.lab)),n.list.push(s),s},n.updateLabels=(e,r,i,a)=>{let o=w.prefersReducedMotion?+(r>=2.5):P((r-2.5)*.8,0,1),s=P(i*4,0,1),c=(o<1?1+2.2*(o-1)**3+1.2*(o-1)**2:1)*(1-s*s*(3-2*s));for(let r of n.list){let i=r.lab;if(!i||!r.root)continue;let o=n.hot===r;r.hover=E(r.hover,+!!o,.2),i.visible=r.root.visible,i.userData.invert(o),r.root.getWorldPosition(wr),i.position.set(wr.x,wr.y+r.ly*a(r)+.25+Math.sin(e*1.6+r.ly)*.06,wr.z+.6),Q.copy(i.position).project(t),(Q.y>.8||Math.abs(Q.x)>.9)&&(Q.y=Math.min(Q.y,.8),Q.x=P(Q.x,-.9,.9),Q.unproject(t),i.position.copy(Q)),i.visible=i.visible&&c>.01,i.material.opacity=.9+.1*r.hover;let s=(.74+r.hover*.36)*(1+Math.sin(e*2.6+r.ly*3)*.025*(1-r.hover))*c;i.scale.set(3.2*s,.64*s,1)}},n}var $=512,Er=344,Dr=[`--br`,`--c1`,`--br`,`--c3`,`--c1`],Or=[[-.8,.47,-15,.139],[-.503,.47,-15,.139],[-.206,.47,-15,.139]],kr=[[-.44,.73,-20,.46],[.48,.8,-25,.44],[.02,.6,-31,.34]],Ar=new Map;function jr(e){let t=w.Clips;e.el||t.get(e.id);let n=Ar.get(e);if(!n||n.src!==e.el){n&&n.texture.dispose();let t=e.video?new ve(e.video):new ae(e.el);t.colorSpace=me,t.minFilter=t.magFilter=c,t.generateMipmaps=!1,n={texture:t,src:e.el,version:-1},Ar.set(e,n)}return t.touch(e),!e.video&&n.version!==e.ver&&(n.version=e.ver,n.texture.needsUpdate=!0),n.texture}function Mr(e){let t=e.ctx,n=String(e.clip.file).toLowerCase(),r=O(`--os-face`)||`#dcd9d2`,i=O(`--os-hi`)||`#fff`,a=O(`--os-lo`)||`#8f8b83`,o=O(`--os-title`)||`#0a0a12`,s=O(`--os-title-fg`)||`#f3f0e8`,c=O(Dr[e.skin%Dr.length])||`#ff2fb3`,l=O(`--ink`)||`#0a0a12`;t.setTransform(2,0,0,2,0,0);let u=$/2,d=Er/2;t.fillStyle=l,t.fillRect(0,0,u,d),t.fillStyle=r,t.fillRect(1,1,254,170),t.fillStyle=i,t.fillRect(1,1,254,1.5),t.fillRect(1,1,1.5,170),t.fillStyle=a,t.fillRect(1,169.5,254,1.5),t.fillRect(253.5,1,1.5,170);let f=!!e.active,p=f?`#000`:o;t.fillStyle=p,t.fillRect(4,4,248,22),t.fillStyle=c,t.fillRect(8,9,12,12),t.fillStyle=f?`#fff`:p,t.fillRect(11,12,6,6),t.fillStyle=f?`#fff`:s,t.font=(f?`700`:`400`)+` 13px "Onki Sans",Arial,sans-serif`,t.textBaseline=`middle`,t.textAlign=`left`,t.fillText(n,26,15.5);for(let e=0;e<2;e++){let n=233-e*19;if(t.fillStyle=r,t.fillRect(n,7,16,16),t.fillStyle=i,t.fillRect(n,7,16,1),t.fillRect(n,7,1,16),t.fillStyle=a,t.fillRect(n,22,16,1),t.fillRect(n+15,7,1,16),t.fillStyle=l,e===0)for(let e=0;e<8;e++)t.fillRect(n+4+e,11+e,2,1),t.fillRect(n+10-e,11+e,2,1);else t.fillRect(n+4,17,8,2)}t.fillStyle=`#000`,t.fillRect(4,28,248,140),e.texture.needsUpdate=!0}function Nr(e,t,n){let r=w.Clips.FILM.slice(),i=new v(1,1),a=new d({color:0,toneMapped:!1}),o=[];for(let t=0;t<Or.length;t++){let n=N($,Er,()=>{});n.texture.anisotropy=4;let r=new m,c=new s(i,new d({map:n.texture,toneMapped:!1}));c.scale.set(1,Er/$,1);let l=new s(i,new d({toneMapped:!1}));l.scale.set(496/$,280/$,1),l.position.set(0,(Er/2-196)/$,.01);let u=new s(i,a);u.scale.copy(c.scale),u.position.set(.014,-.014,-.006),u.raycast=()=>{},r.add(u,c,l),e.add(r),c.castShadow=!0;let f={index:t,group:r,frame:c,screen:l,shadow:u,ctx:n.ctx,texture:n.texture,clip:null,skin:0,phase:`dead`,age:0,life:9,width:4,x:0,y:0,z:0,targetX:0,targetY:0,velocityX:0,bobPhase:Math.random()*6,scaleX:0,scaleY:0,hover:0,held:!1,holdAmount:0,active:!1,flash:0};l.userData.win=c.userData.win=f,o.push(f)}let c={list:o,hover:null,drag:null};c.spawn=(e,i)=>{let a=o.filter(t=>t!==e&&t.phase!==`dead`).map(e=>e.clip&&e.clip.id),s=r.filter(e=>a.indexOf(e)<0),c=s.length?s:r;e.clip=w.Clips.get(c[Math.random()*(s.length||r.length)|0]),e.skin=Math.random()*Dr.length|0,e.active=!1,Mr(e);let l=(n.mobile?kr:Or)[e.index];e.z=l[2];let u=n.cameraZ-e.z,d=n.fovTan*u*t.aspect,f=n.fovTan*u;e.width=l[3]*2*d,e.x=l[0]*d,e.y=Math.max(e.width*.36+.3,n.cameraY+(l[1]-n.pitchShift)*f),e.targetX=e.x,e.targetY=e.y,e.velocityX=0,e.life=10+Math.random()*10,e.age=i?Math.random()*e.life*.8:0,e.phase=i?`on`:`in`,e.scaleX=e.scaleY=i?1:.02,e.flash=+!i,e.group.rotation.set(0,n.mobile?P(-l[0]*.1,-.1,.1):0,0),e.group.visible=!0},c.collectPickables=e=>{for(let t of o)(t.phase===`on`||t.phase===`in`)&&e.push(t.screen)};function l(e,t){if(e.phase===`in`)e.scaleX=Math.min(1,e.scaleX+t*5),e.scaleY=Math.min(1,e.scaleY+t*3.4),e.scaleX>=1&&e.scaleY>=1&&(e.phase=`on`);else if(e.phase===`on`&&!e.held&&e.age>e.life)e.phase=`out`;else if(e.phase===`out`&&(e.scaleY=Math.max(.012,e.scaleY-t*7),e.scaleY<=.02&&(e.scaleX-=t*9),e.scaleX<=.03))return e.phase=`dead`,e.age=0,e.group.visible=!1,c.hover===e&&(c.hover=null),!1;return!0}return c.update=(e,t,n)=>{for(let r of o){if(r.age+=t,r.phase===`dead`){r.age>.5+r.index*.13&&c.spawn(r);continue}let i=jr(r.clip);if(r.screen.material.map!==i&&(r.screen.material.map=i,r.screen.material.needsUpdate=!0),!l(r,t))continue;r.held||(r.targetX+=r.velocityX*t,r.velocityX*=1-t*.4);let a=c.hover===r||r.held;r.x=E(r.x,r.targetX,.16),r.y=E(r.y,r.targetY,.16),r.hover=E(r.hover,+!!a,.18),r.holdAmount=E(r.holdAmount,+!!r.held,.2),r.flash=Math.max(0,r.flash-t*2.2),a!==r.active&&(r.active=a,Mr(r));let o=.014+r.hover*.018+r.holdAmount*.022;r.shadow.position.set(o,-o,-.006);let s=r.width*(1+r.hover*.07),u=r.phase===`in`?1+Math.sin(Math.min(1,r.scaleX)*3.1416)*.12:1;r.group.position.set(r.x,r.y+Math.sin(e*.8+r.bobPhase)*.16,r.z),r.group.scale.set(s*r.scaleX*u,s*r.scaleY,1),r.group.rotation.z=Math.sin(e*.5+r.bobPhase)*.008+(r.held?P(-r.velocityX*.02,-.3,.3):0),r.screen.material.color.setScalar(1+r.flash*3+n*.35+r.hover*.25)}},c}var Pr=.1,Fr=.985,Ir=.55,Lr=3.2,Rr=3,zr=3.2,Br=.75,Vr=.0016,Hr=.0042;function Ur(){let e={pointer:new S(9,9),pointerIn:!1,orbiting:!1,orbitHold:0,orbitYawTarget:0,orbitPitchTarget:0,punch:0,glitch:0,selected:null,kick:t=>{e.glitch=Math.max(e.glitch,t)}};return e}function Wr(){return{mobile:!1,aspect:1,aspectScale:1,cameraY:2.9,pitch:0,pitchShift:0,cameraZ:10,fovTan:q}}function Gr(e,t){t.letters.forEach((n,r)=>{let i=r%2==1,a=n.baseX+(i?40:-46),o=n.baseY+(i?-60:104);e.glint(t.group,a,o,74,i?95:150,r*1.3)})}function Kr(e,t,n){let r=we(e,{post:!0,fov:50}),{scene:i,camera:a}=r,o={canvas:e,app:r,scene:i,camera:a};o.world=new m,i.add(o.world),o.bakedLights=Ae(),o.day=St(Pr),o.shared=Ur(),o.view=Wr();let s=()=>o.reflections.markDirty();o.sky=lr(r,t.current),o.meadow=_n(i,t.current,n),o.floor=kt(r,n),o.lights=un(r),o.ladder=Bn(r,o.lights),o.reflections=Yn(i),o.spots=Tr(i,a),o.title=Ht(r,o.world,o.bakedLights,s),o.windows=Nr(i,a,o.view),o.aero=Je(o.world,t.current,o.spots),Gr(o.aero,o.title),o.landmarks=ot(r,o.world,o.bakedLights,o.spots,s),o.glare=Nt(i,a,o.sky),o.pixels=jn(i);let{shared:c,spots:l,windows:u,title:d,landmarks:f}=o;return o.pointer=Nn(e,a,c,l,u,d,f),o}function qr(e,{day:t,floor:n},r){t.advance(r),w.state.sky=xt(t.time,e.palette);let i=e.palette.alt&&n.mirrorOn?1:0;e.mirrorBlend+=(i-e.mirrorBlend)*(1-Math.exp(-r*Lr)),Dn(e.current,e.palette,t.time,e.mirrorBlend)}function Jr(e,t,n,r){let{sky:i,floor:a,meadow:o}=t,{current:s,palette:c}=e;_r(i,c,s,e.mirrorBlend,n),a.update(n,s,c),i.updateClouds(n),o.uniforms.uT.value=n,o.uniforms.uA.value=1-e.mirrorBlend,o.uniforms.uDay.value=1-s.star*.85,e.grassOn=r<Ir,o.bladeUniforms.uWk.value=w.prefersReducedMotion?.25:1,Lt(t,e)}function Yr(e,{sky:t,lights:n,landmarks:r,title:i,bakedLights:a},o){let{current:s,palette:c}=e;t.updateHills(s,n.updateSunDirection()),n.setColors(s,c,a),n.updateTvGlow(o,s,r.tv),i.setColors(s,c)}function Xr(e,t,n){let{app:r,lights:i,ladder:a,day:o,reflections:s}=t;i.shade&&(i.shade.material.opacity=e.current.shade*(w.state.toon?1.25:1)),a.shadowsOn&&((e.shadowFrame=(e.shadowFrame+1)%Rr)===0||o.gliding)&&(r.renderer.shadowMap.needsUpdate=!0),s.update(n,o.gliding,t,e)}function Zr(e,{app:t,camera:n,shared:r},i,a){r.glitch=Math.max(0,r.glitch-i*zr);let{palette:o,mirrorBlend:s}=e,c=o.alt,l=c&&c.crt&&s>.002,u=e.tubeSettings;for(let e=0;e<u.length;e++)u[e]=l?E(o.crt[e],c.crt[e],s):o.crt[e];let d=1-a*Br,f=t.crt.uniforms;f.uColorSplit.value=u[0]*d,f.uScanlines.value=u[1],f.uCurve.value=u[2]*d,f.uNoise.value=u[3],f.uVignette.value=u[4]*d,f.uGlitch.value=r.glitch,f.uTiltBlur.value=(w.state.toon?Vr:Hr)*(1-a),f.uAspect.value=n.aspect,t.bloom.strength=e.current.bloom}function Qr({landmarks:e,view:t},n){return n.root===e.tvHolder?e.tvHolder.scale.x:t.mobile?.5:t.aspectScale}function $r(e,t,n,r,i){let{shared:a,spots:o,landmarks:s}=t,c=e.enterTime<0?-1:n-e.enterTime;t.title.update(n,r,c,.22+(a.pointerIn?a.pointer.x*.16:0));let l=!!(o.hot&&s.teeth&&o.hot.root===s.teeth.root);s.update(n,r,n*1e3,t.view.mobile,l),t.pointer.update(),t.windows.update(n,r,e.current.neon),o.updateLabels(n,c,i,e.labelScale),t.moveCamera(n,r,i),t.glare.update(n,r,i,e.sun.sunY,e.sun.moonUp),Zr(e,t,r,i)}function ei(e,t,n,r){let{app:i,ladder:a,landmarks:o}=t,s=w.state.reelGrow||0;if(w.state.heroInView===!1)return a.pause(),!1;if(s>Fr)return o.program.tick(n,r,n*1e3),a.pause(),!1;a.check(performance.now());let c=(i.h||innerHeight)*(i.dpr||1)/(2*q);t.pixels.update(s,c,o.tv&&o.tv.screenMesh),qr(e,t,r),Jr(e,t,n,s),Yr(e,t,n),vr(t,e.palette,e.current,t.day.time,e.sun),t.aero.attachGlints(o.glintTargets),t.aero.update(n,r,1-e.current.star*.45,s,e.sun.direction),Xr(e,t,n),$r(e,t,n,r,s)}function ti(e,t){let{day:n,shared:r,reflections:i}=t;e.enterTime=w.state.booted?performance.now()/1e3:-1,w.on(`enter`,()=>{e.enterTime=performance.now()/1e3}),w.on(`look`,t=>{e.palette=Sn[t],r.kick(1),i.markDirty()}),t.app.onToon=()=>i.markDirty(),w.state.heroDive=!0,w.Hero={kick:r.kick,sky(e){return typeof e==`number`?(n.glideTo(e),!0):n.toggleDayNight()}}}function ni(){let e=Se(`#heroCanvas`),t={palette:Sn[w.state.look],current:Cn(),mirrorBlend:0,grassOn:!0,built:!1,enterTime:-1,shadowFrame:0,tubeSettings:[0,0,0,0,0],sun:{sunY:0,moonUp:0,direction:null},labelScale:null},n=(e,t)=>on(r,e,t),r=Kr(e,t,()=>{t.built&&n(r.app.w,r.app.h)}),{app:i,camera:a,view:o,windows:s,title:c,landmarks:l}=r;t.labelScale=e=>Qr(r,e),i.onSize=n,n(i.w,i.h),t.built=!0,a.position.set(0,o.cameraY,10);for(let e of s.list)s.spawn(e,!0);c.raise(),l.ready.then(()=>{n(i.w,i.h),r.reflections.markDirty(),w.state.heroBuilt=!0}),ti(t,r),r.moveCamera=ht(a,r.shared,o,l),i.tick=(e,n)=>ei(t,r,e,n),document.documentElement.classList.add(`gl-hero`,`gl-title`)}export{ni as mount};