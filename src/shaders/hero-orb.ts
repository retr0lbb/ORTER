// Source: design file y2k-assets/hero-orb.glsl
export const heroOrbShader = /* glsl */ `
/** @resolution */
uniform vec2 u_resolution;

/** @time */
uniform float u_time;

/** @mouse */
uniform vec2 u_mouse;

/**
 * @label Orb Glass
 * @color
 * @default #3FE0FF
 */
uniform vec3 u_aqua;

/**
 * @label Synth Magenta
 * @color
 * @default #FF3DA8
 */
uniform vec3 u_magenta;

/**
 * @label Iris
 * @color
 * @default #C4FF3D
 */
uniform vec3 u_iris;

/**
 * @label Orb Height
 * @range -0.4, 0.4
 * @default 0.12
 */
uniform float u_orbY;

/**
 * @label Orb Size
 * @range 0.2, 0.9
 * @default 0.55
 */
uniform float u_orbR;

/**
 * @label Horizon
 * @range -0.4, 0.3
 * @default -0.07
 */
uniform float u_horizon;

/**
 * @label Grid Speed
 * @range 0.0, 4.0
 * @default 1.2
 */
uniform float u_speed;

/**
 * @label Liquid Chrome
 * @range 0.0, 1.0
 * @default 0.6
 */
uniform float u_chrome;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float mapOrb(vec3 p, float t) {
  float d = length(p) - u_orbR;
  d += 0.022 * sin(4.0 * p.x + t * 1.1) * sin(4.0 * p.y + t * 0.9) * sin(4.0 * p.z + t * 1.3);
  return d;
}

vec3 calcNormal(vec3 p, float t) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    mapOrb(p + e.xyy, t) - mapOrb(p - e.xyy, t),
    mapOrb(p + e.yxy, t) - mapOrb(p - e.yxy, t),
    mapOrb(p + e.yyx, t) - mapOrb(p - e.yyx, t)));
}

vec3 sky(vec2 uv, float t) {
  float h = u_horizon;
  vec3 top = vec3(0.016, 0.02, 0.055);
  vec3 mid = vec3(0.11, 0.045, 0.24);
  float k = clamp((uv.y - h) / 0.6, 0.0, 1.0);
  vec3 col = mix(mid, top, pow(k, 0.55));
  col += u_magenta * 0.5 * exp(-abs(uv.y - h) * 14.0);
  col += u_aqua * 0.18 * exp(-abs(uv.y - h) * 45.0);
  vec2 sp = floor(uv * 240.0);
  float s = hash(sp);
  float tw = 0.5 + 0.5 * sin(t * 2.0 + s * 40.0);
  col += vec3(step(0.995, s)) * tw * 0.7 * smoothstep(h + 0.05, h + 0.35, uv.y);
  return col;
}

vec3 floorCol(vec2 uv, float t) {
  float h = u_horizon;
  float dy = max(h - uv.y, 0.0005);
  float z = 0.45 / dy;
  vec2 g = vec2(uv.x * z * 3.0, z * 3.0 + t * u_speed);
  vec2 gf = abs(fract(g) - 0.5);
  float w = clamp(0.025 * z, 0.025, 0.5);
  float lx = smoothstep(0.5 - w, 0.5, gf.x);
  float ly = smoothstep(0.5 - w, 0.5, gf.y);
  float fade = exp(-z * 0.09);
  vec3 base = vec3(0.018, 0.012, 0.05);
  vec3 lineC = mix(u_aqua, u_magenta, smoothstep(0.0, 0.7, abs(uv.x)));
  vec3 col = base + lineC * max(lx, ly) * fade * 0.85;
  col += u_magenta * 0.45 * exp(-dy * 11.0);
  col += u_aqua * 0.22 * exp(-length((uv - vec2(0.0, h - 0.05)) * vec2(1.0, 5.0)) * 5.0);
  return col;
}

void main() {
  vec2 res = u_resolution;
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float t = u_time;

  vec3 col = uv.y > u_horizon ? sky(uv, t) : floorCol(uv, t);

  vec2 oc = vec2(0.0, u_orbY);
  float r = length(uv - oc);
  float ang = atan(uv.y - oc.y, uv.x - oc.x);
  vec3 ringC = mix(u_aqua, u_magenta, 0.5 + 0.5 * sin(ang + t * 0.8));
  float ringR = u_orbR * 0.66;
  col += ringC * exp(-abs(r - ringR) * 140.0) * 0.9;
  col += ringC * exp(-abs(r - ringR) * 16.0) * 0.16;
  col += u_aqua * 0.22 * exp(-max(r - u_orbR * 0.42, 0.0) * 14.0);

  vec2 target;
  if (length(u_mouse) < 1.0) {
    target = oc + vec2(sin(t * 0.6) * 0.55, cos(t * 0.45) * 0.2 - 0.05);
  } else {
    target = (u_mouse - 0.5 * res) / res.y;
  }
  vec3 look = normalize(vec3((target - oc) * 1.6, 1.0));

  vec3 ro = vec3(0.0, 0.0, 3.8);
  vec3 rd = normalize(vec3(uv - oc, -1.6));
  float d = 0.0;
  bool hit = false;
  vec3 p = ro;
  for (int i = 0; i < 64; i++) {
    p = ro + rd * d;
    float hd = mapOrb(p, t);
    if (hd < 0.001) { hit = true; break; }
    d += hd;
    if (d > 6.0) break;
  }

  if (hit) {
    vec3 n = calcNormal(p, t);
    vec3 v = -rd;
    float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);

    vec3 body = mix(vec3(0.02, 0.09, 0.22), u_aqua * 0.8, 0.5 + 0.5 * n.y);
    float sw = 0.5 + 0.5 * sin(6.0 * n.x + 4.0 * n.y + t * 1.5);
    body += u_magenta * 0.3 * sw * (0.5 - 0.5 * n.y);

    vec3 rf = reflect(rd, n);
    float band = 0.5 + 0.5 * sin(rf.y * 9.0 + rf.x * 3.0 + t * 0.6);
    vec3 chromeSky = mix(vec3(0.55, 0.6, 0.72), vec3(0.97, 0.98, 1.0), smoothstep(0.0, 0.6, rf.y));
    chromeSky = mix(chromeSky, vec3(0.78, 0.71, 1.0), band * 0.35);
    vec3 env = rf.y > 0.0
      ? chromeSky
      : mix(vec3(0.08, 0.06, 0.2), u_magenta * 0.7, 0.5 + 0.5 * sin(rf.x * 30.0 + t * 2.0));
    vec3 c = mix(body, env, mix(0.22 + 0.6 * fres, 0.9, u_chrome));
    c += mix(u_aqua, u_magenta, 0.5 + 0.5 * n.x) * fres * 0.9;

    float ca = dot(n, look);
    float irisM = smoothstep(0.915, 0.923, ca);
    float pupilM = smoothstep(0.976, 0.979, ca);
    vec3 b1 = normalize(cross(look, vec3(0.0, 1.0, 0.0)) + 0.0001);
    vec3 b2 = cross(b1, look);
    vec3 q = n - look * ca;
    float a = atan(dot(q, b2), dot(q, b1));
    float radial = clamp((1.0 - ca) / 0.085, 0.0, 1.0);
    float stri = 0.65 + 0.35 * sin(a * 42.0 + radial * 6.0);
    vec3 irisC = mix(u_iris, u_aqua, radial) * stri;
    irisC *= mix(1.0, 0.35, smoothstep(0.7, 1.0, radial));
    c = mix(c, irisC, irisM);
    c = mix(c, vec3(0.01, 0.01, 0.03), pupilM);

    vec3 L = normalize(vec3(-0.5, 0.8, 0.6));
    float spec = pow(max(dot(reflect(-L, n), v), 0.0), 60.0);
    c += vec3(1.0) * spec * 1.3;

    float gloss = smoothstep(0.3, 0.6, n.y) * smoothstep(-0.1, 0.35, n.z);
    c = mix(c, vec3(1.0), gloss * 0.32 * (1.0 - irisM * 0.75));

    float catchL = smoothstep(0.9965, 0.998, dot(n, normalize(look + vec3(-0.07, 0.09, 0.0))));
    c = mix(c, vec3(1.0), catchL);

    col = c;
  }

  col *= mix(0.32, 1.0, smoothstep(-0.5, -0.12, uv.y));
  col *= mix(0.55, 1.0, smoothstep(0.95, 0.35, abs(uv.x)));
  col += (hash(gl_FragCoord.xy + fract(t) * 100.0) - 0.5) * 0.03;

  gl_FragColor = vec4(col, 1.0);
}
`;
