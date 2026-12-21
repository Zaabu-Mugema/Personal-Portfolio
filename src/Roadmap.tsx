import { useState, useEffect, type MouseEvent } from "react";
import { SiGithub } from "react-icons/si";
import { Pause, Play, Map as MapIcon } from "lucide-react";
import "./roadmap.css";

const mint = "#6cffc6";
function Block({
  x = 0,
  y = 0,
  w = 36,
  h = 12,
  lit = false,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  lit?: boolean;
}) {
  const d = w * 0.51;
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={lit ? mint : "#34564f"}
      strokeWidth=".8"
      strokeLinejoin="round"
    >
      <path
        d={`M${-w} 0V${-h}L0 ${d - h}V${d}Z`}
        fill={lit ? "#16c68b" : "#172c2a"}
      />
      <path
        d={`M${w} 0V${-h}L0 ${d - h}V${d}Z`}
        fill={lit ? "#38f5bd" : "#081514"}
      />
      <path
        d={`M0 ${-d - h}L${w} ${-h}L0 ${d - h}L${-w} ${-h}Z`}
        fill={lit ? "#caffef" : "url(#steel)"}
      />
    </g>
  );
}
function Rack({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Block w={19} h={h} />
      {Array.from({ length: Math.floor(h / 12) }, (_, i) => (
        <g key={i} transform={`translate(-15 ${-h + 9 + i * 12}) skewY(27)`}>
          <rect width="12" height="7" fill="#061212" />
          <path
            d="M2 2H9M2 4H6"
            stroke={i % 3 ? "#4f7166" : mint}
            strokeWidth="1.3"
          />
          <circle cx="10" cy="5" r="1" fill={mint} />
        </g>
      ))}
      <path d={`M4 ${-h + 12}l11 -5`} stroke={mint} strokeWidth="2" />
    </g>
  );
}
function Landmark({ id }: { id: string }) {
  switch (id) {
    case "Projects":
      return (
        <>
          <Rack x={0} y={-32} h={79} />
          <Rack x={-34} y={-13} h={61} />
          <Rack x={34} y={-13} h={66} />
          <Rack x={0} y={4} h={53} />
        </>
      );
    case "Terminal":
      return (
        <>
          <Block w={46} h={9} y={-5} />
          <g transform="translate(-41 -84) skewY(18)">
            <path d="M0 0L18 -15H83L65 0Z" fill="#47645c" />
            <path d="M65 0L83 -15V34L65 49Z" fill="#172e28" />
            <rect
              width="66"
              height="51"
              rx="5"
              fill="#2e4942"
              stroke="#689487"
            />
            <rect x="5" y="5" width="56" height="39" rx="3" fill="#001711" />
            <path
              d="M14 15l10 8 -10 8M30 31H44"
              stroke={mint}
              strokeWidth="4"
              fill="none"
              className="lit-edge"
            />
          </g>
          <path
            d="M-42 -16l48 16 18 -11 -48 -16Z"
            fill="#9cdac2"
            stroke="#153e2e"
            strokeDasharray="3 2"
            strokeWidth="4"
          />
        </>
      );
    case "About me":
      return (
        <>
          <ellipse cy="-12" rx="42" ry="19" fill="#071816" stroke={mint} />
          <g fill="url(#holo)" stroke="#99ffda" strokeWidth="1.1">
            <path d="M-8 -51l-3 33 6 2 5 -26 5 26 6 -2 -3 -33Z" />
            <path d="M-9 -45l-2 -21 -7 17 -4 -2 7 -24 15 -5 15 5 7 24 -4 2 -7 -17 -2 21Z" />
            <ellipse cy="-91" rx="9" ry="11" />
          </g>
          <ellipse
            cy="-56"
            rx="36"
            ry="12"
            fill="#38ffba10"
            stroke={mint}
            className="lit-edge"
          />
          <path d="M-42 -12l12 -72M42 -12L30 -84" stroke={mint} opacity=".35" />
        </>
      );
    case "Skills":
      return (
        <>
          <Block w={26} y={-10} h={15} />
          <g transform="translate(0 -63)" fill="#08241e" stroke={mint}>
            <circle r="39" />
            <ellipse rx="17" ry="39" fill="none" transform="rotate(22)" />
            <ellipse rx="39" ry="14" fill="none" transform="rotate(22)" />
            <ellipse rx="55" ry="17" fill="none" transform="rotate(-29)" />
            <path d="M-36 -12L14 -36 32 21 -34 16Z" opacity=".55" fill="none" />
            {[
              [14, -36],
              [32, 21],
              [-34, 16],
              [-36, -12],
              [3, 15],
            ].map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="3"
                fill="#cdffeb"
                className="lit-edge"
              />
            ))}
          </g>
        </>
      );
    case "Contact":
      return (
        <>
          <Block w={24} h={18} y={-9} />
          <path d="M0 -22V-63" stroke="#5a897d" strokeWidth="10" />
          <g transform="translate(0 -64) rotate(-32)">
            <path d="M-38 0Q0 64 38 0" fill="url(#steel)" stroke="#668f89" />
            <ellipse
              rx="38"
              ry="12"
              fill="#0d2c26"
              stroke={mint}
              strokeWidth="2"
            />
            <path d="M0 4V-21" stroke="#b9fbe2" strokeWidth="4" />
            <circle cy="-22" r="5" fill={mint} className="lit-edge" />
            <path
              d="M-14 -32Q0 -44 14 -32M-24 -42Q0 -62 24 -42"
              fill="none"
              stroke={mint}
              strokeWidth="3"
            />
          </g>
        </>
      );
    case "Résumé":
      return (
        <>
          <Block w={40} y={-7} />
          <g transform="translate(-27 -86) skewY(-18)">
            <path
              d="M0 0H41L56 15V75H0Z"
              fill="#bcebdc"
              stroke="#395c57"
              strokeWidth="3"
            />
            <path d="M41 0V15H56" fill="#557c6d" />
            <circle cx="14" cy="17" r="6" fill="#175445" />
            <path
              d="M9 31H46M9 40H38M9 49H46M9 58H30"
              stroke="#24765b"
              strokeWidth="4"
            />
          </g>
        </>
      );
    case "GitHub":
      return (
        <>
          <Block w={31} h={14} y={-8} />
          <g transform="translate(0 -61) skewY(10)">
            <circle r="40" fill="#091614" stroke="#445e5a" strokeWidth="6" />
            <circle r="36" stroke={mint} fill="none" />
            <SiGithub x="-26" y="-26" size={52} color="#bcffe5" />
          </g>
        </>
      );
    default:
      return (
        <>
          <Block w={35} h={18} y={-10} />
          <g transform="translate(0 -61) skewY(-12)">
            <path
              d="M0 -44L38 -28V-5Q38 26 0 45Q-38 26 -38 -5V-28Z"
              fill="url(#steel)"
              stroke={mint}
              strokeWidth="2"
            />
            <path
              d="M0 -34L29 -22V-4Q29 20 0 35Q-29 20 -29 -4V-22Z"
              fill="#031c15"
              stroke="#238967"
            />
            <path
              d="M-10 -4V-12a10 10 0 0 1 20 0V-4"
              fill="none"
              stroke={mint}
              strokeWidth="4"
            />
            <rect
              x="-15"
              y="-5"
              width="30"
              height="22"
              rx="3"
              fill={mint}
              className="lit-edge"
            />
            <path d="M0 2v9" stroke="#002115" strokeWidth="4" />
          </g>
        </>
      );
  }
}

const places = [
  ["About me", "#about", 270, 201],
  ["Projects", "#projects", 600, 143],
  ["Contact", "#contact", 930, 201],
  ["Terminal", "#terminal", 107, 354],
  [
    "Résumé",
    "https://drive.google.com/file/d/1q4SPJzX0WpTxWO1SlP4lkMTArIyJ71e2/view",
    1093,
    354,
  ],
  ["Skills", "#skills", 270, 524],
  [
    "Sentinel",
    "https://zaabu-mugema.github.io/AI-Powerred-SOC-dashboard/",
    600,
    578,
  ],
  ["GitHub", "https://github.com/Zaabu-Mugema", 930, 524],
] as const;

function animateMap(link: HTMLAnchorElement, reverse: boolean) {
  const stage = link.parentElement!;
  const rect = link.getBoundingClientRect(),
    bounds = stage.getBoundingClientRect();
  const x = rect.left + rect.width / 2,
    y = rect.top + rect.height * 0.53;
  const scale = Math.min(5, Math.max(2.5, (innerHeight * 0.75) / rect.height));
  const origin = x - bounds.left + "px " + (y - bounds.top) + "px";
  const frames = [
    { transformOrigin: origin, transform: "translate(0,0) scale(1)" },
    {
      transformOrigin: origin,
      transform: `translate(${innerWidth / 2 - x}px,${innerHeight / 2 - y}px) scale(${scale})`,
    },
  ];
  return stage.animate(reverse ? frames.reverse() : frames, {
    duration: reverse ? 850 : 720,
    easing: reverse ? "cubic-bezier(.2,.55,.2,1)" : "cubic-bezier(.42,0,.22,1)",
    fill: "both",
  });
}

async function visit(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const link = event.currentTarget,
    href = link.getAttribute("href")!;
  const reverse = href === "#roadmap";
  const source =
    link.dataset.from === "contact" && location.hash === "#terminal"
      ? "terminal"
      : link.dataset.from;
  const landmark = reverse
    ? document.querySelector<HTMLAnchorElement>(
        `#roadmap .landmark[href="#${source}"]`,
      )
    : link;
  const target = href.startsWith("#")
    ? document.getElementById(href.slice(1))
    : null;
  if (!landmark?.animate || (href.startsWith("#") && !target)) return;
  event.preventDefault();
  if (document.querySelector(".map-curtain")) return;
  const curtain = document.createElement("div");
  curtain.className = "map-curtain";
  curtain.setAttribute("aria-hidden", "true");
  document.body.append(curtain);
  let zoom: Animation | undefined;
  try {
    if (!reverse) zoom = animateMap(landmark, false);
    await curtain.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: reverse ? 0 : 430,
      duration: reverse ? 210 : 290,
      fill: "both",
    }).finished;
    if (!target) {
      location.assign(href);
      return;
    }
    if (location.hash !== href) history.pushState(null, "", href);
    target.tabIndex = -1;
    const focus = reverse ? landmark : target;
    focus.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "instant", block: "start" });
    zoom?.cancel();
    // Measure the return landmark only after the roadmap is back in the viewport.
    if (reverse) zoom = animateMap(landmark, true);
    const reveal = curtain.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: reverse ? 265 : 390,
      easing: "ease-out",
      fill: "forwards",
    });
    await Promise.all([reveal.finished, reverse ? zoom?.finished : undefined]);
  } finally {
    zoom?.cancel();
    curtain.remove();
  }
}

export function BackToRoadmap({
  from,
}: {
  from: "about" | "terminal" | "skills" | "projects" | "contact";
}) {
  return (
    <a href="#roadmap" data-from={from} className="back-map" onClick={visit}>
      <MapIcon size={16} />
      Back to roadmap
    </a>
  );
}

export default function Roadmap() {
  const [mobile, setMobile] = useState(
    () =>
      matchMedia(
        "(max-aspect-ratio: 4/5), (max-width:660px) and (orientation:portrait)",
      ).matches,
  );
  const [active, setActive] = useState(-1);
  const [paused, pause] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = matchMedia(
      "(max-aspect-ratio: 4/5), (max-width:660px) and (orientation:portrait)",
    );
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const W = mobile ? 520 : 1200,
    H = mobile ? 950 : 660;
  const nodes = places.map(([name, href, x, y], i) => {
    const row = Math.floor(i / 2);
    return {
      name,
      href,
      x: mobile ? (i % 2 ? 392 : 128) : x,
      y: mobile ? 149 + row * 201 + (row > 1 ? 105 : 0) : y,
    };
  });
  const cx = W / 2,
    cy = mobile ? 454 : 337;
  function route(x: number, y: number, i: number) {
    const sign = x < cx ? -1 : 1;
    if (mobile) {
      const middle = y + (y < cy ? 54 : -54);
      const dx = sign * (i < 2 || i > 5 ? 22 : 48);
      return `M${cx} ${cy}l${dx} ${Math.sign(y - cy) * 20}V${middle}L${x} ${y}`;
    }
    if (i === 1 || i === 6) {
      const a = i === 1 ? -1 : 1;
      return `M600 337l${a * 137} ${a * 69}l${-a * 67} ${a * 34}L600 ${y - a * 38}V${y}`;
    }
    if (i === 3 || i === 4)
      return `M600 337l${sign * 197} -99l${sign * 224} 112l${sign * 36} -18L${x} ${y}`;
    return `M600 337l${sign * 231} ${y < cy ? -116 : 116}l${sign * 29} ${y < cy ? 15 : -15}L${x} ${y}`;
  }
  return (
    <section
      id="roadmap"
      className={"roadmap" + (paused ? " still" : "")}
      aria-labelledby="roadmap-title"
    >
      <div className="map-head">
        <div>
          <small>00 / Navigation</small>
          <h2 id="roadmap-title">
            Portfolio roadmap<b>.</b>
          </h2>
        </div>
        <button
          onClick={() => pause(!paused)}
          aria-label={paused ? "Play roadmap" : "Pause roadmap"}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="map-stage">
        <svg
          className="paths"
          preserveAspectRatio="none"
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="steel" x2="1" y2="1">
              <stop stopColor="#63817d" />
              <stop offset="1" stopColor="#152a29" />
            </linearGradient>
            <linearGradient id="holo" x2="0" y2="1">
              <stop stopColor="#e7fffa" />
              <stop offset="1" stopColor="#35ffa3" stopOpacity=".22" />
            </linearGradient>
            <pattern
              id="mapGrid"
              width="110"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 28L55 0L110 28L55 56Z"
                stroke="#63ffb721"
                fill="none"
              />
              <circle cx="55" r="2" fill="#aaffce88" />
              <circle cy="28" r="2" fill="#aaffce88" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGrid)" />
          {nodes.map(({ x, y, name }, i) => (
            <g key={name} className={"trace" + (active === i ? " active" : "")}>
              <path d={route(x, y, i)} />
              <path
                className="packet"
                d={route(x, y, i)}
                pathLength="100"
                style={{ animationDelay: -i * 0.48 + "s" }}
              />
            </g>
          ))}
          <g transform={`translate(${cx} ${cy})`}>
            <Block w={67} h={7} lit />
            <Block w={57} h={12} y={-6} />
            <Block w={47} h={4} y={-18} lit />
            <Block w={42} h={3} y={-22} />
            <text
              transform="translate(0 -20) scale(1 .69) rotate(-27)"
              textAnchor="middle"
              fill="#caffeb"
              fontSize="24"
              fontWeight="bold"
            >
              ZK
            </text>
          </g>
        </svg>
        {nodes.map(({ name, href, x, y }, i) => (
          <a
            href={href}
            key={name}
            className="landmark"
            onClick={visit}
            style={{ left: (x / W) * 100 + "%", top: (y / H) * 100 + "%" }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(-1)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(-1)}
          >
            <svg viewBox="-85 -134 170 176" aria-hidden="true">
              <ellipse rx="69" ry="32" fill="#000" opacity=".7" />
              <Block w={63} h={7} />
              <Block w={59} h={3} y={-7} lit />
              <Block w={56} h={7} y={-10} />
              <g className="object">
                <Landmark id={name} />
              </g>
            </svg>
            <span>
              {name}
              {!href.startsWith("#") && <i aria-hidden="true"> ↗</i>}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
