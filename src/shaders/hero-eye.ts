// The hero eye: the chrome orb and iris from hero-orb.glsl on a transparent
// background (no sky, grid or stars), with the aqua/violet/magenta halo ring
// around it. Draw it in a square canvas; the pointer steers the iris.
export const heroEyeShader = /* glsl */ `
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;

uniform vec3 u_aqua;
uniform vec3 u_violet;
uniform vec3 u_magenta;
uniform vec3 u_iris;

/** Orb radius in world units (camera at z = 3.8, focal 1.6). */
uniform float u_orbR;
/** Halo ring radius, in canvas heights. */
uniform float u_ringR;
/** Liquid chrome amount, 0..1. */
uniform float u_chrome;

float mapOrb(vec3 p, float t) {
  float d = length(p) - u_orbR;
  d += 0.018 * sin(4.0 * p.x + t * 1.1) * sin(4.0 * p.y + t * 0.9) * sin(4.0 * p.z + t * 1.3);
  return d;
}

vec3 calcNormal(vec3 p, float t) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    mapOrb(p + e.xyy, t) - mapOrb(p - e.xyy, t),
    mapOrb(p + e.yxy, t) - mapOrb(p - e.yxy, t),
    mapOrb(p + e.yyx, t) - mapOrb(p - e.yyx, t)));
}

vec3 halo(float x) {
  // aqua -> violet -> magenta across the ring, like the design's gradient
  return x < 0.55
    ? mix(u_aqua, u_violet, x / 0.55)
    : mix(u_violet, u_magenta, (x - 0.55) / 0.45);
}

void main() {
  vec2 res = u_resolution;
  vec2 uv = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float px = 1.0 / res.y;
  float t = u_time;

  // Halo: a thin crisp ring plus a soft blurred copy. Gradient runs
  // top-left (aqua) to bottom-right (magenta).
  float r = length(uv);
  float g = clamp(0.5 + (uv.x - uv.y) * 0.9, 0.0, 1.0);
  vec3 ringC = halo(g);
  float line = 1.0 - smoothstep(0.0025, 0.0025 + 1.5 * px, abs(r - u_ringR));
  float soft = exp(-pow((r - u_ringR) / 0.02, 2.0)) * 0.4;
  float ringA = clamp(line + soft, 0.0, 1.0);
  vec4 bg = vec4(ringC * ringA, ringA);

  // Where the iris looks. No pointer: a slow idle wander.
  vec2 target;
  if (length(u_mouse) < 1.0) {
    target = vec2(sin(t * 0.6) * 0.25, cos(t * 0.45) * 0.1 - 0.05);
  } else {
    target = (u_mouse - 0.5 * res) / res.y;
  }
  vec2 dd = target;
  float dl = length(dd);
  dd *= min(1.0, 0.5 / max(dl, 0.0001));
  vec3 look = normalize(vec3(dd * vec2(1.1, 0.9), 1.0));

  vec3 ro = vec3(0.0, 0.0, 3.8);
  vec3 rd = normalize(vec3(uv, -1.6));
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

  if (!hit) {
    gl_FragColor = bg;
    return;
  }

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
    : mix(u_violet * 0.55, u_magenta * 0.8, 0.5 + 0.5 * sin(rf.x * 8.0 + t * 0.8));
  vec3 c = mix(body, env, mix(0.22 + 0.6 * fres, 0.9, u_chrome));
  c += mix(u_aqua, u_magenta, 0.5 + 0.5 * n.x) * fres * 0.6;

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

  // Soften the silhouette against the transparent background.
  float rs = 1.6 * u_orbR / sqrt(14.44 - u_orbR * u_orbR);
  float edge = clamp((rs - r) / (1.5 * px) + 0.5, 0.0, 1.0);
  gl_FragColor = mix(bg, vec4(clamp(c, 0.0, 1.0), 1.0), edge);
}
`;
