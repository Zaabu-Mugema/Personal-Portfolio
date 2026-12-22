import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  CodeXml,
} from "lucide-react";
import { github, newTab } from "./profileLinks";
import { BackToRoadmap } from "./Roadmap";
import "./gallery.css";
import { SentinelFeature, SentinelStudy } from "./Sentinel";
import sentinel from "../sentinel.png";
import nasa from "../NasaPj.png";
import bot from "../l'oreal.png";
import water from "../charity water.png";
import intel from "../intel.png";
import routine from "../RTB.png";

function projectLinks(repo: string) {
  return {
    url: `https://zaabu-kyabayinze.github.io/${repo}/`,
    source: `https://github.com/Zaabu-Kyabayinze/${repo}`,
  };
}
const featured = {
  title: "Sentinel",
  image: sentinel,
  slug: "sentinel",
  tint: "#50ffab",
  stack: "React · Python · FastAPI · Wazuh · PostgreSQL",
  description:
    "Sentinel is an AI-powered Security Operations Center (SOC) dashboard that helps analysts monitor endpoints, investigate alerts, and identify suspicious behavior. It summarizes the evidence and recommends what to check next.",
  url: "https://zaabu-mugema.github.io/AI-Powerred-SOC-dashboard/",
  source: github + "/AI-Powerred-SOC-dashboard",
} as const;
const projects = [
  {
    title: "NASA Explorer",
    image: nasa,
    slug: "nasa-explorer",
    tint: "#55ccff",
    stack: "JavaScript · NASA API",
    description:
      "Pick a date range and explore NASA’s Astronomy Picture of the Day archive as a gallery.",
    about:
      "I built NASA Explorer to make it easy to browse several days of astronomy images at once. Visitors choose a start and end date, and the app requests the matching entries from NASA’s Astronomy Picture of the Day API. A canvas animation adds a moving star field behind the gallery.",
    features: [
      "Date range selection",
      "Gallery of daily astronomy images",
      "Animated star field",
      "Random space facts",
    ],
    technologies: "JavaScript · NASA APOD API · HTML Canvas · CSS",
    demonstrates:
      "I worked with date-based API requests, rendered a gallery from the response, and adapted the canvas animation to the browser window.",
    ...projectLinks("Nasa-Project"),
  },
  {
    title: "L’Oréal Chatbot",
    image: bot,
    slug: "loreal-chatbot",
    tint: "#ff94c8",
    stack: "JavaScript · Web Speech API",
    description:
      "Ask a beauty advisor about skincare and makeup by voice and get personalized recommendations.",
    about:
      "I designed a product advisor that starts with two questions about skin concerns and skin type. Those choices give the conversation a starting point. Visitors can then ask follow-up questions by typing or speaking and listen to the replies.",
    features: [
      "Skin type and concern questionnaire",
      "Personalized product suggestions",
      "Voice and text input",
      "Spoken responses",
    ],
    technologies: "JavaScript · Web Speech API · HTML · CSS",
    demonstrates:
      "I combined a guided questionnaire with conversational UI, speech recognition, and text-to-speech playback.",
    ...projectLinks("L-oreal-Chatbot"),
  },
  {
    title: "charity: water",
    image: water,
    slug: "charity-water",
    tint: "#ffd45a",
    stack: "Web game · JavaScript",
    description:
      "A browser game about access to clean water, built during the Global Career Accelerator program.",
    about:
      "I created Water Drop during the Global Career Accelerator program to introduce the issue of clean water access through play. Players race the clock to collect blue drops while avoiding polluted water. After a round they can check their score and learn more about charity: water’s work.",
    features: [
      "Timed rounds and live scoring",
      "Clean and polluted water targets",
      "Bonus rounds and level statistics",
      "Locally saved high scores",
    ],
    technologies: "JavaScript · HTML · CSS · Bootstrap · Web Storage",
    demonstrates:
      "I used timers, collision checks, and score updates to manage the game loop. Browser storage keeps high scores available between visits.",
    ...projectLinks("Charity-Water-Game"),
  },
  {
    title: "Sustainable Intel",
    image: intel,
    slug: "sustainable-intel",
    tint: "#69aaff",
    stack: "HTML · CSS",
    description:
      "Explore the milestones in Intel’s sustainability efforts through a visual timeline.",
    about:
      "I built a visual timeline that puts Intel’s processor milestones alongside its environmental goals. Each entry pairs a year with a short explanation, so visitors can explore how the company’s technology and sustainability priorities changed over time.",
    features: [
      "Year-labeled milestone cards",
      "Processor history",
      "Environmental milestones",
      "Section navigation",
    ],
    technologies: "HTML · CSS · Bootstrap",
    demonstrates:
      "I organized historical material into a navigable timeline and used typography, spacing, and a responsive layout to make the entries easy to scan.",
    ...projectLinks("intel-project-2"),
  },
  {
    title: "L’Oréal Routine Builder",
    image: routine,
    slug: "loreal-routine-builder",
    tint: "#e3abff",
    stack: "JavaScript · CSS",
    description:
      "Choose a skin type and concerns to build a step-by-step routine from cleanser to moisturizer.",
    about:
      "I built a routine planner for visitors who want to understand how their products fit together. They can browse the catalog by category, gather products in a selection list, and generate a routine. A guided quiz helps visitors who are unsure where to start.",
    features: [
      "Product category filters",
      "Guided skincare quiz",
      "Saved product selections",
      "Step-by-step routine generation",
    ],
    technologies: "JavaScript · HTML · CSS · Web Storage",
    demonstrates:
      "I connected catalog filtering, a multistep quiz, and persistent selections so visitors can return to their choices and refine a routine.",
    ...projectLinks("09-prj-loreal-routine-builder"),
  },
] as const;
type Project = (typeof projects)[number] | typeof featured;

function Tags({ stack }: { stack: string }) {
  return (
    <div className="tech-tags">
      {stack.split(" · ").map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function Links({ project: p }: { project: Project }) {
  return (
    <div className="work-links">
      <a href={p.url} {...newTab} aria-label={`Live demo of ${p.title}`}>
        Live demo <ArrowUpRight size={16} />
      </a>
      <a href={p.source} {...newTab} aria-label={`View source for ${p.title}`}>
        <CodeXml size={16} /> View source
      </a>
    </div>
  );
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (
    e.pointerType === "touch" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = e.currentTarget,
    rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width,
    y = (e.clientY - rect.top) / rect.height;
  card.style.setProperty("--light", `${x * 100}% ${y * 100}%`);
  card.style.setProperty(
    "--tilt",
    `rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 11}deg)`,
  );
}

function fromHash() {
  return [featured, ...projects].find(
    (p) => location.hash === "#project/" + p.slug,
  );
}

const liftMs = 480;

export default function Gallery() {
  const [selected, select] = useState(fromHash);
  const [turn, setTurn] = useState(() =>
    Math.max(
      0,
      projects.findIndex((p) => p === selected),
    ),
  );
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovered, setHovered] = useState<string | null>(null);
  const [returning, setReturning] = useState<string | null>(null);
  useLayoutEffect(() => {
    if (!returning) return;
    const timer = window.setTimeout(() => setReturning(null), liftMs);
    return () => window.clearTimeout(timer);
  }, [returning]);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [visible, setVisible] = useState(false);
  const rotating =
    visible &&
    !paused &&
    !hovered &&
    !returning &&
    !focused &&
    !touching &&
    !selected;
  useLayoutEffect(() => {
    const el = stage.current!;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.35;
        update();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => {
      if (motion.matches) setPaused(true);
    };
    motion.addEventListener("change", respectMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", respectMotion);
    };
  }, []);
  // The globe and cards share a fractional position. Only re-render when
  // the closest project changes, not on every frame of the orbit.
  const degrees = 360 / projects.length;
  const position = useRef(turn);
  const nearest = useRef(turn);
  const [destination, seek] = useState<number | null>(null);
  const drag = useRef<{
    x: number;
    y: number;
    id: number;
    position: number;
  } | null>(null);
  const dragged = useRef(false);
  const active = ((turn % projects.length) + projects.length) % projects.length;
  function paint(value: number) {
    position.current = value;
    stage.current?.style.setProperty("--rotation", -value * degrees + "deg");
    const front = Math.round(value);
    if (front !== nearest.current) {
      nearest.current = front;
      setTurn(front);
    }
  }
  useLayoutEffect(() => {
    paint(position.current);
    if (destination === null && !rotating) return;
    if (
      destination !== null &&
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      paint(destination);
      seek(null);
      return;
    }
    const start = position.current;
    let frame = 0,
      last = performance.now(),
      elapsed = 0;
    function tick(now: number) {
      const dt = Math.min(80, Math.max(0, now - last));
      last = now;
      if (destination === null) {
        paint(position.current + (dt * projects.length) / 90_000);
      } else {
        elapsed += dt;
        const t = Math.min(1, elapsed / 650);
        paint(start + (destination - start) * (1 - (1 - t) ** 3));
        if (t === 1) {
          seek(null);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [rotating, destination]);
  function step(delta: number) {
    seek((current) => (current ?? nearest.current) + delta);
  }
  function distanceTo(i: number) {
    const gap = (i - active + projects.length) % projects.length;
    return gap > projects.length / 2 ? gap - projects.length : gap;
  }
  useLayoutEffect(() => {
    const el = stage.current!;
    let last = 0,
      distance = 0,
      locked = false;
    function wheel(event: WheelEvent) {
      const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0);
      if (
        !dx ||
        event.ctrlKey ||
        (!event.shiftKey && Math.abs(dx) < Math.abs(event.deltaY))
      )
        return;
      event.preventDefault();
      if (
        event.timeStamp - last > 140 ||
        Math.sign(dx) !== Math.sign(distance)
      ) {
        locked = false;
        distance = 0;
      }
      last = event.timeStamp;
      distance += dx * (event.deltaMode === 0 ? 1 : 32);
      if (!locked && Math.abs(distance) > 28) {
        step(Math.sign(distance));
        locked = true;
      }
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  function trackDrag(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      drag.current = null;
      return;
    }
    if (Math.abs(dx) > 8) {
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      seek(null);
      paint(start.position - Math.max(-0.8, Math.min(0.8, dx * 0.004)));
    }
  }
  function endDrag(e: PointerEvent<HTMLDivElement>) {
    setTouching(false);
    const start = drag.current;
    if (start && start.id !== e.pointerId) return;
    drag.current = null;

    if (!start || e.type === "pointercancel") return;
    const dx = start.x - e.clientX;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(start.y - e.clientY)) {
      dragged.current = true;
      seek(Math.round(start.position) + Math.sign(dx));
    }
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLAnchorElement | null>(null);
  useLayoutEffect(() => {
    const sync = () => select(fromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useLayoutEffect(() => {
    const page = dialog.current!;
    if (!selected) {
      page.close();
      return;
    }
    const start = origin.current?.getBoundingClientRect();
    page.showModal();
    page.scrollTop = 0;
    const previous = document.title;
    document.title = selected.title + " — Zaabu Kyabayinze";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const transform = start
        ? `translate(${start.left + start.width / 2 - innerWidth / 2}px,${start.top + start.height / 2 - innerHeight / 2}px) scale(${start.width / innerWidth})`
        : "translateY(30px)";
      page.animate(
        [
          { opacity: 0, transform, borderRadius: "32px" },
          { opacity: 1, transform: "none", borderRadius: "0px" },
        ],
        { duration: 510, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }
    return () => {
      document.title = previous;
    };
  }, [selected]);

  function openProject(
    e: React.MouseEvent<HTMLAnchorElement>,
    project: Project,
  ) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    origin.current = e.currentTarget;
    history.pushState({ gallery: true }, "", e.currentTarget.hash);
    select(project);
  }

  function back() {
    if (history.state?.gallery) {
      history.back();
      return;
    }
    history.replaceState(null, "", "#projects");
    select(undefined);
    document.getElementById("projects")?.scrollIntoView();
  }

  const hoveredIndex = projects.findIndex(
    (p) => p.slug === (hovered ?? returning),
  );
  const hoveredOffset = hoveredIndex < 0 ? 0 : distanceTo(hoveredIndex);
  return (
    <section id="projects" className="wrap block">
      <div className="section-nav">
        <small>03 / Projects</small>
        <BackToRoadmap from="projects" />
      </div>
      <SentinelFeature
        open={(e) => openProject(e, featured)}
        hidden={!!selected}
      >
        <Tags stack={featured.stack} />
        <Links project={featured} />
      </SentinelFeature>
      <h2 className="more-work">
        More projects<b>.</b>
      </h2>
      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        tabIndex={0}
        onFocus={(e) =>
          setFocused(
            e.target.matches(":focus-visible") &&
              !e.target.closest(".rotation-toggle"),
          )
        }
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
            if (stage.current?.contains(e.target as Node))
              e.currentTarget.focus({ preventScroll: true });
          }
        }}
      >
        <div
          className="work-grid"
          data-rotating={rotating}
          style={
            {
              "--glow": projects[active].tint,
              "--lift-time": liftMs + "ms",
            } as CSSProperties
          }
          ref={stage}
          onDragStart={(e) => e.preventDefault()}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            setTouching(true);
            dragged.current = false;
            drag.current = {
              id: e.pointerId,
              x: e.clientX,
              y: e.clientY,
              position: position.current,
            };
          }}
          onPointerMove={trackDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
              setTouching(false);
              drag.current = null;
            }
          }}
          onClickCapture={(e) => {
            if (dragged.current && e.detail) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          <div className="orbital-scene" aria-hidden="true">
            <div className="orbit-line" />
            <div className="project-globe">
              <div className="meridians">
                {Array.from({ length: 15 }, (_, i) => (
                  <i key={i} style={{ transform: `rotateY(${12 * i}deg)` }} />
                ))}
                {Array.from({ length: 11 }, (_, i) => {
                  const lat = ((i - 5) * Math.PI) / 12;
                  return (
                    <i
                      key={"lat" + i}
                      style={{
                        transform: `translateY(${50 * Math.sin(lat)}%) rotateX(90deg) scale(${Math.cos(lat)})`,
                      }}
                    />
                  );
                })}
                {projects.map((p, i) => (
                  <span
                    key={p.slug}
                    style={{
                      transform: `rotateY(${i * degrees}deg) rotateZ(${i % 2 ? 54 : -62}deg)`,
                      color: p.tint,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          {projects.map((p, i) => {
            const offset = distanceTo(i);
            const raised = hovered === p.slug;
            const interactive = raised || (!hovered && offset === 0);
            return (
              <div
                className="orbit-slot"
                data-raised={raised}
                data-side={offset < hoveredOffset ? "left" : "right"}
                data-distant={Math.abs(offset - hoveredOffset) > 1}
                data-returning={returning === p.slug && !raised}
                key={p.slug}
                data-offset={offset}
                aria-hidden={!interactive}
                onClick={() => {
                  if (offset && !raised) seek(turn + offset);
                }}
                style={
                  {
                    "--tint": p.tint,
                    "--longitude": i * degrees + "deg",
                  } as CSSProperties
                }
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch" && !e.buttons)
                    setHovered(p.slug);
                }}

                onPointerLeave={(e) => {
                  if (
                    raised &&
                    !matchMedia("(prefers-reduced-motion: reduce)").matches
                  )
                    setReturning(p.slug);
                  setHovered((current) =>
                    current === p.slug ? null : current,
                  );
                }}
              >
                <article
                  data-offset={offset}
                  onPointerMove={interactive ? tilt : undefined}
                  onPointerLeave={(e) =>
                    e.currentTarget.style.removeProperty("--tilt")
                  }
                >
                  <div className="work-slab" inert={!interactive}>
                    <div className="work-card">
                      <a
                        className="work-open"
                        href={"#project/" + p.slug}
                        aria-label={"Explore project " + p.title}
                        onClick={(e) => openProject(e, p)}
                      >
                        <div className="work-art">
                          <div className="work-window">
                            <img loading="lazy" src={p.image} alt="" />
                          </div>
                          <span className="explore">
                            Explore project <ArrowRight size={18} />
                          </span>
                        </div>
                        <h3>
                          {p.title}
                          <span>0{i + 1}</span>
                        </h3>
                        <Tags stack={p.stack} />
                      </a>
                      <Links project={p} />
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
        <div className="carousel-controls">
          <button aria-label="Previous project" onClick={() => step(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button
            className="rotation-toggle"
            aria-label={
              paused ? "Play project rotation" : "Pause project rotation"
            }
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <div className="project-dots">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                aria-label={"Show " + p.title}
                aria-current={active === i ? "true" : undefined}
                onClick={() => seek(turn + distanceTo(i))}
              />
            ))}
          </div>
          <span aria-live={rotating ? "off" : "polite"} aria-atomic="true">
            <span className="spoken-title">{projects[active].title}, </span>
            <b>0{active + 1}</b> / 0{projects.length}
          </span>
          <button aria-label="Next project" onClick={() => step(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <dialog
        className="project-page"
        ref={dialog}
        aria-labelledby="work-title"
        onCancel={(e) => {
          e.preventDefault();
          back();
        }}
      >
        {selected && (
          <div
            className="wrap work-detail"
            style={{ "--tint": selected.tint } as CSSProperties}
          >
            <button onClick={back}>
              <ArrowLeft size={18} /> Back to projects
            </button>
            <div className="work-overview">
              <div>
                <small>
                  {selected.slug === "sentinel"
                    ? "Featured project / Case study"
                    : "Project / 0" + (projects.indexOf(selected) + 1)}
                </small>
                <h2 id="work-title">
                  {selected.title}
                  <b>.</b>
                </h2>
                <div className="study-technologies">
                  <small>Technologies</small>
                  <Tags
                    stack={
                      selected.slug === "sentinel"
                        ? "React.js · Python · FastAPI · PostgreSQL · Wazuh · OpenAI API · Ubuntu Linux · Windows · VirtualBox"
                        : selected.technologies
                    }
                  />
                </div>
              </div>
              <div>
                <p>{selected.description}</p>
                <Links project={selected} />
              </div>
            </div>
            {selected.slug === "sentinel" ? (
              <SentinelStudy screenshot={selected.image} />
            ) : (
              <div className="project-study">
                <h3>About the project</h3>
                <p>{selected.about}</p>
                <img src={selected.image} alt={selected.title + " interface"} />
                <h3>Key features</h3>
                <ul className="study-features">
                  {selected.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <h3>What this project demonstrates</h3>
                <p>{selected.demonstrates}</p>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
