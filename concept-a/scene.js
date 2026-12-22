// ============================================================================
// ASCEN-T Concept A — Real-Time 3D Architectural Glass Lattice & Ecosystem
// Zero external dependencies | 60fps | DPR capped | Reduced-motion safe
// ============================================================================
(function () {
  const canvas = document.getElementById('intelScene');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, dpr = 1;
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  let scrollProgress = 0;
  let rafId = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Faceted architectural glass planes inspired by the ascending ASCEN-T prism
  const planes = [
    { cx: 190, cy: -10, cz: -40, w: 185, h: 310, rx: 0.18, ry: -0.42, fill: 'rgba(14, 47, 56, 0.08)', stroke: 'rgba(14, 47, 56, 0.34)', accent: '#C9780B', accentAlpha: 0.65 },
    { cx: 295, cy: 35, cz: 30, w: 170, h: 255, rx: -0.14, ry: -0.62, fill: 'rgba(23, 128, 140, 0.11)', stroke: 'rgba(23, 128, 140, 0.48)', accent: '#3E9E3A', accentAlpha: 0.55 },
    { cx: 120, cy: 78, cz: -100, w: 220, h: 210, rx: 0.24, ry: 0.26, fill: 'rgba(255, 255, 255, 0.52)', stroke: 'rgba(14, 47, 56, 0.24)', accent: '#17808C', accentAlpha: 0.45 },
    { cx: 345, cy: -68, cz: -125, w: 150, h: 220, rx: 0.08, ry: -0.35, fill: 'rgba(14, 47, 56, 0.055)', stroke: 'rgba(14, 47, 56, 0.25)', accent: '#F0B323', accentAlpha: 0.58 },
    { cx: 235, cy: 112, cz: 115, w: 145, h: 170, rx: -0.22, ry: -0.28, fill: 'rgba(255, 255, 255, 0.62)', stroke: 'rgba(23, 128, 140, 0.38)', accent: '#8DC63F', accentAlpha: 0.52 }
  ];

  // Floating 3D ecosystem nodes representing specialist capabilities
  const nodes = [];
  const count = 26;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 110 + (i % 4) * 58;
    nodes.push({
      bx: 235 + Math.cos(angle) * radius * 0.9,
      by: Math.sin(angle * 1.3) * 140 + (i % 3 - 1) * 32,
      bz: Math.sin(angle) * radius,
      r: (i % 5 === 0) ? 4.2 : 2.6,
      phase: i * 0.72,
      color: i % 7 === 0 ? '#C9780B' : (i % 5 === 0 ? '#3E9E3A' : '#0E2F38')
    });
  }

  function rotY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }

  function rotX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }

  function project(p, camZ, offsetX, offsetY) {
    const fov = 720;
    const scale = fov / Math.max(120, fov + p.z + camZ);
    return {
      x: width * offsetX + p.x * scale,
      y: height * offsetY + p.y * scale,
      s: scale,
      z: p.z
    };
  }

  function drawFrame(t) {
    ctx.clearRect(0, 0, width, height);

    const isMobile = width < 900;
    const offsetX = isMobile ? 0.56 : 0.62;
    const offsetY = isMobile ? 0.44 : 0.5;
    const worldScale = isMobile ? 0.58 : 1;
    const camZ = 190 - scrollProgress * 140;

    // Gentle orbital damping
    mouseX += (targetX - mouseX) * 0.055;
    mouseY += (targetY - mouseY) * 0.055;

    const orbitY = mouseX * 0.34 + Math.sin(t * 0.00028) * 0.14 + scrollProgress * 0.28;
    const orbitX = -mouseY * 0.2 + Math.cos(t * 0.00022) * 0.06;

    // Subtle architectural horizon grid lines
    ctx.save();
    ctx.strokeStyle = 'rgba(14, 47, 56, 0.045)';
    ctx.lineWidth = 1;
    const gx = width * (isMobile ? 0.5 : 0.66);
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.stroke();
    ctx.restore();

    // Compute & depth-sort translucent architectural glass planes
    const projectedPlanes = planes.map((pl, idx) => {
      const floatY = Math.sin(t * 0.00045 + idx * 1.15) * 9;
      const hw = (pl.w * worldScale) / 2;
      const hh = (pl.h * worldScale) / 2;
      const localCorners = [
        { x: -hw * 0.35, y: -hh, z: 0 },
        { x: hw, y: -hh * 0.62, z: 0 },
        { x: hw * 0.68, y: hh, z: 0 },
        { x: -hw, y: hh * 0.85, z: 0 }
      ];
      const worldCorners = localCorners.map(pt => {
        let r = rotX(pt, pl.rx + orbitX * 0.6);
        r = rotY(r, pl.ry + orbitY);
        return {
          x: r.x + pl.cx * worldScale,
          y: r.y + (pl.cy + floatY) * worldScale,
          z: r.z + pl.cz * worldScale
        };
      });
      const avgZ = worldCorners.reduce((acc, c) => acc + c.z, 0) / 4;
      const pts = worldCorners.map(c => project(c, camZ, offsetX, offsetY));
      return { pl, pts, avgZ };
    }).sort((a, b) => b.avgZ - a.avgZ);

    // Draw planes back-to-front
    projectedPlanes.forEach(({ pl, pts }) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fillStyle = pl.fill;
      ctx.fill();
      ctx.strokeStyle = pl.stroke;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Refractive chromatic edge highlight (single top-right edge only)
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.strokeStyle = pl.accent;
      ctx.globalAlpha = pl.accentAlpha;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });

    // Compute projected nodes
    const projNodes = nodes.map(n => {
      let r = {
        x: (n.bx - 210) * worldScale,
        y: (n.by + Math.sin(t * 0.0007 + n.phase) * 8) * worldScale,
        z: n.bz * worldScale
      };
      r = rotX(r, orbitX);
      r = rotY(r, orbitY);
      r.x += 220 * worldScale;
      const p = project(r, camZ, offsetX, offsetY);
      return { ...p, r: n.r * p.s, color: n.color, z: r.z };
    });

    // Draw subtle network links between nearby nodes
    ctx.save();
    for (let i = 0; i < projNodes.length; i++) {
      for (let j = i + 1; j < projNodes.length; j++) {
        const dx = projNodes[i].x - projNodes[j].x;
        const dy = projNodes[i].y - projNodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 118 * worldScale) {
          const alpha = (1 - d / (118 * worldScale)) * 0.22;
          ctx.strokeStyle = `rgba(14, 47, 56, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(projNodes[i].x, projNodes[i].y);
          ctx.lineTo(projNodes[j].x, projNodes[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    // Draw nodes sorted back-to-front
    projNodes.sort((a, b) => b.z - a.z).forEach(n => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(1.5, n.r), 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.globalAlpha = Math.max(0.28, Math.min(0.95, 0.72 - n.z / 520));
      ctx.fill();
      ctx.restore();
    });
  }

  function loop(t) {
    drawFrame(t);
    rafId = window.requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    if (reducedMotion) drawFrame(0);
  });

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion) return;
    targetX = (e.clientX / Math.max(1, width)) - 0.5;
    targetY = (e.clientY / Math.max(1, height)) - 0.5;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    if (reducedMotion) drawFrame(0);
  }, { passive: true });

  if (reducedMotion) {
    drawFrame(0);
  } else {
    rafId = window.requestAnimationFrame(loop);
  }
})();
