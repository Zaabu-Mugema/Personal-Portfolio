import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, CodeXml } from "lucide-react";
import { github, newTab } from "./profileLinks";
import { BackToRoadmap } from "./Roadmap";
import "./gallery.css";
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
const projects = [
  {
    title: "Sentinel",
    image: sentinel,
    slug: "sentinel",
    tint: "#50ffab",
    stack: "React · FastAPI · PostgreSQL",
    description:
      "Investigate Windows security alerts, group repeated failures and save case notes. The interactive replay uses sample data.",
    url: "https://zaabu-mugema.github.io/AI-Powerred-SOC-dashboard/",
    source: github + "/AI-Powerred-SOC-dashboard",
  },
  {
    title: "NASA Explorer",
    image: nasa,
    slug: "nasa-explorer",
    tint: "#55ccff",
    stack: "JavaScript · NASA API",
    description:
      "Pick a date range and explore NASA’s Astronomy Picture of the Day archive as a gallery.",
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
    ...projectLinks("09-prj-loreal-routine-builder"),
  },
] as const;
type Project = (typeof projects)[number];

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
  return projects.find((p) => location.hash === "#project/" + p.slug);
}

export default function Gallery() {
  const [selected, select] = useState(fromHash);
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

  function back() {
    if (history.state?.gallery) {
      history.back();
      return;
    }
    history.replaceState(null, "", "#projects");
    select(undefined);
    document.getElementById("projects")?.scrollIntoView();
  }

  return (
    <section id="projects" className="wrap block">
      <div className="section-nav">
        <small>03 / Projects</small>
        <BackToRoadmap from="projects" />
      </div>
      <h2>
        Selected work<b>.</b>
      </h2>
      <div className="work-grid">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            style={{ "--tint": p.tint } as CSSProperties}
            onPointerMove={tilt}
            onPointerLeave={(e) =>
              e.currentTarget.style.removeProperty("--tilt")
            }
          >
            <div className="work-slab">
              <div className="work-card">
                <a
                  className="work-open"
                  href={"#project/" + p.slug}
                  aria-label={"Explore project " + p.title}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
                      return;
                    e.preventDefault();
                    origin.current = e.currentTarget;
                    history.pushState(
                      { gallery: true },
                      "",
                      e.currentTarget.hash,
                    );
                    select(p);
                  }}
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
        ))}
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
                <small>Project / 0{projects.indexOf(selected) + 1}</small>
                <h2 id="work-title">
                  {selected.title}
                  <b>.</b>
                </h2>
                <Tags stack={selected.stack} />
              </div>
              <div>
                <p>{selected.description}</p>
                <Links project={selected} />
              </div>
            </div>
            <img src={selected.image} alt={selected.title + " interface"} />
          </div>
        )}
      </dialog>
    </section>
  );
}
