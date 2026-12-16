export const dotsVert = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uDissolve;
  attribute float aRand;
  varying float vFacing;
  void main() {
    vec3 n = normalize(position);
    vec3 p = position + n * uDissolve * (0.3 + aRand * 2.4);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFacing = normalize(normalMatrix * n).z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (6.0 / -mv.z);
  }
`;

export const dotsFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFacing;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    float face = smoothstep(-0.4, 0.7, vFacing);
    gl_FragColor = vec4(uColor, a * mix(0.06, 0.9, face) * uOpacity);
  }
`;

export const nodesVert = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uTime;
  uniform float uDissolve;
  attribute float aSize;
  attribute float aPhase;
  attribute float aHub;
  varying float vFacing;
  varying float vHub;
  void main() {
    vec3 n = normalize(position);
    vec3 p = position + n * uDissolve * (0.8 + aPhase * 0.4);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFacing = normalize(normalMatrix * n).z;
    vHub = aHub;
    gl_Position = projectionMatrix * mv;
    float pulse = 1.0 + 0.28 * sin(uTime * 2.2 + aPhase * 6.2831);
    gl_PointSize = aSize * pulse * uPixelRatio * (5.6 / -mv.z);
  }
`;

export const nodesFrag = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vFacing;
  varying float vHub;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.11, 0.02, d);
    float glow = exp(-d * d * 22.0);
    // neutral slate halo around a solid brand-red core (low-alpha red would read pink)
    vec3 col = mix(vec3(0.58, 0.64, 0.72), mix(uAccent, vec3(0.62, 0.05, 0.18), vHub * 0.5), clamp(core * 1.6, 0.0, 1.0));
    float face = smoothstep(-0.25, 0.5, vFacing);
    gl_FragColor = vec4(col, (glow * 0.28 + core) * face * uOpacity);
  }
`;

export const arcsVert = /* glsl */ `
  attribute float aSeed;
  attribute float aSpeed;
  uniform float uDissolve;
  varying float vT;
  varying float vSeed;
  varying float vSpeed;
  varying float vFacing;
  void main() {
    vT = uv.x;
    vSeed = aSeed;
    vSpeed = aSpeed;
    vec3 n = normalize(position);
    vFacing = normalize(normalMatrix * n).z;
    vec3 p = position + n * uDissolve * (0.6 + aSeed);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const arcsFrag = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform vec3 uHead;
  varying float vT;
  varying float vSeed;
  varying float vSpeed;
  varying float vFacing;
  void main() {
    float head = fract(uTime * vSpeed + vSeed) * 1.5 - 0.25;
    float d = head - vT;
    float trail = (d >= 0.0 && d < 0.3) ? pow(1.0 - d / 0.3, 2.2) : 0.0;
    // slate base line, solid brand-red light trail
    vec3 col = mix(uColor, uHead, smoothstep(0.02, 0.2, trail));
    float face = mix(0.08, 1.0, smoothstep(-0.3, 0.45, vFacing));
    gl_FragColor = vec4(col, (0.3 + trail * 0.7) * face * uOpacity);
  }
`;

export const rimVert = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

/** Front-face body: light porcelain sphere with a soft tinted rim. */
export const rimFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float ndv = max(dot(vNormal, vView), 0.0);
    float f = pow(1.0 - ndv, 2.4);
    // soft key light from the upper left
    float light = clamp(dot(vNormal, normalize(vec3(-0.45, 0.6, 0.65))), 0.0, 1.0);
    vec3 body = mix(vec3(0.9, 0.915, 0.94), vec3(1.0), light);
    vec3 col = mix(body, uColor, f * 0.55);
    gl_FragColor = vec4(col, (0.82 + f * 0.18) * uOpacity);
  }
`;

/** Back-face atmosphere halo. */
export const haloFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    // back faces: d = 0 at the halo's outer edge, ~0.57 where it meets the globe's silhouette
    float d = clamp(-dot(vNormal, vView), 0.0, 1.0);
    float i = smoothstep(0.0, 0.55, d) * (1.0 - smoothstep(0.55, 0.85, d));
    gl_FragColor = vec4(uColor, i * i * 0.6 * uOpacity);
  }
`;
