import { useRef, useState } from "react";
import { mvpBugs, type MvpBugSpec } from "./labData";

type BugId = MvpBugSpec["id"];

export default function MvpRescueLab() {
  const [fixed, setFixed] = useState<Record<BugId, boolean>>({
    overflow: false,
    "double-submit": false,
    hydration: false,
    "auth-flash": false,
  });
  const [selectedId, setSelectedId] = useState<BugId>("overflow");
  const [viewport, setViewport] = useState<"mobile" | "desktop">("mobile");
  const [submitting, setSubmitting] = useState(false);
  const [chargeLog, setChargeLog] = useState<string[]>([]);
  const [unauthPreview, setUnauthPreview] = useState(false);
  const inFlightRef = useRef(false);

  const fixedCount = Object.values(fixed).filter(Boolean).length;
  const activeBug = mvpBugs.find((b) => b.id === selectedId) ?? mvpBugs[0];

  const toggleBug = (id: BugId) => {
    setSelectedId(id);
    setFixed((prev) => ({ ...prev, [id]: !prev[id] }));
    if (id === "double-submit") setChargeLog([]);
  };

  const setAll = (state: boolean) => {
    setFixed({
      overflow: state,
      "double-submit": state,
      hydration: state,
      "auth-flash": state,
    });
    setChargeLog([]);
  };

  const handleCheckout = () => {
    const isFixed = fixed["double-submit"];
    if (isFixed && inFlightRef.current) {
      setChargeLog((prev) => [
        `Blocked duplicate click (idempotency lock active)`,
        ...prev.slice(0, 3),
      ]);
      return;
    }
    inFlightRef.current = true;
    setSubmitting(true);
    const seq = chargeLog.filter((l) => l.startsWith("POST /api/checkout")).length + 1;
    setChargeLog((prev) => [
      isFixed
        ? `POST /api/checkout #${seq} (key=ord_9f2a, single request)`
        : `POST /api/checkout #${seq} (unthrottled duplicate risk)`,
      ...prev.slice(0, 3),
    ]);
    window.setTimeout(() => {
      inFlightRef.current = false;
      setSubmitting(false);
    }, 650);
  };

  const brokenDateLabel = "12/16/2026, 3:00 AM != 2026. 12. 16. 12:00 PM";
  const fixedDateLabel = "Dec 16, 2026, 3:00 AM UTC";

  return (
    <section id="mvp-rescue" className="lab-section" aria-labelledby="mvp-rescue-heading">
      <div className="lab-sec-head">
        <div>
          <p className="lab-kicker mono">EXPERIMENT 02 / AI MVP RESCUE</p>
          <h2 id="mvp-rescue-heading">Vibe-Coded MVP Bug Rescue Inspector</h2>
        </div>
        <p className="lab-sec-note">
          Prototypes generated with Lovable, Bolt, or Cursor often look finished until real traffic hits. Toggle each
          fix below and test the live preview by double-clicking checkout or switching to a 375px viewport.
        </p>
      </div>

      <div className="lab-toolbar" role="toolbar" aria-label="MVP rescue controls">
        <div className="lab-seg" role="group" aria-label="Preview viewport">
          <button
            type="button"
            className={viewport === "mobile" ? "is-active" : undefined}
            aria-pressed={viewport === "mobile"}
            onClick={() => setViewport("mobile")}
          >
            375px Mobile
          </button>
          <button
            type="button"
            className={viewport === "desktop" ? "is-active" : undefined}
            aria-pressed={viewport === "desktop"}
            onClick={() => setViewport("desktop")}
          >
            Desktop
          </button>
        </div>
        <div className="lab-actions">
          <button
            type="button"
            className="lab-btn"
            aria-pressed={unauthPreview}
            onClick={() => {
              setSelectedId("auth-flash");
              setUnauthPreview((v) => !v);
            }}
          >
            Visitor: {unauthPreview ? "Signed out" : "Signed in"}
          </button>
          <button type="button" className="lab-btn" onClick={() => setAll(true)}>
            Apply all 4 fixes
          </button>
          <button type="button" className="lab-btn lab-btn-ghost" onClick={() => setAll(false)}>
            Reset to broken
          </button>
        </div>
      </div>

      <div className="mvp-grid">
        <div className="lab-panel">
          <div className="lab-panel-bar">
            <span className="mono">PRODUCTION READINESS</span>
            <span className={`mono ${fixedCount === 4 ? "is-good" : "is-bad"}`}>
              {fixedCount} / {mvpBugs.length} resolved
            </span>
          </div>
          <ul className="mvp-list">
            {mvpBugs.map((bug) => {
              const isFixed = fixed[bug.id];
              const isSelected = selectedId === bug.id;
              return (
                <li key={bug.id} className={isSelected ? "is-selected" : undefined}>
                  <div className="mvp-item-row">
                    <label className="mvp-check">
                      <input
                        type="checkbox"
                        checked={isFixed}
                        onChange={() => toggleBug(bug.id)}
                      />
                      <span className="mvp-item-title">{bug.title}</span>
                    </label>
                    <button
                      type="button"
                      className="mvp-inspect-btn mono"
                      onClick={() => setSelectedId(bug.id)}
                    >
                      {isFixed ? "FIXED" : "BROKEN"}
                    </button>
                  </div>
                  <p className="mvp-item-desc">{isFixed ? bug.fixSummary : bug.symptom}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lab-panel">
          <div className="lab-panel-bar">
            <span className="mono">LIVE COMPONENT PREVIEW</span>
            <span className="mono lab-dim">{viewport === "mobile" ? "375px container" : "Fluid desktop"}</span>
          </div>

          <div className={`mvp-preview-wrap ${viewport === "mobile" ? "is-mobile" : ""}`}>
            <div className="mvp-app-frame">
              <div className="mvp-app-top">
                <span className="mono">ACME BILLING MVP</span>
                <span className={`mono ${fixed.hydration ? "is-good" : "is-bad"}`}>
                  {fixed.hydration ? fixedDateLabel : brokenDateLabel}
                </span>
              </div>

              {!fixed.hydration && (
                <div className="mvp-warn" role="alert">
                  React hydration warning: server HTML timestamp did not match client locale.
                </div>
              )}

              {unauthPreview && fixed["auth-flash"] ? (
                <div className="mvp-gate">
                  <p className="mono">401 / ROUTE GATE ACTIVE</p>
                  <p>Protected workspace data is blocked before render until the session cookie is verified.</p>
                </div>
              ) : (
                <>
                  {unauthPreview && !fixed["auth-flash"] && (
                    <div className="mvp-warn" role="alert">
                      Auth leak: MRR data rendered for signed-out visitor before useEffect redirect fired.
                    </div>
                  )}

                  <div className="mvp-kpi-row">
                    <div>
                      <span className="lab-dim mono">MONTHLY REVENUE</span>
                      <strong>$14,280.00</strong>
                    </div>
                    <div>
                      <span className="lab-dim mono">PLAN</span>
                      <strong>Pro Seat / $49</strong>
                    </div>
                  </div>

                  <div className={`mvp-checkout-shell ${fixed.overflow ? "is-fixed" : "is-broken"}`}>
                    <div className="mvp-checkout-bar">
                      <div className="mvp-checkout-copy">
                        <strong>Upgrade workspace seat</strong>
                        <span>Instant billing sync with Stripe webhook</span>
                      </div>
                      <button
                        type="button"
                        className="mvp-pay-btn"
                        disabled={fixed["double-submit"] && submitting}
                        onClick={handleCheckout}
                      >
                        {fixed["double-submit"] && submitting ? "Processing..." : "Pay $49 (try double-click)"}
                      </button>
                    </div>
                  </div>
                  {viewport === "mobile" && !fixed.overflow && (
                    <p className="mvp-overflow-note mono">
                      Horizontal overflow detected: 520px bar exceeds 375px frame (scroll sideways).
                    </p>
                  )}

                  {chargeLog.length > 0 && (
                    <div className="mvp-log mono" aria-live="polite">
                      {chargeLog.map((line, i) => (
                        <div key={`${line}-${i}`} className={line.includes("duplicate risk") ? "is-bad" : "is-good"}>
                          {line}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="mvp-diff-head mono">
            <span>DIFF / {activeBug.category.toUpperCase()}</span>
            <span>{activeBug.title}</span>
          </div>
          <div className="lab-diff-grid is-tight">
            <pre className="lab-code">
              <code>{activeBug.beforeCode}</code>
            </pre>
            <pre className="lab-code is-after">
              <code>{activeBug.afterCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
