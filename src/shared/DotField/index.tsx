import { useEffect, useRef } from "react";

const SPACING = 24; // gap between dots (px)
const RADIUS = 190; // how far the cursor's force reaches (px)
const STRENGTH = 46; // max push on a dot right under the cursor (px)
const DOT_REST = 0.8; // radius of a calm dot (px)
const DOT_GROW = 1.1; // extra radius at full force (px)
const EASE = 0.14; // how quickly dots follow the force (lower = springier)

type Dot = { x: number; y: number; ox: number; oy: number };

/**
 * A grid of dots that is pushed away from the cursor, so the field bulges
 * and warps around the pointer, then settles back when it leaves.
 * It fills its positioned parent and never blocks the pointer.
 */
export const DotField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    // Pointer in client coordinates; strength fades in/out with presence.
    const pointer = { x: -9999, y: -9999, strength: 0, target: 0 };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            x: offsetX + c * SPACING,
            y: offsetY + r * SPACING,
            ox: 0,
            oy: 0,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      // Calm dots are batched into one path; active dots are drawn singly
      ctx.fillStyle = "rgba(255,255,255,0.13)";
      ctx.beginPath();
      const rect = canvas.getBoundingClientRect();
      const mx = pointer.x - rect.left;
      const my = pointer.y - rect.top;
      pointer.strength += (pointer.target - pointer.strength) * 0.08;

      const active: [number, number, number][] = [];
      for (const d of dots) {
        let tx = 0;
        let ty = 0;
        let t = 0;

        if (pointer.strength > 0.001 && !reduceMotion) {
          const dx = d.x - mx;
          const dy = d.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS && dist > 0.001) {
            t = 1 - dist / RADIUS;
            // Squared falloff: strong push near the cursor, gentle at the edge
            const push = t * t * STRENGTH * pointer.strength;
            tx = (dx / dist) * push;
            ty = (dy / dist) * push;
            t *= pointer.strength;
          }
        }

        d.ox += (tx - d.ox) * EASE;
        d.oy += (ty - d.oy) * EASE;

        const moved = Math.abs(d.ox) + Math.abs(d.oy);
        const glow = Math.min(1, Math.max(t, moved / 24));
        if (glow < 0.02) {
          ctx.moveTo(d.x + DOT_REST, d.y);
          ctx.arc(d.x, d.y, DOT_REST, 0, Math.PI * 2);
        } else {
          active.push([d.x + d.ox, d.y + d.oy, glow]);
        }
      }
      ctx.fill();
      for (const [x, y, glow] of active) {
        ctx.fillStyle = `rgba(254,202,38,${0.2 + glow * 0.75})`;
        ctx.beginPath();
        ctx.arc(x, y, DOT_REST + glow * DOT_GROW, 0, Math.PI * 2);
        ctx.fill();
      }

      if (visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.target = 1;
    };
    const onLeave = () => {
      pointer.target = 0;
    };

    build();
    draw();

    const resizeObserver = new ResizeObserver(build);
    resizeObserver.observe(canvas);

    // Pause drawing while the hero is scrolled out of view
    const io = new IntersectionObserver(([entry]) => {
      const nowVisible = entry.isIntersecting;
      if (nowVisible && !visible) {
        visible = true;
        frame = requestAnimationFrame(draw);
      }
      visible = nowVisible;
    });
    io.observe(canvas);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};
