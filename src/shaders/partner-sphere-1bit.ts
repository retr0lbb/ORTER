// Source: design file y2k-assets/partner-sphere-1bit.glsl
export const partnerSphereShader = /* glsl */ `
/** @resolution */
uniform vec2 u_resolution;

/** @time */
uniform float u_time;

/** @mouse */
uniform vec2 u_mouse;

/**
 * @label Logo Atlas (4x4)
 */
uniform sampler2D u_logos;

/**
 * @label Sphere Radius
 * @range 0.2, 0.6
 * @default 0.36
 */
uniform float u_radius;

/**
 * @label Logo Size
 * @range 0.1, 0.5
 * @default 0.26
 */
uniform float u_logoSize;

/**
 * @label Spin Speed
 * @range 0.0, 1.0
 * @default 0.14
 */
uniform float u_speed;

/**
 * @label Pixel Size
 * @range 1, 8
 * @default 3
 */
uniform float u_px;

/**
 * @label Ink (on)
 * @color
 * @default #F4F6FF
 */
uniform vec3 u_ink;

/**
 * @label Ground (off)
 * @color
 * @default #05060F
 */
uniform vec3 u_ground;

const int N = 18;

float bayer2(vec2 b) {
  return 2.0 * b.x + 3.0 * b.y - 4.0 * b.x * b.y;
}

float bayer4(vec2 p) {
  vec2 fine = mod(p, 2.0);
  vec2 coarse = floor(mod(p, 4.0) / 2.0);
  return (4.0 * bayer2(fine) + bayer2(coarse) + 0.5) / 16.0;
}

float bit(float v, vec2 cell) {
  return step(bayer4(cell), clamp(v, 0.0, 1.0));
}

mat3 rotY(float a) {
  float c = cos(a); float s = sin(a);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotX(float a) {
  float c = cos(a); float s = sin(a);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

void main() {
  vec2 res = u_resolution;
  vec2 cell = floor(gl_FragCoord.xy / u_px);
  vec2 pc = (cell + 0.5) * u_px;
  vec2 uv = (pc - 0.5 * res) / res.y;
  float t = u_time;

  vec2 m = vec2(0.0);
  if (length(u_mouse) > 1.0) m = (u_mouse - 0.5 * res) / res.y;
  mat3 R = rotX(0.32 + m.y * 0.9) * rotY(t * u_speed + m.x * 1.6);

  float rad = u_radius;
  float on = 0.0;

  float r = length(uv);
  float rs = rad * 1.02;
  if (r < rs) {
    vec2 s = uv / rs;
    float zf = sqrt(max(1.0 - dot(s, s), 0.0));
    vec3 n = vec3(s, zf);
    vec3 L = normalize(vec3(-0.5, 0.6, 0.65));
    float lum = max(dot(n, L), 0.0);
    on = max(on, bit(lum * lum * 0.10, cell));

    vec3 q = n * R;
    float lat = asin(clamp(q.y, -1.0, 1.0));
    float lon = atan(q.z, q.x);
    float gl = abs(fract(lat / 3.14159 * 8.0) - 0.5);
    float gn = abs(fract(lon / 6.28318 * 16.0) - 0.5);
    float wire = step(0.47, max(gl, gn));
    on = max(on, wire * bit(0.18 + 0.45 * zf, cell));

    vec3 qb = vec3(s, -zf) * R;
    float latb = asin(clamp(qb.y, -1.0, 1.0));
    float lonb = atan(qb.z, qb.x);
    float wireb = step(0.47, max(abs(fract(latb / 3.14159 * 8.0) - 0.5), abs(fract(lonb / 6.28318 * 16.0) - 0.5)));
    on = max(on, wireb * bit(0.18, cell));

    float rim = smoothstep(0.96, 1.0, r / rs);
    on = max(on, bit(rim, cell));
  }

  float bestZ = -2.0;
  float bestA = 0.0;
  float bestD = 0.0;
  vec2 bestT = vec2(0.0);
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float y = 1.0 - 2.0 * (fi + 0.5) / float(N);
    float rr = sqrt(1.0 - y * y);
    float ph = fi * 2.39996;
    vec3 p = R * vec3(cos(ph) * rr, y, sin(ph) * rr);
    float depth = (p.z + 1.0) * 0.5;
    float sc = mix(0.55, 1.25, depth);
    vec2 c = p.xy * rad * (1.0 + p.z * 0.14);
    vec2 sz = vec2(u_logoSize, u_logoSize * 0.5) * sc;
    vec2 lp = (uv - c) / sz + 0.5;
    if (lp.x > 0.0 && lp.x < 1.0 && lp.y > 0.0 && lp.y < 1.0 && p.z > bestZ) {
      float idx = mod(fi, 16.0);
      float cx = mod(idx, 4.0);
      float cy = floor(idx / 4.0);
      vec2 tuv = vec2((cx + lp.x) / 4.0, (cy + 1.0 - lp.y) / 4.0);
      vec4 tx = texture2D(u_logos, tuv);
      bestZ = p.z; bestA = tx.a; bestD = depth; bestT = tuv;
    }
  }
  if (bestZ > -1.5) {
    float ink = step(0.45, bestA);
    float logoOn = ink * bit(mix(0.3, 1.0, smoothstep(0.25, 0.6, bestD)), cell);
    vec2 dd = vec2(0.012, 0.024);
    float halo = max(max(texture2D(u_logos, bestT + vec2(dd.x, 0.0)).a, texture2D(u_logos, bestT - vec2(dd.x, 0.0)).a),
                     max(texture2D(u_logos, bestT + vec2(0.0, dd.y)).a, texture2D(u_logos, bestT - vec2(0.0, dd.y)).a));
    halo = max(halo, bestA);
    if (bestD > 0.42 && halo > 0.05) {
      on = logoOn;
    } else {
      on = max(on, logoOn);
    }
  }

  gl_FragColor = vec4(mix(u_ground, u_ink, on), 1.0);
}
`;
