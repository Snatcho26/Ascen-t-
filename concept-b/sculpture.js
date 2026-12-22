// ============================================================================
// ASCEN-T Concept B — Real-Time 3D Sculptural Architectural Monolith Stage
// True shaded 3D prisms, painter's depth sorting, phase morphing, mouse orbit
// Zero external dependencies | 60fps | DPR capped | Reduced-motion safe
// ============================================================================
(function () {
  const canvas = document.getElementById('monolithCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, dpr = 1;
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  let scrollP = 0;
  let activePhase = 'consult';

  // Target elevation states for the 5 interlocking architectural monoliths per phase
  const phaseTargets = {
    consult: [0, 32, 18, -12, 46],
    build: [48, 0, 62, 22, 12],
    transform: [24, 68, 86, 52, 92]
  };

  const monoliths = [
    { x: -118, z: -20, w: 66, d: 66, h: 128, curY: 0, fillTop: '#F4F7F8', fillSideA: '#DCE5E8', fillSideB: '#C3D1D6', edge: '#0E2F38', pin: '#F0B323' },
    { x: -34, z: 36, w: 72, d: 52, h: 172, curY: 32, fillTop: '#17808C', fillSideA: '#0E2F38', fillSideB: '#082128', edge: '#17808C', pin: '#8DC63F' },
    { x: 46, z: -18, w: 64, d: 72, h: 218, curY: 18, fillTop: '#FFFFFF', fillSideA: '#DDE6E9', fillSideB: '#BFD0D5', edge: '#0E2F38', pin: '#3E9E3A' },
    { x: -64, z: -84, w: 80, d: 56, h: 150, curY: -12, fillTop: '#0E2F38', fillSideA: '#0A252C', fillSideB: '#06181D', edge: '#17808C', pin: '#C9780B' },
    { x: 112, z: 32, w: 54, d: 54, h: 138, curY: 46, fillTop: '#1E8E9B', fillSideA: '#136973', fillSideB: '#0E2F38', edge: '#0E2F38', pin: '#F0B323' }
  ];

  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = r.width;
    height = r.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rotY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }

  function rotX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }

  function proj(p, scaleWorld) {
    const fov = 860;
    const camZ = 420 - scrollP * 90;
    const s = fov / Math.max(180, fov + p.z + camZ);
    return {
      x: width * 0.5 + p.x * s * scaleWorld,
      y: height * 0.43 + p.y * s * scaleWorld,
      s
    };
  }

  function render(t) {
    ctx.clearRect(0, 0, width, height);
    const scaleWorld = width < 520 ? 0.78 : (width < 800 ? 0.96 : 1.24);

    mx += (tmx - mx) * 0.055;
    my += (tmy - my) * 0.055;

    const ay = -0.62 + mx * 0.38 + Math.sin(t * 0.00025) * 0.08 + scrollP * 0.25;
    const ax = 0.34 - my * 0.16;

    // Architectural drafting floor grid
    ctx.save();
    ctx.strokeStyle = 'rgba(14, 47, 56, 0.08)';
    ctx.lineWidth = 1;
    const gridCount = 6;
    for (let i = -gridCount; i <= gridCount; i++) {
      const p1 = proj(rotX(rotY({ x: i * 48, y: 120, z: -260 }, ay), ax), scaleWorld);
      const p2 = proj(rotX(rotY({ x: i * 48, y: 120, z: 260 }, ay), ax), scaleWorld);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();

      const p3 = proj(rotX(rotY({ x: -260, y: 120, z: i * 48 }, ay), ax), scaleWorld);
      const p4 = proj(rotX(rotY({ x: 260, y: 120, z: i * 48 }, ay), ax), scaleWorld);
      ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.stroke();
    }
    ctx.restore();

    const targets = phaseTargets[activePhase] || phaseTargets.consult;

    // Build all shaded 3D faces across all 5 monoliths
    const faces = [];

    monoliths.forEach((m, idx) => {
      const bob = reducedMotion ? 0 : Math.sin(t * 0.00055 + idx * 1.1) * 5;
      m.curY += (targets[idx] - m.curY) * (reducedMotion ? 1 : 0.065);
      const yBottom = 112 - m.curY * 0.35 + bob;
      const yTop = yBottom - m.h;
      const hw = m.w / 2, hd = m.d / 2;

      const corners = [
        { x: m.x - hw, y: yTop, z: m.z - hd },    // 0 back-left top
        { x: m.x + hw, y: yTop, z: m.z - hd },    // 1 back-right top
        { x: m.x + hw, y: yTop, z: m.z + hd },    // 2 front-right top
        { x: m.x - hw, y: yTop, z: m.z + hd },    // 3 front-left top
        { x: m.x - hw, y: yBottom, z: m.z - hd }, // 4
        { x: m.x + hw, y: yBottom, z: m.z - hd }, // 5
        { x: m.x + hw, y: yBottom, z: m.z + hd }, // 6
        { x: m.x - hw, y: yBottom, z: m.z + hd }  // 7
      ].map(pt => rotX(rotY(pt, ay), ax));

      const def = [
        { ids: [0, 1, 2, 3], color: m.fillTop, isTop: true, pin: m.pin },
        { ids: [3, 2, 6, 7], color: m.fillSideA },
        { ids: [2, 1, 5, 6], color: m.fillSideB },
        { ids: [0, 3, 7, 4], color: m.fillSideB },
        { ids: [1, 0, 4, 5], color: m.fillSideA }
      ];

      def.forEach(f => {
        const pts3 = f.ids.map(id => corners[id]);
        // Backface normal cull (screen-space winding check)
        const p2 = pts3.map(pt => proj(pt, scaleWorld));
        const cross = (p2[1].x - p2[0].x) * (p2[2].y - p2[1].y) - (p2[1].y - p2[0].y) * (p2[2].x - p2[1].x);
        if (cross > 0 && !f.isTop) return;
        const avgZ = pts3.reduce((s, p) => s + p.z, 0) / 4;
        faces.push({ p2, color: f.color, avgZ, edge: m.edge, isTop: f.isTop, pin: f.pin });
      });
    });

    // Painter's depth sort (farthest first)
    faces.sort((a, b) => b.avgZ - a.avgZ);

    faces.forEach(f => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(f.p2[0].x, f.p2[0].y);
      for (let i = 1; i < f.p2.length; i++) ctx.lineTo(f.p2[i].x, f.p2[i].y);
      ctx.closePath();
      ctx.fillStyle = f.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(14, 47, 56, 0.22)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Judicious single chromatic bevel pin on top edge
      if (f.isTop) {
        ctx.beginPath();
        ctx.moveTo(f.p2[2].x, f.p2[2].y);
        ctx.lineTo(f.p2[3].x, f.p2[3].y);
        ctx.strokeStyle = f.pin;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function loop(t) {
    render(t);
    window.requestAnimationFrame(loop);
  }

  window.setMonolithPhase = function (phase) {
    activePhase = phase;
    if (reducedMotion) render(0);
  };

  resize();
  window.addEventListener('resize', () => {
    resize();
    if (reducedMotion) render(0);
  });

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion) return;
    tmx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
    tmy = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    if (reducedMotion) render(0);
  }, { passive: true });

  if (reducedMotion) {
    render(0);
  } else {
    window.requestAnimationFrame(loop);
  }
})();
