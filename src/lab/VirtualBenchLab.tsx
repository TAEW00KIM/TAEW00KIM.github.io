import { useEffect, useMemo, useRef, useState } from "react";
import { createBenchRows, type BenchRow } from "./labData";

const ALL_ROWS = createBenchRows(1500);
const VIEWPORT_HEIGHT = 416;
const OVERSCAN = 4;

type StatusFilter = "all" | "ok" | "degraded" | "error";

interface PaletteCommand {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export default function VirtualBenchLab() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [highLatencyOnly, setHighLatencyOnly] = useState(false);
  const [virtualized, setVirtualized] = useState(true);
  const [density, setDensity] = useState<"compact" | "comfortable">("compact");
  const [scrollTop, setScrollTop] = useState(0);
  const [selectedRowId, setSelectedRowId] = useState<string>(ALL_ROWS[0].id);
  const [lastCommitMs, setLastCommitMs] = useState<number | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIdx, setPaletteIdx] = useState(0);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const paletteInputRef = useRef<HTMLInputElement | null>(null);

  const rowHeight = density === "compact" ? 36 : 48;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ROWS.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (highLatencyOnly && row.latencyMs < 200) return false;
      if (!q) return true;
      return (
        row.id.toLowerCase().includes(q) ||
        row.service.toLowerCase().includes(q) ||
        row.endpoint.toLowerCase().includes(q) ||
        row.region.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, highLatencyOnly]);

  // Measure actual browser paint commit duration on filter or virtualization changes.
  useEffect(() => {
    if (typeof performance === "undefined") return;
    const t0 = performance.now();
    const raf = requestAnimationFrame(() => {
      setLastCommitMs(Math.max(0.1, Number((performance.now() - t0).toFixed(1))));
    });
    return () => cancelAnimationFrame(raf);
  }, [filtered, virtualized, density]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
        setPaletteQuery("");
        setPaletteIdx(0);
      } else if (e.key === "Escape" && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  useEffect(() => {
    if (paletteOpen) paletteInputRef.current?.focus();
  }, [paletteOpen]);

  const resetScroll = () => {
    setScrollTop(0);
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
  };

  const commands: PaletteCommand[] = [
    {
      id: "filter-errors",
      label: "Filter: Errors only",
      hint: "status:error",
      run: () => {
        setStatusFilter("error");
        setHighLatencyOnly(false);
        resetScroll();
      },
    },
    {
      id: "filter-slow",
      label: "Filter: Latency over 200ms",
      hint: "latency >= 200ms",
      run: () => {
        setStatusFilter("all");
        setHighLatencyOnly(true);
        resetScroll();
      },
    },
    {
      id: "filter-reset",
      label: "Reset all table filters",
      hint: "1,500 rows",
      run: () => {
        setQuery("");
        setStatusFilter("all");
        setHighLatencyOnly(false);
        resetScroll();
      },
    },
    {
      id: "toggle-virt",
      label: virtualized ? "Switch to naive DOM (render all rows)" : "Switch to virtualized window",
      hint: virtualized ? "comparison" : "fast",
      run: () => {
        setVirtualized((v) => !v);
        resetScroll();
      },
    },
    {
      id: "toggle-density",
      label: density === "compact" ? "Row density: Comfortable (48px)" : "Row density: Compact (36px)",
      hint: "layout",
      run: () => setDensity((d) => (d === "compact" ? "comfortable" : "compact")),
    },
    {
      id: "jump-cls",
      label: "Jump to Experiment 01: CLS & GraphQL Lab",
      hint: "#cls-lab",
      run: () => document.getElementById("cls-lab")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      id: "jump-mvp",
      label: "Jump to Experiment 02: MVP Rescue Inspector",
      hint: "#mvp-rescue",
      run: () => document.getElementById("mvp-rescue")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];

  const matchingCommands = commands.filter((c) => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return true;
    return c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q);
  });

  const totalHeight = filtered.length * rowHeight;
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / rowHeight);
  const startIndex = virtualized ? Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN) : 0;
  const endIndex = virtualized
    ? Math.min(filtered.length, startIndex + visibleCount + OVERSCAN * 2)
    : filtered.length;
  const visibleRows: BenchRow[] = filtered.slice(startIndex, endIndex);
  const topPad = virtualized ? startIndex * rowHeight : 0;
  const bottomPad = virtualized ? Math.max(0, (filtered.length - endIndex) * rowHeight) : 0;
  const selectedRow = filtered.find((r) => r.id === selectedRowId) ?? visibleRows[0] ?? null;

  return (
    <section id="virtual-bench" className="lab-section" aria-labelledby="virtual-bench-heading">
      <div className="lab-sec-head">
        <div>
          <p className="lab-kicker mono">EXPERIMENT 03 / HIGH-DENSITY WORKSPACE</p>
          <h2 id="virtual-bench-heading">1,500-Row Virtualized Table &amp; Command Palette</h2>
        </div>
        <p className="lab-sec-note">
          Built with zero third-party table dependencies. Toggle between custom window virtualization and naive full-DOM
          rendering to inspect live mounted node counts and real frame commit times in your browser.
        </p>
      </div>

      <div className="lab-toolbar" role="toolbar" aria-label="Workspace table controls">
        <div className="lab-seg" role="group" aria-label="Rendering mode">
          <button
            type="button"
            className={virtualized ? "is-active is-good" : undefined}
            aria-pressed={virtualized}
            onClick={() => {
              setVirtualized(true);
              resetScroll();
            }}
          >
            Virtualized window
          </button>
          <button
            type="button"
            className={!virtualized ? "is-active is-bad" : undefined}
            aria-pressed={!virtualized}
            onClick={() => {
              setVirtualized(false);
              resetScroll();
            }}
          >
            Naive (all DOM rows)
          </button>
        </div>

        <div className="lab-actions">
          <input
            type="search"
            className="bench-search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetScroll();
            }}
            placeholder="Filter service, endpoint, region..."
            aria-label="Filter telemetry rows"
          />
          <select
            className="bench-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as StatusFilter);
              resetScroll();
            }}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            <option value="ok">OK only</option>
            <option value="degraded">Degraded</option>
            <option value="error">Error</option>
          </select>
          <button
            type="button"
            className="lab-btn"
            aria-pressed={density === "compact"}
            onClick={() => setDensity((d) => (d === "compact" ? "comfortable" : "compact"))}
          >
            {density === "compact" ? "Compact" : "Comfortable"}
          </button>
          <button
            type="button"
            className="lab-btn lab-btn-kbd"
            onClick={() => {
              setPaletteOpen(true);
              setPaletteQuery("");
              setPaletteIdx(0);
            }}
          >
            <span>Commands</span>
            <kbd className="mono">⌘K</kbd>
          </button>
        </div>
      </div>

      <dl className="lab-metrics" aria-live="polite">
        <div>
          <dt>Mounted DOM Rows</dt>
          <dd className={`mono ${visibleRows.length > 60 ? "is-bad" : "is-good"}`}>
            {visibleRows.length.toLocaleString()} / {filtered.length.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt>Measured Frame Commit</dt>
          <dd className="mono">{lastCommitMs !== null ? `${lastCommitMs}ms` : "ready"}</dd>
        </div>
        <div>
          <dt>Active Filter Scope</dt>
          <dd className="mono">
            {statusFilter}
            {highLatencyOnly ? ", >=200ms" : ""}
          </dd>
        </div>
        <div>
          <dt>Row Height / Overscan</dt>
          <dd className="mono">
            {rowHeight}px / {virtualized ? `${OVERSCAN} rows` : "disabled"}
          </dd>
        </div>
      </dl>

      <div className="lab-panel">
        <div className="bench-head mono" role="row">
          <span>ID</span>
          <span>SERVICE</span>
          <span>ENDPOINT</span>
          <span>STATUS</span>
          <span className="is-num">LATENCY</span>
          <span>REGION</span>
        </div>
        <div
          ref={scrollerRef}
          className="bench-scroll"
          style={{ height: `${VIEWPORT_HEIGHT}px` }}
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          tabIndex={0}
          aria-label="Virtualized telemetry log table"
        >
          {filtered.length === 0 ? (
            <p className="lab-empty mono">No matching rows. Press Cmd+K to reset filters.</p>
          ) : (
            <div style={{ height: virtualized ? `${totalHeight}px` : "auto", position: "relative" }}>
              {topPad > 0 && <div style={{ height: `${topPad}px` }} aria-hidden="true" />}
              {visibleRows.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  className={`bench-row ${selectedRow?.id === row.id ? "is-selected" : ""}`}
                  style={{ height: `${rowHeight}px` }}
                  onClick={() => setSelectedRowId(row.id)}
                >
                  <span className="mono lab-dim">{row.id}</span>
                  <span className="bench-svc">{row.service}</span>
                  <span className="mono bench-ep">{row.endpoint}</span>
                  <span className={`bench-st mono is-${row.status}`}>{row.status}</span>
                  <span className="mono is-num">{row.latencyMs}ms</span>
                  <span className="mono lab-dim">{row.region}</span>
                </button>
              ))}
              {bottomPad > 0 && <div style={{ height: `${bottomPad}px` }} aria-hidden="true" />}
            </div>
          )}
        </div>
        {selectedRow && (
          <div className="bench-detail mono">
            <span>SELECTED {selectedRow.id}</span>
            <span>owner: {selectedRow.owner}</span>
            <span>endpoint: {selectedRow.endpoint}</span>
            <span>updated: {selectedRow.updatedAgo}</span>
          </div>
        )}
      </div>

      {paletteOpen && (
        <div
          className="cmd-backdrop"
          role="presentation"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={paletteInputRef}
              type="text"
              className="cmd-input"
              value={paletteQuery}
              placeholder="Type a command or filter..."
              onChange={(e) => {
                setPaletteQuery(e.target.value);
                setPaletteIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setPaletteIdx((i) => Math.min(matchingCommands.length - 1, i + 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setPaletteIdx((i) => Math.max(0, i - 1));
                } else if (e.key === "Enter" && matchingCommands[paletteIdx]) {
                  e.preventDefault();
                  matchingCommands[paletteIdx].run();
                  setPaletteOpen(false);
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  setPaletteOpen(false);
                }
              }}
            />
            <ul className="cmd-list" role="listbox">
              {matchingCommands.map((cmd, idx) => (
                <li key={cmd.id}>
                  <button
                    type="button"
                    className={idx === paletteIdx ? "is-active" : undefined}
                    onMouseEnter={() => setPaletteIdx(idx)}
                    onClick={() => {
                      cmd.run();
                      setPaletteOpen(false);
                    }}
                  >
                    <span>{cmd.label}</span>
                    <span className="mono lab-dim">{cmd.hint}</span>
                  </button>
                </li>
              ))}
              {matchingCommands.length === 0 && (
                <li className="cmd-empty mono">No matching commands.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
