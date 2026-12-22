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
    <div className="project-study">
      <h3>About the project</h3>
      <p>
        I designed and developed Sentinel to simulate the work of a Security
        Operations Center. The challenge was deciding which events belong
        together when an analyst has hundreds of alerts to review.
      </p>
      <p>
        Take a failed Windows sign-in. One failure could be a typo. Nine
        failures from the same source against the same account in a few seconds
        deserve a closer look. I wanted analysts to see that pattern and still
        be able to inspect each event behind it.
      </p>
      <img
        src={screenshot}
        alt="Sentinel security overview with alert counts and activity history"
      />
      <h3>How I built Sentinel</h3>
      <div className="study-flow">
        {["Windows", "Wazuh on Ubuntu", "FastAPI", "React.js"].map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <p>
        I set up an Ubuntu virtual machine in VirtualBox and integrated Wazuh to
        collect security events from Windows endpoints. I built a React.js
        dashboard where analysts can monitor endpoint activity, review alerts,
        and manage investigations in one place.
      </p>
      <p>
        My Python backend uses FastAPI to connect the dashboard to the
        monitoring services through a REST API. PostgreSQL stores investigation
        cases and analyst notes so the reasoning behind each decision stays with
        the case.
      </p>
      <h3>Where AI fits into the investigation</h3>
      <p>
        I integrated the OpenAI API to summarize alerts, explain why activity
        might be suspicious, and recommend follow-up checks. The analyst can
        inspect the fields before sending a request and decides how to act on
        the response. The offline demo uses a saved, analyst-written assessment.
      </p>
      <h3>Why the timestamps mattered</h3>
      <p>
        While troubleshooting virtual machine networking, API connectivity, and
        server synchronization, I found that the clocks on my Ubuntu VM and
        Windows endpoint were out of sync. That made it difficult to tell which
        events happened together. I corrected the clock mismatch so I could
        compare timestamps and correlate events across the two systems.
      </p>
      <h3>Key features</h3>
      <ul className="study-features">
        {[
          "Centralized security monitoring dashboard",
          "Wazuh event collection and monitoring",
          "Windows endpoint activity monitoring",
          "Suspicious activity and failed-login investigation",
          "AI-generated alert summaries",
          "Suggested investigation steps from the OpenAI API",
          "Incident and case management",
          "Investigation notes stored in PostgreSQL",
          "Python backend with a FastAPI REST API",
          "Analyst review of evidence and AI requests",
        ].map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <h3>What this project demonstrates</h3>
      <p>
        Sentinel brings together my interests in software engineering, AI, and
        cybersecurity. I practiced security monitoring, SIEM integration,
        endpoint detection, and incident investigation while building the full
        stack. The project also required REST API development, database
        management, AI integration, Linux administration, and infrastructure
        troubleshooting.
      </p>{" "}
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
