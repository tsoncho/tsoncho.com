"use client";

import { useEffect, useId, useRef, useState } from "react";

const EMAIL = "terziiskitsoncho@gmail.com";
const GITHUB = "https://github.com/tsoncho";

type Panel = "about" | "projects" | null;

export function OrbitScene() {
  const [booting, setBooting] = useState(true);
  const [gone, setGone] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduced ? 280 : 2600;
    const fade = window.setTimeout(() => setBooting(false), hold);
    const drop = window.setTimeout(() => setGone(true), hold + (reduced ? 200 : 700));
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(drop);
    };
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
    <main className="cosmos">
      <div className="stars" aria-hidden="true" />

      <header className="mark">
        <span>Tsoncho</span>
        <span className="mark-year">2026</span>
      </header>

      <div className="system" aria-label="Tsoncho">
        <div className="lane lane-a">
          <a
            className="sat sat-github"
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
          >
            <span className="sat-face">
              <span className="sat-dot" />
              <span className="sat-label">GitHub</span>
            </span>
          </a>
        </div>

        <div className="lane lane-b">
          <button className="sat sat-mail" type="button" onClick={copyEmail}>
            <span className="sat-face">
              <span className="sat-dot" />
              <span className="sat-label">{copied ? "Copied" : "Email"}</span>
            </span>
          </button>
        </div>

        <div className="lane lane-c">
          <button
            className="sat sat-projects"
            type="button"
            onClick={() => setPanel("projects")}
          >
            <span className="sat-face">
              <span className="sat-dot" />
              <span className="sat-label">Projects</span>
            </span>
          </button>
        </div>

        <button className="core" type="button" onClick={() => setPanel("about")}>
          <span className="sphere" aria-hidden="true">
            <span className="sphere-sheen" />
          </span>
          <span className="core-name">Tsoncho</span>
          <span className="core-hint">About</span>
        </button>
      </div>

      <p className="hint">The sphere opens about. The orbits are links.</p>

      {panel ? (
        <div className="veil" onClick={() => setPanel(null)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="sheet-close"
              type="button"
              onClick={() => setPanel(null)}
            >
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

      {gone ? null : (
        <div className={`loader${booting ? "" : " is-done"}`} aria-hidden="true">
          <div className="loader-ring" />
          <div className="loader-sphere" />
          <p className="loader-name">Tsoncho</p>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {copied ? `Copied ${EMAIL}` : ""}
      </p>
    </main>
  );
}
