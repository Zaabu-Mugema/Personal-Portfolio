import World from "./World";
import { Intro } from "./Intro";
import { useCallback } from "react";
import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Pause,
  Play,
  Rotate3d,
  Menu,
  X,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import "@fontsource-variable/space-grotesk";
import "./site.css";
import portrait from "../owner.jpg";
import sentinel from "../sentinel.png";
import nasa from "../NasaPj.png";
import bot from "../l'oreal.png";
import water from "../charity water.png";
import intel from "../intel.png";
import routine from "../RTB.png";

const github = "https://github.com/Zaabu-Mugema";
const email = "zaabudarin@gmail.com";
const demos = "https://zaabu-kyabayinze.github.io/";
const projects = [
  [
    "Sentinel",
    sentinel,
    "React · FastAPI · PostgreSQL",
    "Investigate Windows security alerts, group repeated failures and save case notes. The interactive replay uses sample data.",
    "https://zaabu-mugema.github.io/AI-Powerred-SOC-dashboard/",
  ],
  [
    "NASA Explorer",
    nasa,
    "JavaScript · NASA API",
    "Pick a date range and explore NASA’s Astronomy Picture of the Day archive as a gallery.",
    demos + "Nasa-Project/",
  ],
  [
    "L’Oréal Chatbot",
    bot,
    "JavaScript · Web Speech API",
    "Ask a beauty advisor about skincare and makeup by voice and get personalized recommendations.",
    demos + "L-oreal-Chatbot/",
  ],
  [
    "charity: water",
    water,
    "Web game · JavaScript",
    "A browser game about access to clean water, built during the Global Career Accelerator program.",
    demos + "Charity-Water-Game/",
  ],
  [
    "Sustainable Intel",
    intel,
    "HTML · CSS",
    "Explore the milestones in Intel’s sustainability efforts through a visual timeline.",
    demos + "intel-project-2/",
  ],
  [
    "L’Oréal Routine Builder",
    routine,
    "JavaScript · CSS",
    "Choose a skin type and concerns to build a step-by-step routine from cleanser to moisturizer.",
    demos + "09-prj-loreal-routine-builder/",
  ],
];
const destinations = ["about", "skills", "projects", "contact"];
function Studio() {
  const input = useRef<HTMLInputElement>(null);
  const [command, setCommand] = useState("");
  const [focused, setFocused] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const cursor = useRef(-1);
  const activate = useCallback(() => {
    setMode(1);
    input.current?.focus();
  }, []);
  function run(raw: string) {
    const name = raw.trim().toLowerCase();
    setMode(1);
    setCommand("");
    cursor.current = -1;
    if (name) setHistory((prev) => [name, ...prev].slice(0, 20));
    if (destinations.includes(name) || name === "home") {
      const section = document.getElementById(name)!;
      setMessage("");
      input.current?.blur();
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      if (location.hash !== "#" + name) location.hash = name;
      else section.scrollIntoView();
      return;
    }
    if (name === "clear") {
      setMessage("");
    } else if (name === "help" || !name) {
      setMessage(
        "Choose a section below or type its name and press Enter. Also try home or clear.",
      );
    } else {
      setMessage("Unknown command. Type help for options.");
    }
    input.current?.focus();
  }
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(1);
  const [motion, setMotion] = useState(
    !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [fallback, setFallback] = useState(false);
  const next = () => setMode((m) => (m + 1) % 4);
  useEffect(() => {
    let dispose: (() => void) | undefined,
      alive = true;
    if (fallback) return;
    const canvas = ref.current!;
    const lost = () => setFallback(true);
    canvas.addEventListener("webglcontextlost", lost);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./computer")
        .then(({ mount }) => {
          if (alive) dispose = mount(canvas, activate);
        })
        .catch(() => {
          if (alive) setFallback(true);
        });
    });
    observer.observe(canvas);
    return () => {
      alive = false;
      canvas.removeEventListener("webglcontextlost", lost);
      observer.disconnect();
      dispose?.();
    };
  }, [activate, fallback]);
  return (
    <div className="workstation">
      <div className="studio">
        <div className="target" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {fallback ? (
          <button
            className="fallback"
            onClick={activate}
            aria-label="Focus terminal"
          >
            {["•‿•", ">_", "</>", "♥"][mode]}
          </button>
        ) : (
          <canvas
            tabIndex={0}
            ref={ref}

            role="button"
            data-motion={motion}
            data-mode={mode}
            data-typing={focused}
            data-command={command}
            data-reply={
              message.startsWith("Unknown")
                ? "Unknown command"
                : message
                  ? "Choose a section"
                  : "zk@portfolio"
            }
            aria-label="3D computer. Arrow keys rotate, Enter focuses the portfolio terminal."
          />
        )}
        <div className="tools">
          {!fallback && (
            <>
              <Rotate3d size={17} /> Drag to rotate <span>·</span>
            </>
          )}
          <button onClick={next}>Change screen</button>
          {!fallback && (
            <button
              className="pause"
              aria-label={motion ? "Pause animation" : "Play animation"}
              onClick={() => setMotion(!motion)}
            >
              {motion ? <Pause size={14} /> : <Play size={14} />}
            </button>
          )}
        </div>
      </div>
      <form
        className="prompt"
        aria-label="Portfolio terminal"
        onSubmit={(e) => {
          e.preventDefault();
          run(command);
        }}
      >
        <div className="command-line">
          <span aria-hidden="true">&gt;_</span>
          <input
            ref={input}
            aria-label="Portfolio command"
            aria-describedby="commands"
            placeholder="Type a command…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            maxLength={32}
            value={command}
            onFocus={() => {
              setMode(1);
              setFocused(true);
            }}
            onBlur={() => setFocused(false)}
            onChange={(e) => {
              setCommand(e.target.value);
              setMessage("");
              cursor.current = -1;
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setCommand("");
                setMessage("");
                e.currentTarget.blur();
              }
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                cursor.current = Math.max(
                  -1,
                  Math.min(
                    history.length - 1,
                    cursor.current + (e.key === "ArrowUp" ? 1 : -1),
                  ),
                );
                setCommand(history[cursor.current] ?? "");
                setMessage("");
              }
            }}
          />
          <button type="submit" aria-label="Run command">
            Enter ↵
          </button>
        </div>
        <div id="commands">
          {destinations.map((name) => (
            <button type="button" key={name} onClick={() => run(name)}>
              {name}
            </button>
          ))}
        </div>
        <div role="status">{message}</div>
      </form>
    </div>
  );
}
function App() {
  const [intro, showIntro] = useState(
    () =>
      (!location.hash || location.hash === "#home") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const finishIntro = useCallback(() => showIntro(false), []);
  const [scrolled, setScrolled] = useState(false);
  const [open, toggle] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const track = () => {
      setScrolled(window.scrollY > 24);
      const section = ["contact", "projects", "skills", "about"].find(
        (id) =>
          document.getElementById(id)!.getBoundingClientRect().top <
          innerHeight * 0.48,
      );
      setActive(section || "home");
    };
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <>
      {intro && <Intro done={finishIntro} />}
      <header className={scrolled || open ? "glass" : ""}>
        <div className="wrap bar">
          <a href="#home" className="logo" onClick={() => toggle(false)}>
            ZK<b>.</b>
          </a>
          <nav className={open ? "open" : ""}>
            {["Home", "About", "Skills", "Projects"].map((item) => (
              <a
                key={item}
                href={"#" + item.toLowerCase()}
                aria-current={
                  item.toLowerCase() === active ? "location" : undefined
                }
                onClick={() => toggle(false)}
              >
                {item}
              </a>
            ))}
          </nav>
          <a className="talk" href="#contact" onClick={() => toggle(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="home">
          <div className="stars">
            {Array.from({ length: 168 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 79.73) % 100) + "%",
                  top: ((i * i * 43.72) % 100) + "%",
                  opacity: 0.15 + (i % 6) * 0.11,
                }}
              />
            ))}
          </div>
          <World ready={!intro} />
          <div id="terminal" className="wrap hero">
            <div className="intro">
              <div className="eyebrow">Interactive terminal</div>
              <h2>
                Explore by command<b>.</b>
              </h2>
              <p>
                Click the computer and type <strong>about</strong>,{" "}
                <strong>skills</strong>, <strong>projects</strong> or{" "}
                <strong>contact</strong>. Press Enter to jump to that section.
              </p>
              <div className="actions">
                <a className="primary" href="#projects">
                  View projects <ArrowDown size={18} />
                </a>
                <a
                  className="outline"
                  href="https://drive.google.com/file/d/1q4SPJzX0WpTxWO1SlP4lkMTArIyJ71e2/view"
                >
                  View résumé <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <Studio />
            <div className="bottom">
              <a href={github}>
                GitHub <ArrowUpRight />
              </a>
              <a href="https://www.linkedin.com/in/zaabu-kyabayinze-397549354/">
                LinkedIn <ArrowUpRight />
              </a>
              <a href={"mailto:" + email}>
                Email <Mail />
              </a>
            </div>
          </div>
        </section>
        <section className="wrap block bio" id="about">
          <img src={portrait} loading="lazy" alt="Zaabu Kyabayinze" />
          <div>
            <small>01 / About me</small>
            <h2>
              Hi, I’m Zaabu<b>.</b>
            </h2>
            <p>
              I study computer science at Rowan University. I like building
              interfaces that help people make sense of data, whether that means
              browsing space photography or tracing a series of security alerts.
            </p>
            <p>
              My current interests include software architecture, accessible
              interfaces and the systems behind them.
            </p>
            <div id="skills">
              <small>02 / Skills</small>
              <div className="tags">
                {[
                  "React",
                  "TypeScript",
                  "Three.js",
                  "JavaScript",
                  "HTML",
                  "CSS",
                  "Python",
                  "GitHub",
                  "IntelliJ",
                  "BlueJ",
                  "Microsoft Access",
                  "Excel",
                  "Project management",
                  "Teamwork",
                  "Leadership",
                  "Problem solving",
                  "Critical thinking",
                ].map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="wrap block">
          <small>03 / Projects</small>
          <h2>
            Selected work<b>.</b>
          </h2>
          <div className="grid">
            {projects.map(([title, image, stack, description, url], i) => (
              <article key={title}>
                <a href={url}>
                  <div className="shot">
                    <img src={image} loading="lazy" alt="" />
                  </div>
                  <h3>
                    {title} <ArrowUpRight />
                  </h3>
                </a>
                <small>{stack}</small>
                <p>{description}</p>
                {i === 0 && (
                  <a
                    className="source"
                    href={github + "/AI-Powerred-SOC-dashboard"}
                  >
                    View source <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className="wrap block contact" id="contact">
          <div>
            <small>04 / Contact</small>
            <h2>
              Let’s talk<b>.</b>
            </h2>
            <a href={"mailto:" + email}>{email}</a>{" "}
            <button
              aria-label="Copy email"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {
                  location.href = "mailto:" + email;
                }
              }}
            >
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <form action={"https://formsubmit.co/" + email} method="post">
            <label>
              Name
              <input required name="name" autoComplete="name" />
            </label>
            <label>
              Email
              <input required name="email" type="email" autoComplete="email" />
            </label>
            <label>
              Message
              <textarea required name="message" rows={4} />
            </label>
            <button className="primary">
              Send message <ArrowUpRight size={18} />
            </button>
          </form>
        </section>
      </main>
      <footer className="wrap">
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            history.replaceState(null, "", "#home");
            showIntro(true);
          }}
        >
          Replay intro
        </button>
        © {new Date().getFullYear()} Zaabu Kyabayinze
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
