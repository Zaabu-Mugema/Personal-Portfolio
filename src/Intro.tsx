import { memo, useLayoutEffect, useRef, useState } from "react";
import "./intro.css";

const messages = [
  "Initializing radar sweep...",
  "Scanning network perimeter...",
  "Verifying identity...",
];
const start = 2860,
  finish = 5190,
  fade = 6050,
  end = 6840;

function RadarScene() {
  return (
    <div className="radar" aria-hidden="true">
      <div className="sweep" />
      <svg viewBox="0 0 300 300" fill="none" stroke="currentColor">
        {[29, 58, 87, 116, 139, 148].map((r) => (
          <circle
            key={r}
            cx="150"
            cy="150"
            r={r}
            opacity={r === 139 ? 0.75 : 0.3}
          />
        ))}
        {Array.from({ length: 120 }, (_, i) => (
          <path
            key={i}
            d={i % 10 === 0 ? "M150 2v11" : "M150 2v4"}
            transform={`rotate(${i * 3} 150 150)`}
            opacity={i % 10 === 0 ? 1 : 0.55}
          />
        ))}
        <path d="M11 150H289M150 11V289" opacity=".5" />
        <path
          d="M52 52L248 248M52 248L248 52"
          strokeDasharray="2 5"
          opacity=".28"
        />
        <circle cx="150" cy="150" r="3" fill="currentColor" />
        {[
          [50, 76],
          [133, 105],
          [218, 53],
          [282, 109],
          [328, 83],
        ].map(([angle, r]) => (
          <g key={angle} transform={`rotate(${angle} 150 150)`}>
            <g
              className="echo"
              style={{ animationDelay: 0.35 + angle / 150 + "s" }}
            >
              <circle cx="150" cy={150 - r} r="3" fill="currentColor" />
              <circle cx="150" cy={150 - r} r="8" opacity=".55" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

const Radar = memo(RadarScene);
export function Intro({ done }: { done: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [time, setTime] = useState(0);
  const progress = Math.floor(
    100 * Math.min(1, Math.max(0, (time - start) / (finish - start))),
  );
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    const beginning = performance.now();
    let id = 0;
    function tick(now: number) {
      const elapsed = now - beginning;
      if (elapsed >= end) {
        done();
        return;
      }
      setTime(elapsed);
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      el.close();
    };
  }, [done]);
  return (
    <dialog
      ref={dialog}
      className={"boot" + (time >= fade ? " dissolve" : "")}
      onCancel={done}
      aria-label="Portfolio introduction"
    >
      <div className="dust" aria-hidden="true">
        {Array.from({ length: 145 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 61.803) % 100) + "%",
              top: ((i * i * 23.542) % 110) + "%",
              animationDelay: -(i % 53) * 0.15 + "s",
            }}
          />
        ))}
      </div>
      <div className="console">
        <Radar />
        <div className="identity">Zaabu Kyabayinze</div>
        <div className="terminal" aria-hidden="true">
          {messages.map((line, i) => {
            const count = Math.max(0, Math.floor((time - 1510 - i * 450) / 14));
            return (
              <div key={line}>
                {count > 0 && (
                  <>
                    <span>&gt; </span>
                    {line.slice(0, count)}
                    {count < line.length && "▌"}
                  </>
                )}
              </div>
            );
          })}
        </div>
        <div
          className="meter"
          style={{ visibility: time >= start ? "visible" : "hidden" }}
        >
          <div>
            System scan <output>{progress}%</output>
          </div>
          <div className="track">
            <div style={{ width: progress + "%" }} />
          </div>
        </div>
        <div className={time >= finish ? "granted" : ""} role="status">
          {time >= finish ? "ACCESS GRANTED" : ""}
        </div>
      </div>
      <button className="skip" onClick={done}>
        Skip intro <span>↗</span>
      </button>
    </dialog>
  );
}
