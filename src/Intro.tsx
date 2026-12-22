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
    <div className="scope" aria-hidden="true">
      <div className="dust">
        {Array.from({ length: 86 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 61.803) % 100) + "%",
              height: 6 + ((i * 31) % 21) + "dvh",
              animationDelay: -((i * 17.38) % 8) + "s",
              animationDuration: 5 + (i % 7) + "s",
              opacity: 0.14 + (i % 6) * 0.075,
            }}
          />
        ))}
      </div>
      <div className="radar">
        <div className="sweep" />
        <svg viewBox="-300 -300 600 600" fill="none" stroke="currentColor">
          {[48, 100, 155, 210, 265, 289, 360, 450, 560, 695, 840, 1000].map(
            (r) => (
              <circle
                key={r}
                r={r}
                opacity={r > 290 ? 0.095 : 0.36}
                strokeWidth={r > 290 ? 0.55 : 1.1}
              />
            ),
          )}
          <circle r="127" strokeDasharray="10 6" opacity=".38" />
          <circle r="240" strokeDasharray="3 5" opacity=".4" />
          {Array.from({ length: 144 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 2.5})`}>
              {i % 6 === 0 && (
                <path d="M0 -22V-1200" opacity=".12" strokeWidth=".5" />
              )}
              <path
                d={i % 6 === 0 ? "M0 -279V-299" : "M0 -286V-291"}
                opacity={i % 6 === 0 ? 0.85 : 0.4}
                strokeWidth=".8"
              />
            </g>
          ))}
          {[100, 155, 210, 265, 289].map((r, i) => (
            <circle
              key={r}
              r={r}
              strokeWidth={i === 4 ? 2.5 : 1.5}
              strokeDasharray={r * 1.22 + " " + r * 5.07}
              transform={`rotate(${i * 88 - 150})`}
              opacity=".85"
            />
          ))}
          <circle r="4" fill="white" className="beacon" />
          {[
            [16, 218],
            [54, 124],
            [92, 258],
            [121, 175],
            [240, 236],
            [275, 115],
            [326, 176],
            [342, 71],
          ].map(([angle, r], i) => (
            <g
              key={angle}
              transform={`rotate(${angle} 0 0) translate(0 ${-r})`}
            >
              <g
                className="echo"
                style={{ animationDelay: 0.35 + angle / 120 + "s" }}
              >
                <circle r="3.1" fill="#edfffb" className="beacon" />
                {i % 3 === 0 && (
                  <>
                    <circle r="13" opacity=".72" />
                    <circle r="23" opacity=".35" strokeWidth=".65" />
                  </>
                )}
              </g>
            </g>
          ))}
        </svg>
      </div>
      <div className="telemetry">
        ZK / 01
        <br />
        RADAR ONLINE
      </div>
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
      <Radar />
      <div className="console">
        <div className="identity">Zaabu's Portfolio Journey</div>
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
