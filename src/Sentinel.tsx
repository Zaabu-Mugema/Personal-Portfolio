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
  Terminal,
  TriangleAlert,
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
// One display line per synthetic Windows event, keyed by replay record ID.
const logs = [
  "4625  Network logon failed",
  "4625  Same source detected",
  "4625  Same account targeted",
  "4625  4 matching failures",
  "CLUSTER  5 failures grouped",
  "4625  Cluster count = 6",
  "4625  Cluster count = 7",
  "ALERT  Rule 60204 · Level 10",
  "REVIEW  9 failures in 5.23s",
];

function Replay({ hidden }: { hidden: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [count, setCount] = useState(1);
  const [chars, setChars] = useState(() => (paused ? logs[0].length : 0));
  const line = logs[count - 1];
  const typed = chars >= line.length;
  const finished = count === logs.length && typed;
  const alert = count > 8 || (count === 8 && typed);
  const feed = useRef<HTMLDivElement>(null);
  const playing = !paused && !finished;
  const checkpoint = checkpoints
    .filter((c) => c.at <= (typed ? count : Math.max(1, count - 1)))
    .at(-1)!;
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
    const timer = window.setTimeout(
      () => {
        if (!typed) {
          setChars((n) =>
            matchMedia("(prefers-reduced-motion: reduce)").matches
              ? line.length
              : n + 1,
          );
        } else {
          setCount((n) => n + 1);
          setChars(0);
        }
      },
      typed ? (checkpoint.at === count ? 2200 : 420) : 28,
    );
    return () => window.clearTimeout(timer);
  }, [chars, typed, line, checkpoint, count, playing, hidden, visible]);
  useEffect(() => {
    const el = feed.current!;
    el.scrollTop = el.scrollHeight;
  }, [count, chars]);
  return (
    <div
      className="incident"
      ref={panel}
      role="group"
      aria-label="Simulated Windows sign-in investigation"
    >
      <div className="incident-bar">
        <span>
          <Terminal size={16} /> Sentinel / Replay
        </span>
        <button
          onClick={() => {
            if (finished) {
              setCount(1);
              setChars(0);
            }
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
        <div className="log-prompt">
          <b>analyst@sentinel</b> ~ $ <span>replay winlog</span>
        </div>
        <div className="log-meta">
          SYNTHETIC DATA <span>Windows / 4625</span>
        </div>
        <div
          className="log-feed"
          ref={feed}
          role="log"
          aria-label="Simulated event stream"
          aria-live="off"
        >
          <div className="log-ready">› Wazuh connected · replay only</div>
          <div className="log-ready">› Watching network sign-ins…</div>
          {logs.slice(0, count).map((text, i) => (
            <div
              key={i}
              className="log-entry"
              data-level={i >= 7 ? "high" : i === 4 ? "group" : "info"}
            >
              <span>{9901 + i}</span>
              <div>
                {i === count - 1 ? text.slice(0, chars) : text}
                {i === count - 1 && playing && <i aria-hidden="true" />}
              </div>
            </div>
          ))}
        </div>{" "}
        <div className="incident-steps">
          {checkpoints.map((c) => (
            <button
              key={c.at}
              aria-label={`Inspect event ${c.at}, ${c.label}`}
              aria-pressed={checkpoint.at === c.at}
              onClick={() => {
                setPaused(true);
                setCount(c.at);
                setChars(logs[c.at - 1].length);
              }}
            >
              #{c.at}
            </button>
          ))}
        </div>
        <div
          className="incident-result"
          data-alert={alert}
          aria-live={playing ? "off" : "polite"}
        >
          <strong>
            {alert ? (
              <>
                <TriangleAlert size={16} /> High severity · Level 10
              </>
            ) : (
              checkpoint.label
            )}
          </strong>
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
