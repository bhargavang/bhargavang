// The opening scene, drawn with WebGL2 and no library. An auto drives down one Bangalore street; every shop on it is a project, and the metro runs behind.
window.STREET = canvas => {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const K = window.KIT, { group, box, cyl, ball, pane, rnd, plant, person, lamp, chair, screen, mul, look, norm, clamp, mix, ease, TAN } = K;
  const SAND = 0xd9ccb7, PALE = 0xece3d3, DEEP = 0xb7a88f, DARK = 0x2a2520, WOOD = 0x9a7048, LEAF = 0x5f7448, LEAF2 = 0x7b8c55, POT = 0xb0633c;
  /* ---------- One storey: slab, back walls, glass front, lift door ---------- */
  const W = 12, D = 9, H = 3, HIGH = 2.7;
  const storey = (floor, wall, planters) => {
    const g = group(7, 5.5);
    box(0, -.3, 0, W + 1, .29, D + 1, PALE);
    box(0, -.31, 0, W - .1, .01, D - .1, 0xffd9a6, .32); // the lit ceiling of the floor below
    box(0, -.01, 0, W - .02, .012, D - .02, floor);
    box(0, 0, -D / 2 + .1, W, HIGH, .2, wall); box(-W / 2 + .1, 0, 0, .2, HIGH, D, wall);
    for (let i = 0; i <= 8; i++) box(-W / 2 + i * 1.5, 0, D / 2, i % 4 ? .06 : .2, HIGH, i % 4 ? .08 : .2, i % 4 ? 0x4a4036 : SAND);
    for (let i = 1; i < 6; i++) box(W / 2, 0, D / 2 - i * 1.5, .08, HIGH, .06, 0x4a4036);
    box(W / 2, 0, -D / 2 + .1, .2, HIGH, .2, SAND);
    box(0, 0, D / 2, W, .1, .1, 0x4a4036); box(W / 2, 0, 0, .1, .1, D, 0x4a4036);
    const x = W / 2, z = D / 2;
    pane([-x, 0, z], [x, 0, z], [x, HIGH, z], [-x, HIGH, z], [0, 0, 1]);
    pane([x, 0, z], [x, 0, -z], [x, HIGH, -z], [x, HIGH, z], [1, 0, 0]);
    for (const [a, b] of planters) { box(a, 0, D / 2 + .3, b, .3, .32, DEEP); for (let i = 0; i < b * 3.2; i++) ball(a - b / 2 + .15 + i / 3.2, .36 + rnd() * .12, D / 2 + .3 + rnd() * .16, .17 + rnd() * .09, i % 3 ? LEAF : LEAF2); }
    // Lift
    box(4.75, 0, -3.75, 1.7, HIGH, 1.1, SAND); box(4.75, 0, -3.18, 1, 2.1, .06, 0x8d8374); box(4.75, 0, -3.14, .03, 2.1, .02, DARK); box(4.75, 2.25, -3.16, .36, .14, .05, 0xffb45e, 2);
    return g;
  };

  const saf = 0xdf9427, dine = storey(0x74482b, 0x4d2f22, [[-3, 5.2], [3.8, 3]]);
  for (let i = 0; i < 14; i++) box(-5.4 + i * .83, .002, 0, .02, .012, D - .3, 0x5d3820);
  const table = (x, z, n, o) => { cyl(x, 0, z, .28, .06, DARK); cyl(x, .06, z, .06, .64, DARK, 0, .06, 10); cyl(x, .68, z, .66, .07, 0xf6eedd); for (let i = 0; i < n; i++) { const a = o + i / n * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); chair(x + s * .98, z + c * .98, a + Math.PI, saf); cyl(x + s * .4, .75, z + c * .4, .15, .025, 0xc9732b, .15, .17, 14); } ball(x, .84, z, .07, 0xffd28a, 3); lamp(x, z, 0xffbe6b, 2); };
  table(-3.9, 2.2, 4, .4); table(-.9, 2.6, 4, 1); table(-1.7, -.1, 3, .2); table(2.1, 2.4, 4, .7); table(4.5, .8, 3, .9);
  person(-3.05, 2.9, 0x8f3b2c); person(2.75, 3.15, 0x33507a);
  box(-2.4, 0, -2.2, 5.4, 1, .6, 0x33241b); box(-2.4, 1, -2.2, 5.6, .08, .75, 0xd9ccb7); box(-2.4, 0, -3.8, 5.8, .95, .7, 0x6b5a4a); for (let i = 0; i < 4; i++) { cyl(-4.6 + i * 1.3, .95, -3.8, .27, .24, i % 2 ? 0xb9722f : 0x8d8374); cyl(-4.6 + i * 1.3, 1.19, -3.8, .24, .02, i % 2 ? 0xe0a02c : 0xb5452a, .5); }
  box(-2.4, 2, -3.9, 4.4, .3, .8, 0x9c8f7c); person(-3.8, -3, 0xf7f1e6); person(-1.2, -3, 0xf7f1e6); for (let i = 0; i < 4; i++) cyl(-4.3 + i * 1.2, 1.08, -2.2, .17, .05, 0xf6eedd);
  box(2.4, 0, -1.7, .9, 1.1, .55, 0xb0763f); screen(2.4, 1.14, -1.75, .56, .4, 0xffd28a, .25); person(2.4, -2.6, saf); plant(3.5, -2.2, 1.35); plant(-5.2, 3.7, 1.35); plant(5.2, 3.7, 1.3);

  const teal = 0x1f7a6c, care = storey(0xd8d2c4, 0xe9e6dc, [[2.9, 4.4]]);
  box(-2.7, 1.05, -4.36, 4.6, 1.5, .08, 0xfaf6ec, .15);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) box(-4.68 + c * .495, 1.16 + r * .34, -4.3, .4, .25, .05, [0xcfe3dc, teal, 0xcfe3dc, 0x67b3a2, teal][(r * 5 + c * 3) % 5], .55);
  box(-3.3, 0, -1.7, 2.6, 1.02, .75, 0xf2ede1); box(-3.3, 0, -1.3, 2.62, .7, .06, teal); box(-3.3, 1.02, -1.7, 2.75, .06, .88, WOOD); screen(-3.7, 1.1, -1.65, .6, .4, 0x9fe0d0, Math.PI); person(-3.5, -2.6, 0xf4f1ea, teal);
  for (let i = 0; i < 5; i++) chair(-4.4 + i * .8, 2.6, Math.PI, i % 2 ? teal : 0x67b3a2); person(-2.8, 1.5, 0xd2a02c); box(-3.6, .01, 1.3, 3.4, .014, 2, 0xbcd6ce);
  for (const z of [-1.6, 1.4]) box(3.1, 0, z, 5.4, 1.5, .1, 0xf6f2e8); box(.4, 0, .75, .1, 1.5, 1.3, 0xf6f2e8); box(.4, 0, 3.75, .1, 1.5, 1.2, 0xf6f2e8);
  for (const [z, c] of [[.1, teal], [3, 0x67b3a2]]) { box(4.5, .3, z, 2, .22, .8, 0xffffff); box(4.5, 0, z, 1.7, .3, .55, 0x9aa7a4); box(5.3, .52, z, .4, .1, .6, c); box(1.9, 0, z - .5, 1.1, .72, .55, WOOD); screen(1.9, .76, z - .55, .5, .34, 0x9fe0d0); person(3, z, 0xf7f5ef, teal); chair(1.9, z + .35, Math.PI, c); }
  plant(-5.1, 3.7, 1.3); plant(-.4, 3.8, 1.2); lamp(-3.3, -.6, 0xffe3bd, 2.2); lamp(3.2, .1, 0xffe3bd, 2.2); lamp(3.2, 3, 0xffe3bd, 2.2);

  const kora = storey(0xc9a27c, 0xeadfcd, [[-2.6, 4.6]]);
  const dress = (x, y, z, hex, turn = 0) => { box(x, y, z, .56, .62, .2, hex, 0, turn, .36); box(x, y + .62, z, .36, .36, .16, hex, 0, turn, -.15); };
  const cloth = [0xd9772f, 0x2f4470, 0xd2a02c, 0xf3ece0, 0xa63f35, 0x3f6b5b];
  const rail = (x, z, n, along, s) => { const L = n * .36 + .3; for (const e of [-1, 1]) cyl(x + (along ? 0 : e * L / 2), 0, z + (along ? e * L / 2 : 0), .03, 1.5, 0x8a6a45, 0, .03, 8); box(x, 1.48, z, along ? .05 : L, .05, along ? L : .05, 0x8a6a45); for (let i = 0; i < n; i++) { const o = -L / 2 + .33 + i * .36; dress(x + (along ? 0 : o), .46, z + (along ? o : 0), cloth[(i + s) % 6], along ? 0 : Math.PI / 2); } };
  rail(-4.6, -.2, 9, true, 0); rail(-1.2, -3.5, 10, false, 2); rail(-2.2, .9, 6, false, 4);
  box(1.5, 0, 1.4, 3, .22, 2, PALE); for (const [x, c] of [[.8, 0xd9772f], [2.2, 0x2f4470]]) { cyl(x, .22, 1.4, .04, .5, DARK, 0, .04, 8); box(x, .6, 1.4, .95, .85, .7, c, 0, .4, .52); box(x, 1.42, 1.4, .44, .5, .3, c, 0, .4, -.12); ball(x, 2.1, 1.4, .13, WOOD); }
  box(4.3, 0, -1.4, 1.15, 2.1, .1, 0x8a6a45, 0, .3); box(4.32, .1, -1.34, .95, 1.88, .04, 0xcfdbe0, .3, .3);
  box(2.1, 0, -2.6, 2.2, 1, .7, WOOD); box(2.1, 1, -2.6, 2.3, .06, .8, PALE); box(1.7, 1.06, -2.5, .2, .34, .04, 0x57c07b, 1.8, .3); box(2.7, 1.06, -2.6, .42, .3, .32, 0xd2a02c); person(2.1, -3.4, 0xa63f35); person(4.5, -.2, 0xe7dcc8, 0x2f4470);
  for (let k = 0; k < 3; k++) { box(-5.55, .7 + k * .6, 3.1, .5, .05, 1.8, 0x8a6a45); for (let i = 0; i < 4; i++) box(-5.5, .75 + k * .6, 2.45 + i * .42, .36, .13 + (i + k) % 3 * .08, .34, cloth[(i + k) % 6]); }
  box(1.5, .01, 1.4, 4, .014, 3, 0xe3cfae); lamp(.2, -.7, 0xffd9a0, 2.1); lamp(2.6, -.9, 0xffd9a0, 2.1); lamp(-2.2, -1.2);

  const coral = 0xe0745a, budget = storey(0x4a433c, 0x5d5349, [[2.4, 5.4]]);
  for (let i = 0; i < 5; i++) {
    const x = -3.9 + i * 1.62; box(x, 0, -2.7, 1.05, 1.85, .95, 0x2c2825); box(x, 1.85, -2.7, 1.12, .06, 1.02, SAND);
    for (let k = 0; k < 5; k++) { box(x, .25 + k * .31, -2.2, .85, .2, .04, 0x3c3631); box(x - .3, .32 + k * .31, -2.17, .07, .06, .03, (i + k) % 3 ? 0x8fd0a4 : coral, 2.6); box(x + .1, .33 + k * .31, -2.17, .4, .03, .03, coral, (i * 2 + k) % 4 ? .5 : 2); }
  }
  box(-.65, 0, -.75, 8.6, .5, .72, 0x6b6156); box(-.65, .5, -.75, 8.6, .06, .52, DARK);
  for (let i = 0; i < 9; i++) box(-4.6 + i * .98, .56, -.75, .32, .28, .32, [coral, SAND, 0xd9a441][i % 3], .25, rnd() * .5);
  for (const s of [-1, 1]) box(-2.6 + s * 1.05, 0, 2, .34, 2.2, .5, SAND); box(-2.6, 2.05, 2, 2.44, .34, .5, SAND); box(-2.6, 2.14, 2.27, 1.7, .14, .03, coral, 2.4);
  for (const s of [-1, 1]) box(-2.6 + s * .82, 0, 2.7, .12, .95, .12, 0x9c8f7c); box(-2.6, .78, 2.7, 1.55, .08, .06, coral, 1.2);
  person(-2.6, 3.5, 0x9db0b7); person(-1.9, .7, coral);
  for (let i = 0; i < 3; i++) cyl(2.5, .02 + i * .42, 1.7, .72, .36, i % 2 ? 0xcfc0a6 : 0xb7a88f, 0); cyl(2.5, 1.28, 1.7, .5, .05, coral, 1.6);
  for (let i = 0; i < 6; i++) for (let k = 0; k < 1 + (i * 3) % 5; k++) cyl(4.1 + (i % 3) * .46, k * .09, 1.3 + Math.floor(i / 3) * .52, .19, .075, 0xd9a441, .15, .19, 16);
  lamp(-2.6, 0, 0xffc08a, 2.1); lamp(2.5, .3, 0xffc08a, 2.1);


  // The rooms were lit from above for the building; here each gets an upper storey and an awning, in its own colour
  const windows = (n, y, z, lit) => { for (let i = 0; i < n; i++) { const x = -5.2 + i * 10.4 / (n - 1), on = lit(i); box(x, y, z, 1.15, 1.5, .1, 0x4a4036); box(x, y + .08, z + .04, .98, 1.32, .06, on ? 0xffcf8f : 0x2c3036, on ? .9 : 0); box(x, y + .08, z + .08, .05, 1.32, .04, 0x4a4036); box(x, y - .1, z + .1, 1.4, .1, .4, PALE); } };
  const upper = (wall, trim, floors, seedy) => { const g = group(7, 5.5); box(0, 0, 0, 13, .3, 10, PALE); box(0, -.01, 0, 11.9, .01, 8.9, 0xffd9a6, .32);
    for (let f = 0; f < floors; f++) { const y = .3 + f * 2.7; box(0, y, -.2, 12, 2.7, 8.6, wall); windows(6, y + .6, 4.1, i => (i * 7 + f * 3 + seedy) % 3 !== 0); box(0, y + 2.55, -.1, 12.5, .18, 9.1, trim); }
    const y = .3 + floors * 2.7; box(0, y, 4.1, 12.3, .6, .16, wall); box(6.05, y, 0, .16, .6, 8.2, wall); cyl(-3.5, y, -1, .9, 1.7, 0x26221f, 0, .9, 24); cyl(-3.5, y + 1.7, -1, .9, .25, 0x26221f, 0, .3, 24); box(3.8, y, -1.4, 2, 1.5, 2, wall); plant(1, 3, 1.4, y); plant(4.9, 3.2, 1.5, y); return g; };
  const ups = [upper(0xb5774a, PALE, 1, 0), upper(0xd8d9cc, 0x1f7a6c, 2, 1), upper(0xdcb99a, 0xa63f35, 1, 2), upper(0x7a6d60, 0xe0745a, 2, 4)];
  const awn = [0xdf9427, 0x1f7a6c, 0xa63f35, 0x4b4038].map(c => { const g = group(7, 5.5); for (let i = 0; i < 14; i++) for (let k = 0; k < 4; k++) box(-5.85 + i * .9, 2.55 - k * .13, 5 + k * .36, .9, .07, .38, i % 2 ? c : PALE); return g; });
  const shops = [dine, care, kora, budget];

  const ground = group(70, 70);
  box(30, -.62, 0, 260, .02, 90, 0x93866f); box(30, -.6, 1.4, 260, .3, 14, 0xc3b59c); box(30, -.6, 11.4, 260, .02, 5.4, 0x5d554a); for (let i = -20; i < 50; i++) box(i * 2.6, -.575, 11.4, 1.2, .01, .1, SAND);
  for (let i = 0; i < 40; i++) box(-40 + i * 4, -.3, 8.35, 3.9, .04, .12, i % 2 ? 0x2a2520 : 0xe0c36a);
  const tree = (x, z, s) => { cyl(x, -.6, z, .22 * s, 2.9 * s, 0x6d5540, 0, .13 * s, 12); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = Math.sqrt(i / 11) * 1.75 * s; ball(x + Math.cos(a) * r, (2.9 - r * .2 / s + rnd() * .7) * s, z + Math.sin(a) * r, (.95 - i * .025) * s, i % 3 ? LEAF : LEAF2, 0, .72); for (let k = 0; k < 5; k++) { const b = a + k * 1.9, e = (.95 - i * .025) * s, u = .35 + rnd() * .45; ball(x + Math.cos(a) * r + Math.cos(b) * e * u, (3.25 - r * .2 / s) * s + e * .72 * Math.sqrt(1 - u * u), z + Math.sin(a) * r + Math.sin(b) * e * u, .08 * s, 0xc9623a); } } };
  [[-10.5, 4.6, 1.5], [-18, 3, 1.7], [10.2, 3.6, 1.3], [30, 4, 1.45], [50.2, 3.4, 1.35], [71, 4.4, 1.6], [79, 1, 1.9]].forEach(t => tree(...t));
  for (const x of [-10, 10, 30, 50, 70]) { cyl(x, -.4, 8, .06, 4.2, DARK, 0, .045, 8); box(x, 3.75, 8.35, .1, .07, .8, DARK); box(x, 3.67, 8.65, .22, .08, .34, 0xffd89c, 3); }
  // Neighbours further back
  for (let i = 0; i < 9; i++) { const x = -24 + i * 14 + rnd() * 3, h = 7 + rnd() * 8; box(x, -.6, -17, 9, h, 5, i % 2 ? 0x5e554a : 0x6f6456); for (let k = 0; k < h - 2; k += 1.7) for (let j = 0; j < 5; j++) if (rnd() > .5) box(x - 3.3 + j * 1.65, .6 + k, -14.46, .7, .9, .06, 0xffc27a, .55); }
  // Metro line
  box(30, 9.2, -10.6, 260, .7, 3.2, 0xa59a88); for (const z of [-9.1, -12.1]) box(30, 9.9, z, 260, .5, .14, 0xa59a88); for (let i = -2; i < 9; i++) { cyl(-10 + i * 20, -.6, -10.6, .7, 9.2, 0x9b907e, 0, .7, 18); box(-10 + i * 20, 8.5, -10.6, 1.6, .7, 3, 0x9b907e, 0, 0, -.2); }
  const scooter = (x, z, c, t) => { box(x, -.1, z, 1.15, .32, .3, c, 0, t); box(x, .2, z, .6, .14, .28, DARK, 0, t); const a = Math.cos(t) * .55, b = -Math.sin(t) * .55; box(x + a, -.1, z + b, .12, .95, .3, c, 0, t); for (const s of [-1, 1]) { box(x + a * s, -.3, z + b * s, .42, .42, .12, 0x1a1715, 0, t); } };
  scooter(-3, 7.2, 0xb5452a, .5); scooter(-1.9, 7.2, 0x33507a, .5); scooter(24.4, 7.3, 0x5f7448, .4); scooter(44, 7.3, 0xd2a02c, .6);
  person(3.6, 7, 0xa63f35, DARK, -.3); person(4.3, 7.2, 0x4f7180, DARK, -.3); person(16.6, 7.2, 0xf4f1ea, DARK, -.3); person(37.4, 7, 0xd2a02c, DARK, -.3); person(43, 6.8, 0x9b4a6b, DARK, -.3); person(62.6, 7, 0x4f7180, DARK, -.3); person(56.6, 7.3, SAND, DARK, -.3);
  // Tea stall between the clinic and the clothes shop
  box(30.6, -.3, 6.2, 2.4, 1.1, .9, 0x3d6b6b); box(30.6, 2, 6.2, 2.9, .1, 1.7, 0xa63f35); for (const s of [-1, 1]) cyl(30.6 + s * 1.2, .8, 6.5, .03, 1.2, DARK, 0, .03, 6); cyl(30.1, .8, 6.2, .24, .3, 0xcfc3ae); cyl(31, .8, 6.2, .16, .22, 0xcfc3ae); ball(30.6, 1.75, 6.4, .1, 0xffd28a, 3); person(30.6, 5.3, 0xf0e7d6, DARK, -.3); person(32.3, 6.8, 0x33507a, DARK, -.3);

  const auto = group(3, 3);
  box(0, .3, 0, 2.1, .55, 1.15, 0x3d6b43); box(-.2, .85, 0, 1.6, .7, 1.1, 0x1f1b18, 0, 0, .06); box(-.2, 1.5, 0, 1.75, .16, 1.2, 0xe0b12f); box(1.05, .3, 0, .5, .8, .95, 0xe0b12f, 0, 0, .25);
  box(.75, .95, 0, .06, .55, 1, 0xb8c7cb, .3); box(1.3, .5, 0, .06, .16, .2, 0xfff0c9, 4); box(-1.06, .5, .4, .04, .1, .16, 0xd8412f, 3); for (const [x, z] of [[-.65, .55], [-.65, -.55], [1, 0]]) { cyl(x, .02, z, .27, .1, 0x1a1715); box(x, .02, z, .5, .5, .12, 0x1a1715); }


  const metro = group(3, 3);
  for (let i = 0; i < 4; i++) { const x = i * 7.6; box(x, 0, 0, 7.3, 2, 2.3, 0xd6d2ca); box(x, .3, 1.16, 7.3, .3, .03, 0x7a4a8c, .3); for (let k = 0; k < 6; k++) box(x - 2.9 + k * 1.16, .85, 1.16, .9, .75, .04, 0xffe0ad, 1.1); } box(26.5, .5, 0, .1, .9, 1.8, 0x26303a);

  const groups = [ground, auto, metro]; shops.forEach((g, i) => { g.x = i * 20; g.y = 0; g.shop = i; ups[i].x = awn[i].x = i * 20; ups[i].y = 2.7; awn[i].y = .15; groups.push(g, ups[i], awn[i]); });
  ground.y = 0; for (let i = 0; i < 4; i++) ground.foot.push([i * 20, 0, 13, 10, 0]);
  const VS = `#version 300 es
in vec3 p,n,c;in float e;uniform mat4 V,S;uniform vec3 M;out vec3 P,N,C,L;out vec4 Q;out float E;
void main(){L=p;P=p+M;N=n;C=c;E=e;Q=S*vec4(P+n*.03,1.);gl_Position=V*vec4(P,1.);}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 P,N,C,L;in vec4 Q;in float E;out vec4 o;
uniform sampler2DShadow H;uniform sampler2D A;uniform vec3 eye,sun,sunC,skyC,lowC;uniform vec2 R;uniform float glow,day,isG,isF,px,cx;
float sh(){vec3 q=Q.xyz*.5+.5;float s=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)s+=texture(H,vec3(q.xy+vec2(i,j)*px,q.z-.0012));return s/25.;}
void main(){vec3 n=normalize(N);
 vec3 l=mix(lowC,skyC,n.y*.5+.5);
 float ao=1.;if(n.y>.9&&L.y<.05&&isG<.5||isG>.5&&n.y>.9&&L.y<-.25)ao=texture(A,L.xz/(2.*R)+.5).r;
 if(abs(n.y)<.5)ao*=mix(.62,1.,smoothstep(0.,.55,L.y+isG*.6));
 l*=ao;l+=sunC*max(dot(n,sun),0.)*sh()*mix(ao,1.,.5);
 vec3 w=vec3(1.,.68,.38);
 if(isF>.5){for(int i=0;i<3;i++){vec3 d=vec3(float(i)*3.8-3.8,2.45,.4)-L;float r=dot(d,d);l+=w*glow*(max(dot(n,normalize(d)),0.)*.8+.2)*ao/(1.+r*.2);}}
 if(isG>.5){float X=P.x-20.*clamp(floor(P.x/20.+.5),0.,3.);vec2 d=max(abs(vec2(X,P.z))-vec2(6.,4.5),0.);l+=w*glow*.75*step(3.,P.z)*exp(-dot(d,d)*.05)*max(n.y,.3)*ao;
  float Y=P.x-20.*floor(P.x/20.);for(int i=0;i<2;i++){vec3 k=vec3(i==0?10.:30.,3.6,8.4)-vec3(Y,P.y,P.z);l+=w*glow*2.2*max(dot(n,normalize(k)),0.)/(1.+dot(k,k)*.2);}
  vec3 h=P-vec3(cx,0.,10.3);if(h.x>0.)l+=vec3(1.,.86,.6)*1.6*exp(-h.x*.17)*smoothstep(1.,.2,abs(h.z)/(.8+h.x*.42))*max(n.y,.2);}
 vec3 c=C*l+C*E*mix(1.,.45,day);
 c=c*(1.+c*.12)/(1.+c*.62);c*=1.18;
 float a=1.;if(isG>.5&&L.y<-.2){a=smoothstep(-26.,-16.,P.z)*(1.-smoothstep(13.,19.,P.z));}
 o=vec4(pow(max(c,0.),vec3(1./2.2)),1.)*a;}`;
  const GV = `#version 300 es
in vec3 p,n;uniform mat4 V;uniform vec3 M;out vec3 P,N;void main(){P=p+M;N=n;gl_Position=V*vec4(P,1.);}`;
  const GF = `#version 300 es
precision highp float;in vec3 P,N;out vec4 o;uniform vec3 eye;uniform float day,open;
void main(){vec3 v=normalize(eye-P);float f=pow(1.-abs(dot(v,N)),3.);float s=smoothstep(.25,.3,fract((P.x+P.z)*.11+P.y*.05))*smoothstep(.62,.56,fract((P.x+P.z)*.11+P.y*.05));
 vec3 c=mix(vec3(.55,.6,.7),vec3(.95,.97,1.),day);float a=(.05+f*.3+s*.05)*mix(.7,1.5,day)*open;o=vec4(c*a,a);}`;
  const SV = `#version 300 es
in vec3 p;uniform mat4 S;uniform vec3 M;void main(){gl_Position=S*vec4(p+M,1.);}`;
  const SF = `#version 300 es
precision mediump float;void main(){}`;

  const main = K.program(gl, VS, FS, ['p', 'n', 'c', 'e']), glassP = K.program(gl, GV, GF, ['p', 'n']), shade = K.program(gl, SV, SF, ['p']);
  const vao = (data, sizes) => {
    const a = gl.createVertexArray(), st = sizes.reduce((x, y) => x + y) * 4; gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    sizes.reduce((o, s, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, st, o); return o + s * 4; }, 0);
    return { a, n: data.length / (st / 4) };
  };
  // Soft contact shadows: each group's footprints, blurred, drawn once into a small picture
  const contact = g => {
    const c = document.createElement('canvas'), s = c.width = c.height = g === ground ? 2048 : 256, x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); const kx = s / (2 * g.rx), kz = s / (2 * g.rz);
    x.shadowColor = 'rgba(0,0,0,.75)'; x.shadowBlur = g === ground ? 26 : s / 22; x.shadowOffsetX = 4 * s; x.fillStyle = '#000';
    for (const [a, b, w, d, t] of g.foot) { x.save(); x.translate((a + g.rx) * kx - 4 * s, (b + g.rz) * kz); x.scale(1, 1); x.rotate(-t); x.beginPath(); d ? x.rect(-w * kx / 2, -d * kz / 2, w * kx, d * kz) : x.ellipse(0, 0, w * kx / 2, w * kz / 2, 0, 0, 7); x.fill(); x.restore(); }
    if (false) { x.shadowBlur = 40; x.fillRect((24 - 7) * kx - 4 * s, (24 - 5.5) * kz, 14 * kx, 11 * kz); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  };
  for (const g of groups) { g.mesh = vao(g.v, [3, 3, 3, 1]); if (g.glass.length) g.pane = vao(g.glass, [3, 3]); g.ao = contact(g); g.v = g.glass = null; }

  const SM = innerWidth < 760 ? 1024 : 2048, smap = gl.createTexture(), fbo = gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D, smap); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, smap, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);


  // Shop signs: lettering drawn once on a canvas
  const signP = K.program(gl, `#version 300 es
in vec2 p;uniform mat4 V;uniform vec3 at;out vec2 U;void main(){U=p*.5+.5;gl_Position=V*vec4(at+vec3(p*vec2(3.6,.62),0.),1.);}`, `#version 300 es
precision mediump float;in vec2 U;uniform sampler2D T;out vec4 o;void main(){o=texture(T,vec2(U.x,1.-U.y));}`, ['p']);
  const signs = [['Saffron Table', '#6b2d14', '#ffd79a'], ['CareDesk', '#0f4a42', '#d8fff3'], ['Kora Threads', '#6d1f1c', '#ffe6cf'], ['BudgetX', '#231e1a', '#ffb39c']].map(([n, b, c]) => { const k = document.createElement('canvas'), t = gl.createTexture(); return { t, paint() { k.width = 1024; k.height = 176; const x = k.getContext('2d'); x.fillStyle = b; x.fillRect(0, 0, 1024, 176); x.strokeStyle = c; x.globalAlpha = .5; x.lineWidth = 4; x.strokeRect(12, 12, 1000, 152); x.globalAlpha = 1; x.fillStyle = c; x.font = '400 122px "EB Garamond", Georgia, serif'; x.textAlign = 'center'; x.shadowColor = c; x.shadowBlur = 18; x.fillText(n, 512, 126); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } }; });
  signs.forEach(s => s.paint()); if (document.fonts) document.fonts.ready.then(() => signs.forEach(s => s.paint()));
  const sv = gl.createVertexArray(); gl.bindVertexArray(sv); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const SUN = norm([-.5, .75, .75]);
  return { hold: .5, draw(s) {
    const { q, vw, vh, wide } = s, asp = vw / vh, mid = clamp(q), out = clamp(q - 4), X = q < 1 ? mix(4, 0, q) : (q - 1) * 20 + out * 4;
    auto.x = (q < 1 ? mix(-7, -1.5, q) : (q - 1) * 20 - 1.5) + out * 9 - (1 - s.born) * 16; auto.y = -.6; auto.z = 10.3; metro.x = 74 - q * 20; metro.y = 9.95; metro.z = -10.6;
    const D0 = wide ? 100 : 112, D1 = wide ? 44 : Math.max(46, 7.3 / (TAN * asp)), c = K.camera({ yaw: mix(.34, .3 + Math.sin(q * 3.14) * .14, mid) + s.yaw + s.tilt, pitch: mix(.1, .17, mid), dist: mix(D0, D1, mid) + out * 12, at: [X, mix(4.4, 3.3, mid), 3], sx: wide ? .27 * mid * (1 - out) : 0, sy: mix(Math.max(-1.05, Math.min(wide ? -.62 : -.7, s.peek - 11.5 / (D0 * TAN))), wide ? -.12 : .22, mid), asp }), V = c.V;
    const cx = X, S = (() => { const r = 24, a = [cx, 3, 3], v = look([a[0] + SUN[0] * 50, a[1] + SUN[1] * 50, a[2] + SUN[2] * 50], a); return mul([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / 110, 0, 0, 0, -1, 1], v); })();
    const live = groups.filter(g => g === ground || g === metro || Math.abs(g.x - X) < (q < 1 ? 46 : 34)), M = (u, g) => gl.uniform3f(u, g.x || 0, g.y, g.z || 0);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(shade.p); gl.uniformMatrix4fv(shade.u.S, false, S); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
    for (const g of live) { M(shade.u.M, g); gl.bindVertexArray(g.mesh.a); gl.drawArrays(gl.TRIANGLES, 0, g.mesh.n); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const u = main.u, dusk = 1 - clamp(q / 2.2); gl.useProgram(main.p); gl.uniformMatrix4fv(u.V, false, V); gl.uniformMatrix4fv(u.S, false, S); gl.uniform3fv(u.sun, SUN); gl.uniform3f(u.sunC, .32 + dusk * .5, .3 + dusk * .2, .34 + dusk * .04); gl.uniform3f(u.skyC, .13 + dusk * .12, .125 + dusk * .07, .135 + dusk * .08); gl.uniform3f(u.lowC, .06, .052, .048); gl.uniform1f(u.day, 0); gl.uniform1f(u.px, 1 / SM); gl.uniform1f(u.cx, auto.x + 1); gl.uniform1i(u.H, 0); gl.uniform1i(u.A, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, smap); gl.activeTexture(gl.TEXTURE1); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const g of live) { M(u.M, g); gl.uniform2f(u.R, g.rx, g.rz); gl.uniform1f(u.isG, g === ground ? 1 : 0); gl.uniform1f(u.isF, g.shop === undefined ? 0 : 1); gl.uniform1f(u.glow, g.shop === undefined ? 1.1 : 1.7); gl.bindTexture(gl.TEXTURE_2D, g.ao); gl.bindVertexArray(g.mesh.a); gl.drawArrays(gl.TRIANGLES, 0, g.mesh.n); }
    gl.useProgram(signP.p); gl.uniformMatrix4fv(signP.u.V, false, V); gl.uniform1i(signP.u.T, 1); gl.bindVertexArray(sv); signs.forEach((g, i) => { gl.bindTexture(gl.TEXTURE_2D, g.t); gl.uniform3f(signP.u.at, i * 20, 3.45, 5.12); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
    gl.useProgram(glassP.p); gl.uniformMatrix4fv(glassP.u.V, false, V); gl.uniform3fv(glassP.u.eye, c.eye); gl.uniform1f(glassP.u.day, 0); gl.uniform1f(glassP.u.open, .8); gl.depthMask(false); for (const g of live) if (g.pane) { M(glassP.u.M, g); gl.bindVertexArray(g.pane.a); gl.drawArrays(gl.TRIANGLES, 0, g.pane.n); } gl.depthMask(true);
    canvas.style.background = `linear-gradient(#0b0a09 ${mix(30, 55, 1 - dusk)}%, rgba(${Math.round(mix(28, 74, dusk))},${Math.round(mix(24, 42, dusk))},${Math.round(mix(24, 33, dusk))},1) 88%)`;
  } };
};
