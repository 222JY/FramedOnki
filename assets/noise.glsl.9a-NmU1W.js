var e=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
`,t=`
${e}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3. - 2. * f);
  float bottom = mix(hash(i), hash(i + vec2(1., 0.)), f.x);
  float top = mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x);
  return mix(bottom, top, f.y);
}
`,n=e=>`
${t}
float fbm(vec2 p) {
  float amplitude = .5;
  float sum = 0.;
  for (int i = 0; i < ${e}; i++) {
    sum += amplitude * valueNoise(p);
    p = p * 2.03 + vec2(17., 9.);
    amplitude *= .5;
  }
  return sum;
}
`;export{t as n,n as r,e as t};