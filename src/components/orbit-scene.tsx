"use client";

import { useEffect, useId, useRef, useState } from "react";

const EMAIL = "terziiskitsoncho@gmail.com";
const GITHUB = "https://github.com/tsoncho";

const PHASES = ["void", "rise", "name", "rings", "live"] as const;
type Phase = (typeof PHASES)[number];
type Panel = "about" | "projects" | null;

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .5A11.5 11.5 0 0 0 .5 12.3c0 5.2 3.4 9.6 8.1 11.2.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.7.2 2.9.1 3.2.8.9 1.2 2 1.2 3.3 0 4.7-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        d="M3.5 6.5h17v11h-17z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        d="m4 7 8 6 8-6"
      />
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z"
      />
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M12 12.2 20 8M12 12.2V20.5M12 12.2 4 8" />
    </svg>
  );
}

export function OrbitScene() {
  const [phase, setPhase] = useState<Phase>("void");
  const [panel, setPanel] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("live");
      return;
    }

    const steps: Array<[number, Phase]> = [
      [1900, "rise"],
      [3400, "name"],
      [4500, "rings"],
      [6000, "live"],
    ];
    const timers = steps.map(([at, next]) => window.setTimeout(() => setPhase(next), at));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [panel]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const field = document.createElement("textarea");
      field.value = EMAIL;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <main className="cosmos" data-phase={phase}>
      <div className="stars" aria-hidden="true" />

      <header className="mark">
        <span>Tsoncho</span>
      </header>

      <div className="system" aria-label="Tsoncho">
        <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
          <ellipse className="ring ring-a" cx="50" cy="50" rx="46" ry="40" pathLength="100" />
          <ellipse className="ring ring-b" cx="50" cy="50" rx="40" ry="34" pathLength="100" />
          <ellipse className="ring ring-c" cx="50" cy="50" rx="34" ry="34" pathLength="100" />
        </svg>

        <a className="node node-github" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
          <span className="node-icon">
            <GitHubIcon />
          </span>
          <span className="node-name">GitHub</span>
        </a>

        <button className="node node-mail" type="button" onClick={copyEmail} aria-label={copied ? "Copied" : "Email"}>
          <span className="node-icon">
            <MailIcon />
          </span>
          <span className="node-name">{copied ? "Copied" : "Email"}</span>
        </button>

        <button className="node node-projects" type="button" onClick={() => setPanel("projects")} aria-label="Projects">
          <span className="node-icon">
            <ProjectsIcon />
          </span>
          <span className="node-name">Projects</span>
        </button>

        <button className="core" type="button" onClick={() => setPanel("about")}>
          <span className="sphere" aria-hidden="true" />
          <span className="core-copy">
            <span className="core-name">Tsoncho</span>
            <span className="core-hint">About</span>
          </span>
        </button>
      </div>

      {panel ? (
        <div className="veil" onClick={() => setPanel(null)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <button ref={closeRef} className="sheet-close" type="button" onClick={() => setPanel(null)}>
              Close
            </button>
            {panel === "about" ? (
              <>
                <p className="sheet-kicker">About</p>
                <h2 id={titleId}>Tsoncho Terziyski</h2>
                <p>Exploring how intelligence becomes useful software.</p>
                <p>Turning repetitive work into systems.</p>
                <p>Trying ideas to see what happens.</p>
              </>
            ) : (
              <>
                <p className="sheet-kicker">Projects</p>
                <h2 id={titleId}>Available soon</h2>
                <p>Work lands here when it is ready to show.</p>
              </>
            )}
          </div>
        </div>
      ) : null}

      <div className={`curtain${phase === "void" ? "" : " is-lift"}`} aria-hidden="true">
        <svg className="curtain-ring" viewBox="0 0 100 100">
          <circle className="draw draw-c" cx="50" cy="50" r="8" pathLength="100" />
          <circle className="draw draw-a" cx="50" cy="50" r="18" pathLength="100" />
          <circle className="draw draw-b" cx="50" cy="50" r="30" pathLength="100" />
        </svg>
      </div>

      <p className="sr-only" aria-live="polite">
        {copied ? `Copied ${EMAIL}` : ""}
      </p>
    </main>
  );
}
