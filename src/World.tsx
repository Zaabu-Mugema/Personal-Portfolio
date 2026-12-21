import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play, Terminal } from "lucide-react";
import "./world.css";

const name = "ZAABU KYABAYINZE.";
const tau = Math.PI * 2;
// A Fibonacci lattice keeps points evenly spaced at both poles.
const nodes = Array.from({ length: 460 }, (_, i) => {
  const y = 1 - (i + 0.5) / 230,
    r = Math.sqrt(1 - y * y),
    a = i * Math.PI * (3 - Math.sqrt(5));
  return { x: r * Math.cos(a), y, z: r * Math.sin(a) };
});
const edges = nodes.map((p, i) =>
  nodes.flatMap((q, j) =>
    j > i && (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 < 0.05
      ? [j]
      : [],
  ),
);

function Network({ moving }: { moving: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    let w = 0,
      h = 0,
      frame = 0,
      visible = false,
      last = 0,
      angle = 0,
      px = 0,
      py = 0,
      x = 0,
      y = 0;
    const point = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
    };
    function draw() {
      if (!w || !h) return;
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(canvas.width / w, canvas.height / h);
      const radius = Math.min(w * 0.55, h * 0.435),
        cx = w * 0.5 + x * 42,
        cy = h * 0.495 + y * 30 + Math.sin(angle * 3) * 8;
      const cos = Math.cos(angle + x * 0.38),
        sin = Math.sin(angle + x * 0.38);
      const tilt = 0.32 + y * 0.38,
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const projected = nodes.map((p) => {
        const a = p.x * cos - p.z * sin,
          b = p.x * sin + p.z * cos;
        const z = b * ct - p.y * st,
          scale = radius / (1.035 - z * 0.25);
        return { x: cx + a * scale, y: cy + (p.y * ct + b * st) * scale, z };
      });
      ctx.strokeStyle = "#39ffab";
      ctx.lineWidth = 0.85;
      projected.forEach((p, i) => {
        ctx.globalAlpha =
          0.045 + 0.19 * Math.max(0, p.z) + 0.08 * (1 - Math.abs(p.z));
        ctx.beginPath();
        for (const j of edges[i]) {
          const q = projected[j];
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
      });
      // Orbiting signals pass in front of and behind the globe.
      for (let k = 0; k < 3; k++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate([-0.36, 0.43, -0.86][k] + x * 0.08);
        const rx = radius * (1.45 + k * 0.14),
          ry = radius * (0.36 + k * 0.06);
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, tau);
        ctx.stroke();
        const a = angle * (k === 1 ? -3 : 3) + k * 2 + 0.25;
        ctx.fillStyle = "#c3ffeb";
        ctx.shadowColor = "#00ff99";
        ctx.shadowBlur = 12;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(rx * Math.cos(a), ry * Math.sin(a), 3, 0, tau);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#75ffbc";
      projected.forEach((p, i) => {
        const hot = i % 17 === 0 && p.z > -0.35;
        ctx.globalAlpha = hot ? 1 : 0.49 + 0.38 * p.z;
        if (hot) {
          ctx.shadowColor = "#00ff91";
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, hot ? 2.7 : 1.25 + p.z * 0.7, 0, tau);
        ctx.fill();
        if (hot) ctx.shadowBlur = 0;
      });
      ctx.globalAlpha = 1;
    }
    function tick(t: number) {
      if (!visible || !moving) return;
      if (t - last >= 32) {
        angle += Math.min(t - last, 60) * 0.00011;
        last = t;
        x += (px - x) * 0.09;
        y += (py - y) * 0.09;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(() => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const d = Math.min(devicePixelRatio, 1.75);
      canvas.width = w * d;
      canvas.height = h * d;

      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && moving) frame = requestAnimationFrame(tick);
    });
    resize.observe(canvas);
    observer.observe(canvas);
    if (moving) window.addEventListener("pointermove", point);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", point);
    };
  }, [moving]);
  return <canvas className="network" ref={ref} aria-hidden="true" />;
}
export default function World({ ready }: { ready: boolean }) {
  const [moving, setMoving] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return (
    <div className={"world" + (moving ? " moving" : "")}>
      <Network moving={moving && ready} />
      <div className="world-copy">
        <div className="welcome">WELCOME TO MY DIGITAL WORLD</div>
        <h1>
          <span className="motto">I BUILD. I CREATE. I SECURE.</span>
          <span className="signature" aria-label={name}>
            {ready &&
              [...name].map((c, i) => (
                <span
                  aria-hidden="true"
                  key={i}
                  style={{ animationDelay: i * 65 + "ms" }}
                >
                  {c}
                </span>
              ))}
          </span>
        </h1>
        <p>
          Computer Science Student <span>|</span> Software Developer{" "}
          <span>|</span> Cybersecurity Enthusiast
        </p>
        <div className="disciplines">
          <span>Software Engineering</span>
          <span>Cybersecurity</span>
          <span>Innovation</span>
        </div>
      </div>
      <div className="journey-bar">
        <a href="#terminal">
          <Terminal size={17} /> Terminal
        </a>
        <a className="journey" href="#terminal">
          SCROLL TO BEGIN THE JOURNEY
          <ArrowDown size={17} />
        </a>
        <button
          type="button"
          aria-label={moving ? "Pause network" : "Play network"}
          onClick={() => setMoving(!moving)}
        >
          {moving ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
}
