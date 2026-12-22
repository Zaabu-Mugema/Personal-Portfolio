import {
  useEffect,
  useState,
  useRef,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ShieldCheck,
  Pause,
  Play,
  RotateCcw,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { github, newTab } from "./profileLinks";
import "./sentinel.css";

const checkpoints = [
  {
    at: 1,
    label: "First failure",
    detail:
      "Windows logged a failed network sign-in. Wazuh matched rule 60122.",
  },
  {
    at: 5,
    label: "Failures grouped",
    detail:
      "Sentinel grouped five failures from the same source against one account.",
  },
  {
    at: 8,
    label: "High severity",
    detail:
      "Wazuh raised rule 60204 at level 10. The sequence needs analyst review.",
  },
  {
    at: 9,
    label: "Review required",
    detail:
      "Nine failures in 5.23 seconds. Check for an outdated service password or credential guessing.",
  },
];
function Replay({ hidden }: { hidden: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [count, setCount] = useState(1);
  const finished = count === 9;
  const playing = !paused && !finished;
  const checkpoint = checkpoints.filter((c) => c.at <= count).at(-1)!;
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.45),
      { threshold: 0.45 },
    );
    observer.observe(panel.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || hidden || !visible) return;
    const timer = setTimeout(
      () => setCount((n) => Math.min(9, n + 1)),
      checkpoint.at === count ? 2650 : 940,
    );
    return () => clearTimeout(timer);
  }, [count, checkpoint, playing, hidden, visible]);
  const points = Array.from({ length: count }, (_, i) => [
    12 + 47 * i,
    110 - i * 11.5,
  ]);
  const [x, y] = points[count - 1];
  return (
    <div
      className="incident"
      ref={panel}
      role="group"
      aria-label="Simulated Windows sign-in investigation"
    >
      <div className="incident-bar">
        <span>
          <Activity size={16} /> Synthetic replay
        </span>
        <button
          onClick={() => {
            if (finished) setCount(1);
            setPaused(finished ? false : !paused);
          }}
        >
          {finished ? (
            <RotateCcw size={14} />
          ) : playing ? (
            <Pause size={14} />
          ) : (
            <Play size={14} />
          )}
          {finished ? "Replay" : playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="incident-body">
        <div className="incident-count">
          <span>
            <strong>{String(count).padStart(2, "0")}</strong> Failed sign-ins
          </span>
          <span>EVENT 4625</span>
        </div>
        <svg
          className="incident-plot"
          viewBox="0 0 400 126"
          role="img"
          aria-label={count + " of 9 simulated failures. " + checkpoint.label}
        >
          <defs>
            <linearGradient id="eventFill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#41ffc1" stopOpacity=".34" />
              <stop offset="1" stopColor="#41ffc1" stopOpacity=".01" />
            </linearGradient>
          </defs>
          {[18, 41, 64, 87, 110].map((v) => (
            <path key={v} d={`M0 ${v}H400`} stroke="#aaffda20" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M${12 + i * 47} 4v116`}
              stroke="#aaffda22"
              strokeDasharray="3 4"
            />
          ))}
          <polygon
            points={`12,120 ${points.join(" ")} ${x},120`}
            fill="url(#eventFill)"
          />
          <polyline
            points={points.join(" ")}
            fill="none"
            stroke="#50ffab"
            strokeWidth="2.5"
          />
          {points.map(([px, py], i) => (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={4}
              fill={i >= 7 ? "#ffc178" : "#50ffab"}
            />
          ))}
          <circle
            cx={x}
            cy={y}
            r={10}
            fill="none"
            stroke={count >= 8 ? "#ffc178" : "#50ffab"}
          />
        </svg>
        <div className="incident-steps">
          {checkpoints.map((c) => (
            <button
              key={c.at}
              aria-label={`Inspect event ${c.at}, ${c.label}`}
              aria-pressed={checkpoint.at === c.at}
              onClick={() => {
                setPaused(true);
                setCount(c.at);
              }}
            >
              #{c.at}
            </button>
          ))}
        </div>
        <div
          className="incident-result"
          data-alert={count >= 8}
          aria-live={playing ? "off" : "polite"}
        >
          <strong>{checkpoint.label}</strong>
          <p>{checkpoint.detail}</p>
        </div>
      </div>
    </div>
  );
}

export function SentinelFeature({
  open,
  hidden,
  children,
}: {
  open: MouseEventHandler<HTMLAnchorElement>;
  hidden: boolean;
  children: ReactNode;
}) {
  return (
    <div className="sentinel-feature">
      <div className="sentinel-copy">
        <small>
          <ShieldCheck size={18} /> Featured project
        </small>
        <h2>
          Sentinel<b>.</b>
        </h2>
        <strong>AI-powered SOC dashboard</strong>
        <p>
          I built Sentinel to help analysts turn repeated Windows sign-in
          failures into a single case they can investigate.
        </p>
        <a href="#project/sentinel" className="study-link" onClick={open}>
          Explore Sentinel <ArrowRight size={18} />
          <span>Case study</span>
        </a>
        {children}
      </div>
      <Replay hidden={hidden} />
    </div>
  );
}

export function SentinelStudy({ screenshot }: { screenshot: string }) {
  return (
    <div className="sentinel-study">
      <h3>When do failed sign-ins become a case?</h3>
      <p>
        A single failed sign-in could be a typo. Nine failures from one source
        in a few seconds deserve a closer look. I wanted an analyst to see that
        pattern without losing the individual records behind it.
      </p>
      <img
        src={screenshot}
        alt="Sentinel security overview with alert counts and activity history"
      />
      <h3>How the dashboard works</h3>
      <div className="study-flow">
        {["Windows", "Wazuh", "FastAPI", "React"].map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <p>
        Wazuh collects Windows security events. My Python service turns its
        alerts into searchable records for the React dashboard. Analysts can
        group related failures, review the evidence, and save case notes in
        PostgreSQL.
      </p>
      <p>
        Before asking for an AI assessment, the analyst can inspect the fields
        proposed for a single OpenAI request. The offline demo uses a saved,
        analyst-written assessment.
      </p>
      <h3>Two signals in one timeline</h3>
      <p>
        Windows event 4625 describes a failed sign-in. Wazuh rules describe how
        the detection engine interpreted it. I kept those identifiers separate
        so analysts can tell when a dashboard grouping becomes a high-severity
        alert.
      </p>
      <ol>
        {checkpoints.map((c) => (
          <li key={c.at}>
            <b>#{c.at}</b>
            <div>
              <strong>{c.label}</strong>
              <p>{c.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3>What I verified</h3>
      <p>
        I verified that a failed sign-in reached the live Wazuh indexer. I
        tested the nine-event sequence separately with synthetic Windows records
        in an isolated Wazuh engine. The replay showed a pattern worth
        investigating. It did not establish a compromise.
      </p>
      <h3>What I’d test next</h3>
      <p>
        I’d verify the repeated-failure alert across the full lab pipeline and
        add context about scheduled services to help analysts distinguish stale
        credentials from suspicious activity.
      </p>
      <a
        {...newTab}
        href={
          github + "/AI-Powerred-SOC-dashboard/blob/HEAD/docs/validation.md"
        }
      >
        Read the validation notes <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
