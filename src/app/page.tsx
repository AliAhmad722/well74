// app/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";

const SNIPPET = `// init: hacker console
const user = "Ali Ahmad";
const role = "AI Student";

console.log("User:", user);
console.log("Role:", role);
console.log("Status: booting neural agent...");

for (let i = 0; i < 3; i++) {
  console.log("ping", i);
}

// scanning network...
console.log("Scan complete. No threats found.");
`;

export default function HackerPage() {
  const [typed, setTyped] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const idxRef = useRef(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    // typing effect
    function step() {
      const i = idxRef.current;
      if (i <= SNIPPET.length) {
        setTyped(SNIPPET.slice(0, i));
        idxRef.current = i + 1;
        intervalRef.current = window.setTimeout(step, 14); // speed: lower = faster
      } else {
        // finished typing, simulate running and push logs
        simulateRun();
      }
    }
    step();

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function simulateRun() {
    // push lines gradually to logs
    const outputLines = [
      "→ Compiling module: core.sys ... done",
      "→ Loading neural agent... [█████_____]",
      "→ Neural agent: ONLINE",
      "→ Starting telemetry...",
      "User: Ali Ahmad",
      "Role: AI Student",
      "Status: booting neural agent...",
      "ping 0",
      "ping 1",
      "ping 2",
      "→ Scanning network endpoints...",
      "→ Scan complete. No threats found.",
      ">> SESSION READY",
    ];
    let k = 0;
    const t = setInterval(() => {
      setLogs((prev) => [...prev, outputLines[k]]);
      k++;
      if (k >= outputLines.length) clearInterval(t);
    }, 450);
  }

  // click to clear logs / restart
  function handleRestart() {
    setTyped("");
    setLogs([]);
    idxRef.current = 0;
    if (intervalRef.current) clearTimeout(intervalRef.current);
    // small delay then restart typing
    setTimeout(() => {
      // re-run effect-like typing
      let i = 0;
      function step2() {
        if (i <= SNIPPET.length) {
          setTyped(SNIPPET.slice(0, i));
          i++;
          intervalRef.current = window.setTimeout(step2, 10);
        } else {
          simulateRun();
        }
      }
      step2();
    }, 200);
  }

  // cursor blink style via CSS class .cursor (in globals.css)
  return (
    <main className="h-screen hacker-bg text-neon flex items-center justify-center p-6">
      {/* matrix overlay */}
      <div className="matrix" aria-hidden />

      <div className="terminal" role="region" aria-label="Hacker terminal">
        <div className="term-header">
          <div className="dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="term-title">ali@matrix: ~/ai-project</div>
          <button className="btn" onClick={handleRestart} title="Restart typing">
            Restart
          </button>
        </div>

        <div className="term-body">
          <div className="left-pane">
            <pre className="code-block">
              <code>{typed}</code>
              <span className="cursor">▉</span>
            </pre>
          </div>

          <div className="right-pane" aria-live="polite">
            <div className="log-title">Console</div>
            <div className="logs">
              {logs.map((l, i) => (
                <div key={i} className="log-line">
                  <span className="log-time">{new Date().toLocaleTimeString()}</span>
                  <span className="log-text">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="term-footer">Press <kbd>R</kbd> to restart</div>
      </div>
    </main>
  );
}
