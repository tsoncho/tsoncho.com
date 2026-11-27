"use client";

import { useEffect, useId, useRef, useState } from "react";

const EMAIL = "terziiskitsoncho@gmail.com";
const GITHUB = "https://github.com/tsoncho";

const PHASES = ["void", "core", "name", "rings", "links", "live"] as const;
type Phase = (typeof PHASES)[number];
type Panel = "about" | "projects" | null;

const STATUS: Record<Phase, string> = {
  void: "Calibrating",
  core: "Core online",
  name: "Identity lock",
  rings: "Mapping orbits",
  links: "Linking channels",
  live: "System online",
};

function passed(phase: Phase, mark: Phase) {
  return PHASES.indexOf(phase) >= PHASES.indexOf(mark);
}

export function OrbitScene() {
  const [phase, setPhase] = useState<Phase>("void");
  const [panel, setPanel] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const copyTimer = useRef<number | null>(null);
  const live = phase === "live";

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("live");
      return;
    }

    const steps: Array<[number, Phase]> = [
      [700, "core"],
      [1700, "name"],
      [2700, "rings"],
      [4600, "links"],
      [5900, "live"],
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
      <div className="void-grid" aria-hidden="true" />
      <div className="stars" aria-hidden="true" />
      <div className="frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header className="mark">
        <span>Tsoncho</span>
        <span>{live ? "System online" : STATUS[phase]}</span>
      </header>

      <div className="system" aria-label="Tsoncho">
        <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
          <ellipse className="ring ring-a" cx="50" cy="50" rx="39" ry="15" pathLength="100" transform="rotate(-18 50 50)" />
          <ellipse className="ring ring-b" cx="50" cy="50" rx="45" ry="23" pathLength="100" transform="rotate(24 50 50)" />
          <ellipse className="ring ring-c" cx="50" cy="50" rx="31" ry="31" pathLength="100" transform="rotate(68 50 50)" />
        </svg>

        <div className="lane lane-a">
          <a className="sat sat-github" href={GITHUB} target="_blank" rel="noreferrer">
            <span className="sat-face">
              <span className="sat-index">01</span>
              <span className="sat-label">GitHub</span>
            </span>
          </a>
        </div>

        <div className="lane lane-b">
          <button className="sat sat-mail" type="button" onClick={copyEmail}>
            <span className="sat-face">
              <span className="sat-index">02</span>
              <span className="sat-label">{copied ? "Copied" : "Email"}</span>
            </span>
          </button>
        </div>

        <div className="lane lane-c">
          <button className="sat sat-projects" type="button" onClick={() => setPanel("projects")}>
            <span className="sat-face">
              <span className="sat-index">03</span>
              <span className="sat-label">Projects</span>
            </span>
          </button>
        </div>

        <button className="core" type="button" onClick={() => setPanel("about")}>
          <span className="sphere" aria-hidden="true">
            <span className="meridian" />
            <span className="equator" />
            <span className="sphere-sheen" />
          </span>
          <span className="core-copy">
            <span className="core-name">Tsoncho</span>
            <span className="core-hint">About</span>
          </span>
        </button>
      </div>

      <p className="status" aria-hidden={live}>
        {STATUS[phase]}
      </p>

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

      <div className={`iris${passed(phase, "core") ? " is-open" : ""}${live ? " is-gone" : ""}`} aria-hidden="true">
        <p className="iris-status">{STATUS[phase]}</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {copied ? `Copied ${EMAIL}` : ""}
      </p>
    </main>
  );
}
