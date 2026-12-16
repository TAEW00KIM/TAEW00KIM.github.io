export interface LabFaqItem {
  question: string;
  answer: string;
}

export interface MvpBugSpec {
  id: "overflow" | "double-submit" | "hydration" | "auth-flash";
  title: string;
  category: string;
  symptom: string;
  fixSummary: string;
  beforeCode: string;
  afterCode: string;
}

export interface BenchRow {
  id: string;
  service: string;
  endpoint: string;
  status: "ok" | "degraded" | "error";
  latencyMs: number;
  region: string;
  owner: string;
  updatedAgo: string;
}

export const labMeta = {
  title: "Frontend Engineering Lab | Kim Taewoo",
  shortTitle: "Frontend Engineering Lab",
  description:
    "Interactive frontend engineering experiments by Kim Taewoo: a CLS and GraphQL batching simulator, an AI-generated MVP bug rescue inspector, and a 1,500-row virtualized workspace.",
  ogDescription:
    "Three live React and TypeScript labs modeled on production work: layout shift elimination, AI MVP rescue, and 1,500-row virtualization.",
  url: "https://kimtaewoo.dev/lab/",
  authorName: "Kim Taewoo",
  email: "twkk0819@gmail.com",
  github: "https://github.com/TAEW00KIM",
  portfolioEn: "/en/",
};

export const mvpBugs: MvpBugSpec[] = [
  {
    id: "overflow",
    title: "Mobile horizontal overflow",
    category: "Responsive CSS",
    symptom: "Fixed pixel width and unwrapped flex rows push the action button outside a 375px viewport.",
    fixSummary: "Switch to minmax(0, 1fr) grid tracks and wrap secondary metadata so every control stays inside the viewport.",
    beforeCode: `.checkout-bar {
  display: flex;
  width: 520px;
  white-space: nowrap;
}`,
    afterCode: `.checkout-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
}`,
  },
  {
    id: "double-submit",
    title: "Duplicate checkout submit",
    category: "State & Race",
    symptom: "Clicking the submit button twice before the response returns creates duplicate charge requests.",
    fixSummary: "Guard the handler with an in-flight ref lock, disable the button during pending state, and attach an idempotency key.",
    beforeCode: `async function handleCharge() {
  await post("/api/checkout", payload);
  setOrders((n) => n + 1);
}`,
    afterCode: `async function handleCharge() {
  if (inFlightRef.current) return;
  inFlightRef.current = true;
  try {
    await post("/api/checkout", { ...payload, idempotencyKey });
  } finally {
    inFlightRef.current = false;
  }
}`,
  },
  {
    id: "hydration",
    title: "SSR hydration mismatch",
    category: "Next.js / React",
    symptom: "Server renders UTC ISO dates while the browser formats local timezone strings, triggering a React hydration error.",
    fixSummary: "Pin both server and client formatting to an explicit locale and timeZone so initial HTML matches hydration byte-for-byte.",
    beforeCode: `const label = new Date(ts).toLocaleString();
// Server: "12/16/2026, 3:00 AM"
// Client: "2026. 12. 16. 오후 12:00"`,
    afterCode: `const fmt = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});
const label = fmt.format(new Date(ts)) + " UTC";`,
  },
  {
    id: "auth-flash",
    title: "Client-only auth guard flash",
    category: "Security & Routing",
    symptom: "Protected workspace revenue renders for one frame before useEffect redirects an unauthenticated visitor.",
    fixSummary: "Gate protected content before render (server middleware or blocking auth state) and render a neutral shell until verified.",
    beforeCode: `useEffect(() => {
  if (!session) router.replace("/login");
}, [session]);
return <BillingSecretPanel />; // flashes before redirect`,
    afterCode: `if (sessionStatus !== "authenticated") {
  return <AccessGateFallback />;
}
return <BillingSecretPanel />;`,
  },
];

export const labFaqs: LabFaqItem[] = [
  {
    question: "How do you eliminate Cumulative Layout Shift (CLS) on dynamic search grids?",
    answer:
      "Reserve fixed dimensions for media slots and key skeleton placeholders to stable grid slot indices instead of shifting array indices. On Vling's search screen (measured in a sandbox), changing skeleton keys to absolute grid slots reduced CLS from 0.246 to 0.003.",
  },
  {
    question: "How can a React frontend cut N+1 GraphQL requests without adding custom backend endpoints?",
    answer:
      "Combine per-card queries into standard GraphQL aliased batches so multiple cards resolve inside a single HTTP round trip. In Vling channel search, batching per-card video fetches with standard aliases reduced test-server traffic from 10 to 20 requests per scroll down to 2 requests per 10 cards and resolved WAF captcha triggers.",
  },
  {
    question: "What breaks most often in AI-generated MVPs from Lovable, Bolt, or Cursor?",
    answer:
      "Four recurring issues block production launch: mobile horizontal overflow from hardcoded widths, duplicate form submissions without in-flight locks, SSR hydration mismatches from locale-dependent formatting, and client-side auth redirects that flash protected data before navigation.",
  },
  {
    question: "Why build custom list virtualization instead of rendering every row in the DOM?",
    answer:
      "Rendering over a thousand rows at once inflates DOM node count, style recalculation, and filter commit time. Windowing renders only the visible viewport slice plus a small overscan buffer, keeping filter and scroll updates smooth even on dense data tables.",
  },
];

// Deterministic 1,500-row dataset so SSR output matches client hydration exactly.
const SERVICES = [
  "search-web",
  "channel-api",
  "graphql-edge",
  "auth-gate",
  "billing-hook",
  "cheer-stomp",
  "media-proxy",
  "mcp-index",
] as const;

const ENDPOINTS = [
  "POST /graphql?op=SearchBatch",
  "GET /api/channels/cards",
  "POST /api/checkout/confirm",
  "WS /stomp/match-console",
  "GET /api/mcp/hybrid-search",
  "PUT /api/manager/lineup",
  "GET /img/thumb/resize",
  "POST /api/auth/verify",
] as const;

const REGIONS = ["us-east-1", "ap-northeast-2", "eu-west-1", "sa-east-1"] as const;
const OWNERS = ["frontend", "platform", "search", "realtime", "payments"] as const;

export function createBenchRows(count = 1500): BenchRow[] {
  const rows: BenchRow[] = [];
  let seed = 42197;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed;
  };
  for (let i = 0; i < count; i++) {
    const r1 = next();
    const r2 = next();
    const r3 = next();
    const statusBucket = r1 % 20;
    const status: BenchRow["status"] =
      statusBucket === 0 ? "error" : statusBucket <= 3 ? "degraded" : "ok";
    const baseLatency = status === "error" ? 420 : status === "degraded" ? 210 : 18;
    const latencyMs = baseLatency + (r2 % (status === "ok" ? 125 : 460));
    const mins = 1 + (i % 180);
    rows.push({
      id: `EVT-${String(count - i).padStart(4, "0")}`,
      service: SERVICES[r1 % SERVICES.length],
      endpoint: ENDPOINTS[r2 % ENDPOINTS.length],
      status,
      latencyMs,
      region: REGIONS[r3 % REGIONS.length],
      owner: OWNERS[(r1 + r3) % OWNERS.length],
      updatedAgo: mins < 60 ? `${mins}m ago` : `${Math.floor(mins / 60)}h ${mins % 60}m ago`,
    });
  }
  return rows;
}
