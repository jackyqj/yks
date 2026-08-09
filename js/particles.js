/* YKS particles — vanilla canvas field (no three.js). Water, bamboo, fire embers + glowing core. */
(() => {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, dpr = 1;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Particles. Each: px,py,nx,ny (normalized -1..1), sp seed, ph phase, amp.
  const water = [];
  const bamboo = [];
  const fire = [];
  const BN = 14, PN = 64;

  function seed() {
    const n = (n0, n1) => Math.random() * (n1 - n0) + n0;
    for (let i = 0; i < 320; i++) water.push({ px: n(-1, 1), py: n(-1, 1), sp: n(0.2, 0.5), ph: n(0, 6.28), amp: n(2, 6) });
    for (let s = 0; s < BN; s++) {
      const ang = (s / BN) * Math.PI * 2;
      const rad = n(0.25, 0.75);
      for (let p = 0; p < PN; p++) {
        bamboo.push({ cx: Math.cos(ang) * rad, cz: Math.sin(ang) * rad, sp: n(0.5, 1.3), ph: n(0, 6.28), y0: n(-1, 1) });
      }
    }
    for (let i = 0; i < 220; i++) fire.push({ x0: n(-0.55, 0.55), z0: n(-0.4, 0.4), sp: n(1.1, 2.9), ph: n(0, 6.28), amp: n(2, 6) });
  }

  function drawGlow(x, y, r, color, c1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.3, c1);
    g.addColorStop(1, color.replace('ALPHA', '0'));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.283);
    ctx.fill();
  }

  function wrap(y) { return ((y + 1) % 2 + 2) % 2 - 1; }

  function frame(t) {
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2 + mouse.x * 20;
    const cy = H / 2 + mouse.y * 14;

    // Water — cyan, wide sinusoidal drift
    for (const p of water) {
      const x = (cx + (p.px * W * 0.5) + Math.sin(t * p.sp * 2 + p.py * 5) * p.amp);
      const y = (cy + (p.py * H * 0.5) + Math.cos(t * p.sp * 1.5 + p.px * 4) * p.amp * 0.6);
      drawGlow(x, y, 1.4, 'rgba(94,200,240,ALPHA)', 'rgba(94,200,240,0.9)');
    }

    // Bamboo — green vertical strands, rise + sway
    for (let i = 0; i < bamboo.length; i++) {
      const b = bamboo[i];
      let y = wrap(b.y0 + t * b.sp * 0.12);
      const x = cx + b.cx * W * 0.5 + Math.sin(t * 0.6 + b.ph) * 4;
      const z = cy + b.cz * H * 0.5 + Math.cos(t * 0.5 + b.ph) * 3;
      const px = x + Math.sin(t * 1.2 + b.ph) * 2;
      drawGlow(px, z + y * H * 0.45, 1.0, 'rgba(79,212,154,ALPHA)', 'rgba(79,212,154,0.9)');
    }

    // Fire — golden embers rising
    for (const p of fire) {
      const y = wrap(p.z0 + t * p.sp * 0.1);
      const x = cx + p.x0 * W * 0.5 + Math.sin(t * 1.2 + p.ph) * p.amp;
      const yy = cy + y * H * 0.45;
      drawGlow(x, yy, 1.7, 'rgba(251,191,36,ALPHA)', 'rgba(251,191,36,0.95)');
    }

    // Core — pulsing golden dot + halo
    const pulse = 1 + Math.sin(t * 1.5) * 0.13;
    const coreR = 5 * pulse;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 40 * pulse);
    g.addColorStop(0, 'rgba(255,240,200,0.9)');
    g.addColorStop(0.4, 'rgba(251,191,36,0.4)');
    g.addColorStop(1, 'rgba(251,191,36,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 40 * pulse, 0, 6.283);
    ctx.fill();
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, 6.283);
    ctx.fill();

    if (!reduced) requestAnimationFrame(frame);
  }

  function onMove(e) {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  }
  window.addEventListener('mousemove', onMove);
  window.addEventListener('resize', resize);

  let t0;
  function loop(ts) {
    if (t0 === undefined) t0 = ts;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    frame((ts - t0) / 1000);
  }

  resize();
  seed();
  if (reduced) { frame(0); }
  else { requestAnimationFrame(loop); }
})();
