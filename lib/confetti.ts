/**
 * Party-popper burst: two poppers fire from the lower corners of the screen,
 * throwing gold, blush and ivory confetti that tumbles down under gravity.
 * Draws on a temporary full-screen canvas (pointer-events: none) that removes itself.
 */
const GRAVITY = 0.13;
const COLORS = ["#b49754", "#d9bf80", "#f1d993", "#c2220a", "#e996ac", "#f6b9c8", "#fffaf0", "#6c7342"];

type Bit = {
  x: number; y: number; vx: number; vy: number;
  w: number; h: number; rot: number; vr: number;
  tilt: number; vt: number; color: string; shape: number; life: number;
};

export function firePartyPoppers() {
  if (typeof window === "undefined") return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "40" });
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  ctx.scale(dpr, dpr);

  // keep the bursts inside the 430px invitation column on wide screens
  const col = Math.min(W, 430);
  const left = (W - col) / 2;
  const per = W < 600 ? 70 : 90;
  const bits: Bit[] = [];
  const burst = (x: number, dir: 1 | -1, delay: number) => {
    for (let i = 0; i < per; i++) {
      const angle = (-90 + dir * (12 + Math.random() * 38)) * (Math.PI / 180);
      // enough launch speed to reach ~55–85% up the screen before tumbling down
      const speed = Math.sqrt(2 * GRAVITY * H * 0.7) * (1.25 + Math.random() * 0.45);
      bits.push({
        x, y: H + 6,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        w: 5 + Math.random() * 6, h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        tilt: Math.random() * Math.PI, vt: 0.08 + Math.random() * 0.12,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        shape: Math.floor(Math.random() * 3),
        life: -delay,
      });
    }
  };
  burst(left + col * 0.08, 1, 0);
  burst(left + col * 0.92, -1, 8);

  let frame = 0;
  const tick = () => {
    frame++;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const b of bits) {
      b.life++;
      if (b.life < 0) { alive++; continue; }
      b.vy += GRAVITY;
      b.vx *= 0.985; // air drag
      b.vy *= 0.985;
      if (b.vy > 2.6) b.vy = 2.6 + (b.vy - 2.6) * 0.9; // flutter down slowly
      b.x += b.vx + Math.sin(b.life / 14) * 0.4;
      b.y += b.vy;
      b.rot += b.vr;
      b.tilt += b.vt;
      if (b.y > H + 20 && b.vy > 0) continue;
      alive++;
      const fade = b.life > 300 ? Math.max(0, 1 - (b.life - 300) / 60) : 1;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.scale(1, Math.cos(b.tilt)); // paper turning over
      ctx.fillStyle = b.color;
      const shape = b.shape;
      if (shape === 0) ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      else if (shape === 1) { ctx.beginPath(); ctx.arc(0, 0, b.h * 0.6, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(0, -b.h); ctx.lineTo(b.w * 0.6, b.h * 0.6); ctx.lineTo(-b.w * 0.6, b.h * 0.6); ctx.fill(); }
      ctx.restore();
    }
    if (alive && frame < 720) requestAnimationFrame(tick);
    else canvas.remove();
  };
  requestAnimationFrame(tick);
}
