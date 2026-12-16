import { useEffect, useRef, useState } from "react";

type Mode = "unoptimized" | "optimized";

interface SlotItem {
  slot: number;
  title: string;
  metric: string;
  videos: number;
}

interface NetworkCall {
  id: string;
  label: string;
  startMs: number;
  durationMs: number;
  status: "200" | "429";
}

const SLOTS: SlotItem[] = [
  { slot: 0, title: "Channel 01 / Tech Breakdown", metric: "148K subs", videos: 12 },
  { slot: 1, title: "Channel 02 / Product Teardowns", metric: "92K subs", videos: 9 },
  { slot: 2, title: "Channel 03 / Design Systems", metric: "215K subs", videos: 15 },
  { slot: 3, title: "Channel 04 / TypeScript Deep", metric: "64K subs", videos: 8 },
  { slot: 4, title: "Channel 05 / Indie SaaS Ops", metric: "118K subs", videos: 11 },
  { slot: 5, title: "Channel 06 / Web Performance", metric: "83K subs", videos: 10 },
];

export default function ClsBatchLab() {
  const [mode, setMode] = useState<Mode>("optimized");
  const [sortBy, setSortBy] = useState<"relevance" | "views">("relevance");
  const [loadedSlots, setLoadedSlots] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  const [running, setRunning] = useState(false);
  const [clsScore, setClsScore] = useState(0.003);
  const [sortDelayMs, setSortDelayMs] = useState(40);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [calls, setCalls] = useState<NetworkCall[]>([
    { id: "b1", label: "POST /graphql (aliases c0..c2)", startMs: 0, durationMs: 118, status: "200" },
    { id: "b2", label: "POST /graphql (aliases c3..c5)", startMs: 18, durationMs: 132, status: "200" },
  ]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runSimulation = (nextMode: Mode, nextSort: "relevance" | "views" = sortBy) => {
    clearTimers();
    setMode(nextMode);
    setSortBy(nextSort);
    setRunning(true);
    setLoadedSlots([]);
    setBannerOpen(false);
    setCalls([]);

    if (nextMode === "unoptimized") {
      setClsScore(0);
      setSortDelayMs(2194);
      // Unoptimized path: late-injected notice + out-of-order array-keyed cards + per-card fetches
      const arrivalOrder = [2, 0, 4, 1, 5, 3];
      const clsSteps = [0.064, 0.118, 0.162, 0.204, 0.231, 0.246];
      const nextCalls: NetworkCall[] = [];

      timersRef.current.push(
        window.setTimeout(() => {
          setBannerOpen(true);
          setClsScore(0.042);
        }, 140),
      );

      arrivalOrder.forEach((slotIdx, step) => {
        const delay = 220 + step * 170;
        timersRef.current.push(
          window.setTimeout(() => {
            setLoadedSlots((prev) => [...prev, slotIdx]);
            setClsScore(clsSteps[step]);
            const callA: NetworkCall = {
              id: `u-${slotIdx}-a`,
              label: `POST /graphql?op=ChannelCard#${slotIdx + 1}`,
              startMs: step * 75,
              durationMs: 140 + (slotIdx % 3) * 45,
              status: step >= 4 ? "429" : "200",
            };
            const callB: NetworkCall = {
              id: `u-${slotIdx}-b`,
              label: `POST /graphql?op=RecentVideos#${slotIdx + 1}`,
              startMs: step * 75 + 24,
              durationMs: 165 + (slotIdx % 2) * 50,
              status: step >= 4 ? "429" : "200",
            };
            nextCalls.push(callA, callB);
            setCalls([...nextCalls]);
            if (step === arrivalOrder.length - 1) setRunning(false);
          }, delay),
        );
      });
    } else {
      setClsScore(0.003);
      setSortDelayMs(40);
      timersRef.current.push(
        window.setTimeout(() => {
          setCalls([
            { id: "o-1", label: "POST /graphql (aliases c0..c2)", startMs: 0, durationMs: 118, status: "200" },
          ]);
          setLoadedSlots([0, 1, 2]);
        }, 120),
      );
      timersRef.current.push(
        window.setTimeout(() => {
          setCalls([
            { id: "o-1", label: "POST /graphql (aliases c0..c2)", startMs: 0, durationMs: 118, status: "200" },
            { id: "o-2", label: "POST /graphql (aliases c3..c5)", startMs: 18, durationMs: 132, status: "200" },
          ]);
          setLoadedSlots([0, 1, 2, 3, 4, 5]);
          setRunning(false);
        }, 260),
      );
    }
  };

  const orderedSlots = sortBy === "relevance" ? SLOTS : [...SLOTS].reverse();
  const isBroken = mode === "unoptimized";
  const throttledCount = calls.filter((c) => c.status === "429").length;

  return (
    <section id="cls-lab" className="lab-section" aria-labelledby="cls-lab-heading">
      <div className="lab-sec-head">
        <div>
          <p className="lab-kicker mono">EXPERIMENT 01 / PERFORMANCE &amp; NETWORK</p>
          <h2 id="cls-lab-heading">Layout Shift &amp; GraphQL Alias Batching Lab</h2>
        </div>
        <p className="lab-sec-note">
          Interactive reproduction modeled on Vling search optimization (sandbox measurements: CLS 0.246 to 0.003,
          10 to 20 per-scroll requests cut to 2 batched calls per 10 cards, sort skeleton delay 2,194ms to 40ms).
        </p>
      </div>

      <div className="lab-toolbar" role="toolbar" aria-label="Simulation controls">
        <div className="lab-seg" role="group" aria-label="Architecture mode">
          <button
            type="button"
            className={mode === "unoptimized" ? "is-active is-bad" : undefined}
            aria-pressed={mode === "unoptimized"}
            onClick={() => runSimulation("unoptimized")}
          >
            Before: Array keys + N+1
          </button>
          <button
            type="button"
            className={mode === "optimized" ? "is-active is-good" : undefined}
            aria-pressed={mode === "optimized"}
            onClick={() => runSimulation("optimized")}
          >
            After: Slot keys + Aliased batch
          </button>
        </div>
        <div className="lab-actions">
          <button type="button" className="lab-btn" onClick={() => runSimulation(mode)}>
            {running ? "Running..." : "Replay load"}
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => runSimulation(mode, sortBy === "relevance" ? "views" : "relevance")}
          >
            Sort: {sortBy === "relevance" ? "Relevance" : "Views"}
          </button>
          <button
            type="button"
            className="lab-btn lab-btn-ghost"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? "Hide fix diff" : "Inspect fix diff"}
          </button>
        </div>
      </div>

      <dl className="lab-metrics" aria-live="polite">
        <div>
          <dt>Simulated CLS</dt>
          <dd className={`mono ${clsScore > 0.1 ? "is-bad" : "is-good"}`}>{clsScore.toFixed(3)}</dd>
        </div>
        <div>
          <dt>GraphQL Requests</dt>
          <dd className={`mono ${calls.length > 4 ? "is-bad" : "is-good"}`}>
            {calls.length} {calls.length === 1 ? "call" : "calls"}
          </dd>
        </div>
        <div>
          <dt>Sort Skeleton Delay</dt>
          <dd className={`mono ${sortDelayMs > 500 ? "is-bad" : "is-good"}`}>{sortDelayMs}ms</dd>
        </div>
        <div>
          <dt>WAF Rate-Limit Status</dt>
          <dd className={`mono ${throttledCount > 0 ? "is-bad" : "is-good"}`}>
            {throttledCount > 0 ? `${throttledCount} blocked (429)` : "0 blocked (200 OK)"}
          </dd>
        </div>
      </dl>

      <div className="lab-split">
        <div className="lab-panel">
          <div className="lab-panel-bar">
            <span className="mono">VIEWPORT PREVIEW</span>
            <span className="mono lab-dim">
              {isBroken ? "Unstable height, array-index skeletons" : "Reserved slot geometry, stable keys"}
            </span>
          </div>
          <div className={`cls-stage ${isBroken ? "is-broken" : "is-fixed"}`}>
            {isBroken && bannerOpen && (
              <div className="cls-late-banner" role="status">
                Late-mounted filter notice pushed the grid down by 44px after first paint.
              </div>
            )}
            <div className="cls-grid">
              {orderedSlots.map((item, idx) => {
                const isLoaded = loadedSlots.includes(item.slot);
                const key = isBroken ? `idx-${idx}-${isLoaded ? "on" : "off"}` : `slot-${item.slot}`;
                return (
                  <article
                    key={key}
                    className={`cls-card ${isLoaded ? "is-loaded" : "is-skeleton"} ${
                      isBroken && isLoaded ? "is-expanded" : ""
                    }`}
                  >
                    {isLoaded ? (
                      <>
                        <div className="cls-thumb">
                          <span className="mono">SLOT #{item.slot + 1}</span>
                        </div>
                        <h3 className="cls-title">{item.title}</h3>
                        <p className="cls-meta mono">
                          {item.metric} / {item.videos} videos
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="cls-skel-box" />
                        <div className="cls-skel-line" />
                        <div className="cls-skel-line is-short" />
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lab-panel">
          <div className="lab-panel-bar">
            <span className="mono">NETWORK WATERFALL</span>
            <span className="mono lab-dim">{isBroken ? "Per-card queries" : "Standard GraphQL aliases"}</span>
          </div>
          <div className="wf-list">
            {calls.length === 0 ? (
              <p className="lab-empty mono">Dispatching queries...</p>
            ) : (
              calls.map((c) => {
                const leftPct = Math.min(72, Math.round((c.startMs / 560) * 100));
                const widthPct = Math.max(12, Math.min(100 - leftPct, Math.round((c.durationMs / 560) * 100)));
                return (
                  <div key={c.id} className="wf-row">
                    <span className="wf-label mono">{c.label}</span>
                    <div className="wf-track">
                      <span
                        className={`wf-bar ${c.status === "429" ? "is-bad" : "is-good"}`}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      />
                    </div>
                    <span className={`wf-code mono ${c.status === "429" ? "is-bad" : ""}`}>
                      {c.status} {c.durationMs}ms
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {showCode && (
        <div className="lab-diff-grid">
          <pre className="lab-code">
            <code>{`// Before: array index shifts skeletons as items resolve
{items.map((item, index) => (
  <ChannelCard key={index} item={item} />
))}
// Each card triggers its own GraphQL video query -> 12 calls`}</code>
          </pre>
          <pre className="lab-code is-after">
            <code>{`// After: pin each slot to its absolute grid index
{slots.map((slot) => (
  <ChannelCard key={slot.index} slot={slot} />
))}
// Standard GraphQL aliases batch 5 cards per query -> 2 calls`}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
