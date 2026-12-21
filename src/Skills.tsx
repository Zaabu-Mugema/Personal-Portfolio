import { useEffect, useRef, useState } from "react";
import {
  SiFastapi,
  SiLinux,
  SiPostgresql,
  SiReact,
  SiTypescript,
  SiThreedotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiPython,
  SiGithub,
  SiIntellijidea,
} from "react-icons/si";
import { FaJava, FaFileExcel } from "react-icons/fa6";
import {
  ShieldCheck,
  Siren,
  Radar,
  Logs,
  Cpu,
  Database,
  Users,
  Compass,
  BrainCircuit,
  Lightbulb,
  ListChecks,
  Pause,
  Play,
  Rotate3d,
} from "lucide-react";
import "./skills.css";

const skills = [
  ["Cybersecurity", ShieldCheck],
  ["Incident Response", Siren],
  ["Threat Detection", Radar],
  ["Security Information and Event Management (SIEM)", Logs],
  ["Artificial Intelligence (AI)", Cpu],
  ["React.js", SiReact],
  ["FastAPI", SiFastapi],
  ["TypeScript", SiTypescript],
  ["Three.js", SiThreedotjs],
  ["JavaScript", SiJavascript],
  ["HTML", SiHtml5],
  ["CSS", SiCss],
  ["Python (Programming Language)", SiPython],
  ["Linux", SiLinux],
  ["PostgreSQL", SiPostgresql],
  ["GitHub", SiGithub],
  ["IntelliJ", SiIntellijidea],
  ["BlueJ", FaJava],
  ["Microsoft Access", Database],
  ["Excel", FaFileExcel],
  ["Project management", ListChecks],
  ["Teamwork", Users],
  ["Leadership", Compass],
  ["Problem solving", Lightbulb],
  ["Critical thinking", BrainCircuit],
] as const;
const groups = [
  ["Security & AI", 0, 5],
  ["Languages & frameworks", 5, 13],
  ["Tools & data", 13, 20],
  ["Professional skills", 20, 25],
] as const;
const tau = 2 * Math.PI;
// Spread the icons across the globe, mixing the groups at each latitude.
const points = skills.map((_, i) => {
  const j = (i * 7 + 8) % skills.length;
  return {
    lat: Math.asin(1 - (2 * j + 1) / skills.length),
    lon: (j - 8) * 2.39996323,
  };
});
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Skills() {
  const stage = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLCanvasElement>(null);
  const [paused, pause] = useState(reduced);
  const [selected, select] = useState<number | null>(null);
  const [hover, highlight] = useState<number | null>(null);
  const active = hover ?? selected;
  const view = useRef({
    yaw: 0.18,
    pitch: -0.16,
    drag: false,
    moved: false,
    x: 0,
    y: 0,
  });
  const [dragging, setDragging] = useState(false);
  const spinning = !paused && active === null && !dragging;
  function pick(i: number) {
    if (view.current.moved) return;
    select(selected === i ? null : i);
  }
  useEffect(() => {
    const el = stage.current!,
      canvas = grid.current!,
      ctx = canvas.getContext("2d")!;
    const icons = el.querySelectorAll<HTMLButtonElement>("button");
    const v = view.current;
    let visible = false,
      frame = 0,
      last = 0;
    function render(now: number) {
      if (!visible) return;
      const delta = Math.min(50, now - last);
      last = now;
      let settling = false;
      if (!v.drag && selected !== null) {
        const p = points[selected];
        const dy = Math.atan2(
            Math.sin(-p.lon - v.yaw),
            Math.cos(-p.lon - v.yaw),
          ),
          dx = p.lat - v.pitch;
        settling = Math.abs(dy) + Math.abs(dx) > 0.001;
        const speed = reduced() ? 1 : 1 - Math.exp(-delta / 115);
        v.yaw += dy * speed;
        v.pitch += dx * speed;
      } else if (spinning) v.yaw += delta * 0.00016;
      const cos = Math.cos(v.pitch),
        sin = Math.sin(v.pitch);
      function project(lat: number, lon: number) {
        const r = Math.cos(lat),
          y = Math.sin(lat),
          z = r * Math.cos(lon + v.yaw);
        return {
          x: r * Math.sin(lon + v.yaw),
          y: y * cos - z * sin,
          z: z * cos + y * sin,
        };
      }
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const side = canvas.width;
      ctx.translate(side / 2, side / 2);
      ctx.scale(side * 0.405, -side * 0.405);
      ctx.lineWidth = 1.45 / side;
      ctx.strokeStyle = "#4bffac";
      function circle(point: (a: number) => ReturnType<typeof project>) {
        for (const front of [false, true]) {
          ctx.globalAlpha = front ? 0.31 : 0.085;
          ctx.beginPath();
          let connected = false;
          for (let j = 0; j <= 96; j++) {
            const p = point((j * tau) / 96);
            if (p.z >= 0 !== front) {
              connected = false;
              continue;
            }
            if (connected) ctx.lineTo(p.x, p.y);
            else ctx.moveTo(p.x, p.y);
            connected = true;
          }
          ctx.stroke();
        }
      }
      for (let i = 0; i < 9; i++) circle((a) => project(a, (i * tau) / 18));
      for (let i = -4; i <= 4; i++) circle((a) => project((i * tau) / 20, a));
      icons.forEach((button, i) => {
        const { lat, lon } = points[i],
          p = project(lat, lon);
        const lit = i === active;
        button.style.left = 50 + p.x * 40.5 + "%";
        button.style.top = 50 - p.y * 40.5 + "%";
        button.style.zIndex = String(lit ? 230 : Math.round(100 + p.z * 99));
        button.style.opacity = String(lit ? 1 : 0.68 + 0.32 * p.z);
        button.style.transform =
          "translate(-50%,-50%) scale(" +
          (lit ? 1.18 : 0.86 + 0.18 * p.z) +
          ")";
      });
      if (spinning || settling || v.drag) frame = requestAnimationFrame(render);
    }
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
    const size = new ResizeObserver(() => {
      canvas.width = canvas.height = Math.round(
        el.clientWidth * Math.min(2, devicePixelRatio),
      );
      refresh();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    size.observe(el);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
    };
  }, [active, selected, spinning, dragging]);
  return (
    <section
      className="wrap block skill-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skill-index">
        <small>02 / Skills</small>
        <h2 id="skills-heading">
          My toolkit<b>.</b>
        </h2>
        {groups.map(([label, from, to]) => (
          <div className="skill-group" key={label}>
            <h3>{label}</h3>
            <div>
              {skills.slice(from, to).map(([name], j) => {
                const i = from + j;
                return (
                  <button
                    key={name}
                    aria-pressed={selected === i}
                    className={active === i ? "lit" : ""}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") highlight(i);
                    }}
                    onPointerLeave={() => highlight(null)}
                    onFocus={() => highlight(i)}
                    onBlur={() => highlight(null)}
                    onClick={() => {
                      view.current.moved = false;
                      pick(i);
                    }}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="skill-view">
        <div
          ref={stage}
          className="globe"
          role="group"
          aria-label="Interactive skills sphere"
          onPointerDown={(e) => {
            const v = view.current;
            v.drag = true;
            v.moved = false;
            v.x = e.clientX;
            v.y = e.clientY;
            setDragging(true);
          }}
          onPointerMove={(e) => {
            const v = view.current;
            if (!v.drag) return;
            const dx = e.clientX - v.x,
              dy = e.clientY - v.y;
            if (!v.moved && Math.hypot(dx, dy) < 5) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            if (!v.moved) {
              select(null);
              highlight(null);
              v.moved = true;
            }
            v.yaw += dx * 0.012;
            v.pitch = Math.max(-1.5, Math.min(1.5, v.pitch + dy * 0.012));
            v.x = e.clientX;
            v.y = e.clientY;
          }}
          onPointerUp={() => {
            view.current.drag = false;
            setDragging(false);
          }}
          onPointerCancel={() => {
            view.current.drag = false;
            setDragging(false);
          }}
          onPointerLeave={() => {
            if (!view.current.moved) {
              view.current.drag = false;
              setDragging(false);
            }
            highlight(null);
          }}
        >
          <canvas ref={grid} aria-hidden="true" />
          {skills.map(([name, Icon], i) => (
            <button
              key={name}
              type="button"
              aria-label={name + " icon"}
              aria-pressed={selected === i}
              className={active === i ? "lit" : ""}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !view.current.drag)
                  highlight(i);
              }}
              onPointerLeave={() => highlight(null)}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) highlight(i);
              }}
              onBlur={() => highlight(null)}
              onClick={(e) => {
                if (e.detail === 0) view.current.moved = false;
                pick(i);
              }}
            >
              <Icon aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="sphere-caption">
          <Rotate3d size={18} />
          <span aria-live="polite">
            {active === null
              ? "Drag to rotate · Select an icon"
              : skills[active][0]}
          </span>
          <button
            aria-label={
              paused || selected !== null
                ? "Play skills rotation"
                : "Pause skills rotation"
            }
            onClick={() => {
              pause(selected !== null ? false : !paused);
              select(null);
              highlight(null);
            }}
          >
            {paused || selected !== null ? (
              <Play size={15} />
            ) : (
              <Pause size={15} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
