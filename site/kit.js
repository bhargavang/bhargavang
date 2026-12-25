// Shape builder, shader helper and camera, used by lit.js, marble.js and scroll.js
window.KIT = (() => {
  const lin = h => [16, 8, 0].map(s => (((h >> s) & 255) / 255) ** 2.2);
  let G; // the group being built
  const group = (rx, rz) => (G = { v: [], glass: [], foot: [], rx, rz, y: 0, x: 0 });
  const put = (p, n, c, e) => G.v.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], e);
  const quad = (a, b, c, d, n, col, e) => { put(a, n, col, e); put(b, n, col, e); put(c, n, col, e); put(a, n, col, e); put(c, n, col, e); put(d, n, col, e); };
  // x, z: centre. y: bottom. t: how much the top narrows (0 to 1)
  const box = (x, y, z, w, h, d, hex, e = 0, turn = 0, t = 0) => {
    const c = lin(hex), C = Math.cos(turn), S = Math.sin(turn), W = w / 2, D = d / 2, k = 1 - t;
    const P = (a, b, u) => { const s = b ? k : 1, X = a * W * s, Z = u * D * s; return [x + X * C + Z * S, y + b * h, z - X * S + Z * C]; };
    const N = (a, b, u) => [a * C + u * S, b, -a * S + u * C];
    quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [0, 1, 0], c, e);
    quad(P(-1, 0, -1), P(1, 0, -1), P(1, 0, 1), P(-1, 0, 1), [0, -1, 0], c, e);
    quad(P(-1, 0, 1), P(1, 0, 1), P(1, 1, 1), P(-1, 1, 1), N(0, 0, 1), c, e);
    quad(P(1, 0, -1), P(-1, 0, -1), P(-1, 1, -1), P(1, 1, -1), N(0, 0, -1), c, e);
    quad(P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1), N(1, 0, 0), c, e);
    quad(P(-1, 0, -1), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, -1), N(-1, 0, 0), c, e);
    if (y < .06 && y >= 0 && h > .12) G.foot.push([x, z, w, d, turn]);
  };
  const cyl = (x, y, z, r, h, hex, e = 0, r2 = r, seg = 22) => {
    const c = lin(hex), T = i => i / seg * Math.PI * 2;
    for (let i = 0; i < seg; i++) {
      const a = T(i), b = T(i + 1), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), s = (r - r2) / h;
      const A = [x + ca * r, y, z + sa * r], B = [x + cb * r, y, z + sb * r], A2 = [x + ca * r2, y + h, z + sa * r2], B2 = [x + cb * r2, y + h, z + sb * r2];
      put(B, [cb, s, sb], c, e); put(A, [ca, s, sa], c, e); put(A2, [ca, s, sa], c, e);
      put(B, [cb, s, sb], c, e); put(A2, [ca, s, sa], c, e); put(B2, [cb, s, sb], c, e);
      put([x, y + h, z], [0, 1, 0], c, e); put(B2, [0, 1, 0], c, e); put(A2, [0, 1, 0], c, e);
      put([x, y, z], [0, -1, 0], c, e); put(A, [0, -1, 0], c, e); put(B, [0, -1, 0], c, e);
    }
    if (y < .06 && y >= 0 && h > .12) G.foot.push([x, z, r * 2, 0, 0]);
  };
  const ball = (x, y, z, r, hex, e = 0, sy = 1) => {
    const c = lin(hex), m = r < .2 ? 5 : 9, n = r < .2 ? 8 : 14, p = (i, j) => { const a = i / m * Math.PI, b = j / n * Math.PI * 2; return [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)]; };
    const q = d => put([x + d[0] * r, y + d[1] * r * sy, z + d[2] * r], d, c, e);
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const a = p(i, j), b = p(i + 1, j), d = p(i + 1, j + 1), f = p(i, j + 1); q(a); q(d); q(b); q(a); q(f); q(d); }
  };
  const pane = (a, b, c, d, n) => { for (const p of [a, b, c, a, c, d]) G.glass.push(...p, ...n); };

  // A fixed "random" so the model is the same on every visit
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const SAND = 0xd9ccb7, PALE = 0xece3d3, DEEP = 0xb7a88f, DARK = 0x2a2520, WOOD = 0x9a7048, LEAF = 0x5f7448, LEAF2 = 0x7b8c55, POT = 0xb0633c;
  const plant = (x, z, s = 1, y = 0) => { cyl(x, y, z, .17 * s, .34 * s, POT, 0, .22 * s, 14); for (let i = 0; i < 5; i++) { const a = i * 1.26; ball(x + Math.cos(a) * .17 * s, y + (.58 + (i % 2) * .2) * s, z + Math.sin(a) * .17 * s, .19 * s, i % 2 ? LEAF : LEAF2, 0, 1.35); } };
  const person = (x, z, top, legs = 0x3a342d, y = 0) => { cyl(x, y, z, .13, .72, legs, 0, .15, 12); cyl(x, y + .72, z, .2, .58, top, 0, .13, 12); ball(x, y + 1.47, z, .15, 0x8a5a3c); ball(x, y + 1.53, z - .02, .145, 0x1d1613); };
  const lamp = (x, z, hex = 0xffc983, drop = 1.95) => { cyl(x, drop + .24, z, .012, .5, DARK, 0, .012, 6); cyl(x, drop, z, .25, .24, hex, 1.3, .1, 18); };
  const chair = (x, z, turn, hex) => { const s = Math.sin(turn), c = Math.cos(turn); box(x, .38, z, .42, .08, .42, hex, 0, turn); box(x - s * .19, .44, z - c * .19, .42, .46, .06, hex, 0, turn); box(x, 0, z, .3, .38, .3, 0x5b4632, 0, turn); };
  const screen = (x, y, z, w, h, hex, turn = 0) => { box(x, y, z, w + .06, h + .06, .05, DARK, 0, turn); box(x + Math.sin(turn) * .035, y + .03, z + Math.cos(turn) * .035, w, h, .02, hex, 1.3, turn); };

  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[i * 4 + j] += b[i * 4 + k] * a[k * 4 + j]; return o; };
  const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const look = (e, t) => { const z = norm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]; };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };

  const TAN = Math.tan(13 * Math.PI / 180);
  const program = (gl, v, f, attrs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h) || 'shader'); gl.attachShader(p, h); } attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p); const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  const camera = c => { const e = [c.at[0] + Math.sin(c.yaw) * Math.cos(c.pitch) * c.dist, c.at[1] + Math.sin(c.pitch) * c.dist, c.at[2] + Math.cos(c.yaw) * Math.cos(c.pitch) * c.dist], n = Math.max(3, c.dist - 36), f = c.dist + 90; return { eye: e, V: mul([1 / (TAN * c.asp), 0, 0, 0, 0, 1 / TAN, 0, 0, -c.sx, -c.sy, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0], look(e, c.at)) }; };
  return { group, box, cyl, ball, pane, rnd, plant, person, lamp, chair, screen, mul, look, norm, cross, clamp, mix, ease, TAN, camera, program, now: () => G };
})();
