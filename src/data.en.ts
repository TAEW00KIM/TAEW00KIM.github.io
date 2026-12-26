// English version of data.ts. Same exports and types; ids, paths, links, periods and numbers are identical.
import type { ExpTab, Highlight, Project, ProjectGroup } from "./data";

export const site = {
  nameEn: "Kim Taewoo",
  nameKo: "김태우",
  role: "Full-stack Engineer",
  school: "Hankuk University of Foreign Studies, Computer Engineering, graduating February 2027",
  github: "https://github.com/TAEW00KIM",
  githubLabel: "github.com/TAEW00KIM",
  email: "twkk0819@gmail.com",
  resumePdf: "/resume.pdf",
  footer: "Updated 2026.12",
};

export const hero = {
  tagline: [
    "I build and run services that real users rely on.",
    "I work on Vling's frontend and US B2B lead generation automation at Buzz & Beyond, and on the live cheering server and deployments for Hufscheer, a live cheering service for university sports.",
    "When I build AI features, I check the model's answers in code and compare before and after on the same questions.",
  ],
};

export const experience: { tabs: ExpTab[] } = {
  tabs: [
    {
      id: "work",
      label: "Experience",
      items: [
        {
          title: "Frontend Engineer Intern",
          org: "Buzz & Beyond / Vling",
          period: "2026.07 ~ 2026.12",
          bullets: [
            "Worked on the frontend of Vling, a SaaS for YouTube channel and video data, and shipped the video search and channel search redesigns with teammates.",
            ["Owned the list query split, channel cards, and URL search error handling and loading; teammates built the curation sections and the favorites folder feature."],
            "Batched per-card video fetches in channel search with standard GraphQL aliases to cut requests to **2 per 10 cards** on the test server, and reduced search screen CLS **from 0.246 to 0.003**.",
            "Consolidated filter popover and modal components in the design system.",
          ],
          tags: ["TypeScript", "React", "Next.js", "GraphQL (Apollo Client)"],
          related: ["vling-search", "vling-perf"],
        },
        {
          title: "US B2B Lead Generation Automation",
          org: "Buzz & Beyond / Vling",
          period: "2026.09 ~ 2026.12",
          bullets: [
            "Built and ran a cold email pipeline for US B2B prospects from scratch, covering Python lead sourcing and segmentation, a sending status dashboard, unsubscribe management, and sending domain setup.",
            "Audited a sample of the lead list by hand, found that department-only filtering returned few actual marketers, and added job title filters.",
            "When rising bounces triggered an automatic pause, traced the root cause to policy-blocked recipients and a blacklisted sending domain, removed both, and resumed sending.",
          ],
          tags: ["Python", "Instantly", "Claude Code"],
        },
      ],
    },
    {
      id: "edu",
      label: "Education & Languages",
      items: [
        {
          title: "B.S. in Computer Engineering (Global Campus)",
          org: "Hankuk University of Foreign Studies (HUFS)",
          period: "2021.03 ~ 2027.02 (expected)",
          bullets: [],
        },
        {
          title: "English, Portuguese",
          org: "Languages",
          period: "2026.05",
          bullets: [
            "English: TOEIC **890** (2026.05), OPIc **IH** (2026.05)",
            "Portuguese: 6 years at a local school in Brazil (2013.07 ~ 2019.08)",
          ],
        },
      ],
    },
    {
      id: "cert",
      label: "Certifications",
      items: [
        {
          title: "Engineer Information Processing (정보처리기사)",
          org: "HRDK (Human Resources Development Service of Korea)",
          period: "2026.12",
          bullets: [],
        },
      ],
    },
    {
      id: "activity",
      label: "Activities",
      items: [
        {
          title: "9th cohort President, 10th cohort Vice President and Node.js Part Lead",
          org: "UMC HUFS",
          period: "2025.08 ~ 2026.08",
          bullets: [
            "As president of the 9th cohort, I ran the developer community and designed the Spring Boot study curriculum.",
            "In the 10th cohort, I served as vice president and Node.js part lead.",
          ],
        },
        {
          title: "Undergraduate Teaching Assistant, Deep Learning Basics (딥러닝기초)",
          org: "Hankuk University of Foreign Studies (HUFS)",
          period: "2025.09 ~ 2025.12",
          bullets: ["I supported labs and assignments for the Deep Learning Basics course and built a system that grades assignments automatically (Spring, React, FastAPI)."],
          tags: ["Spring", "React", "FastAPI"],
        },
        {
          title: "VitaCheck Booth Operation",
          org: "2025 Seoul Job Fair (Seoul Metropolitan Government and Industrial Bank of Korea)",
          period: "2025.11",
          bullets: [
            "At the fair's UMC project demo zone, we showcased our team project VitaCheck, a supplement recommendation service, and gave live demos to visitors to collect feedback.",
            "On the 5-person team I handled the backend: QueryDSL pagination for ingredient searches by purpose, a duplicate ingredient check for Gemini recommendations, and Google login.",
          ],
          tags: ["Java", "Spring Boot", "QueryDSL"],
        },
        {
          title: "Senior KATUSA, 1st Platoon",
          org: "KATUSA, 557th MP Company",
          period: "2023.04 ~ 2024.10",
          bullets: [
            "I led **about 20 KATUSA soldiers** in the platoon, reporting directly to the ROK Army support NCO and the US platoon leader (SSG).",
            "I coordinated work and schedules between the US side and the ROK Army support NCO, and interpreted.",
          ],
        },
      ],
    },
    {
      id: "award",
      label: "Awards",
      items: [
        {
          title: "13th Bring Your Own Ideas Excellence Award (President's Award)",
          org: "Hankuk University of Foreign Studies (HUFS)",
          period: "2026.07",
          bullets: [],
        },
        {
          title: "H-UP Top Excellence Award (최우수상)",
          org: "HUFS career exploration credit program",
          period: "2022.06",
          bullets: ["Received for PhonDle, an educational iOS app that uses games to teach basic smartphone operations to people who struggle with smartphones."],
        },
      ],
    },
  ],
};

const hufscheerRepo = { label: "GitHub", href: "https://github.com/hufscheer/spectator-server" };
const hufscheerWebRepo = { label: "GitHub (web)", href: "https://github.com/hufscheer/web" };

const hufscheerOverview = [
  "Hufscheer is a university sports service that shows scores, timelines and lineups for on-campus soccer and basketball tournaments in real time and lets spectators cheer together in a cheer chat. The team is one PM, one designer, two frontend developers and two backend developers. It had been running since 2023 when I joined as a backend developer in February 2026. I work on the live cheering server, deployments, and the desktop manager web for tournament organizers.",
  "From January to November 9, 2026 (GA), it had **about 7,600 active users** and **about 210,000 views**, with up to **672 active users a day** during tournaments.",
];

const aiOverview = [
  "I integrate AI models and agents into products and engineering workflows while keeping quality bounded by output validation, quantitative benchmarks, and separate build and QA roles.",
  "I design and run a hybrid MCP search server that finds evidence in conversations and commits, and a Mac app that handles approvals and reviews for coding agents.",
];

export const projects: Project[] = [
  {
    id: "cheer-spam",
    lead: { service: "Hufscheer, backend", title: "7,617 identical cheer messages in under two hours" },
    images: [
      { src: "/hufscheer-cheer.png", width: 416, height: 900, alt: "Hufscheer match cheering screen", caption: "Cheering screen. Captured locally with mock data. This is not the live service screen." },
      { src: "/hufscheer-timeline.png", width: 416, height: 900, alt: "Hufscheer match timeline screen", caption: "Timeline screen. Captured locally with mock data." },
    ],
    title: "Cheer Chat Spam Defense",
    org: "Hufscheer, backend", period: "2026.02 ~ present",
    summary:
      "Floods of identical cheer chat messages could distort the team rankings, which are based on cheer counts. I layered several limits so students on a shared school network are not blocked together.",
    stat: { value: "Up to 626 / min", label: "Problem scale: peak rate of identical cheer messages on a match not yet started" },
    key: "Spam blocked, award rule rethought",
    problem: "I saw the cheer count jump from the 1,000s to the 8,000s and checked the database. At 2 a.m., identical messages were arriving at **up to 626 per minute** on a match that had not started, and **7,617** piled up in under two hours. This could distort the team rankings, which are based on cheer counts.",
    solution: "I limited each visitor cookie to 120 messages per 60 seconds and blocked the 4th identical message within 3 seconds. The PM set the thresholds. I left the IP limit high enough that it only stops floods.",
    reason: "I first blocked by IP, but a teammate pointed out that students on the school network would be blocked together, so I switched to per-visitor limits. Production runs on one server, so I kept the records in an in-server cache (Caffeine) instead of adding Redis.",
    result: "I split the limits so that people on the same school network are not blocked together. I also found that **97%** of cheer messages from the launch of preset buttons, which send a fixed phrase, to mid-May came from the three presets, mostly in that one flooded match, and proposed that the team revisit the award criteria.",
    bullets: [
      "Block at 120 requests per 60 seconds per visitor (cookie), and from the 4th identical message within 3 seconds (Caffeine)",
      "Abnormal requests that tried to inflate the cheer count (57 per minute) were all rejected by input range validation",
      "Found that **97%** of cheer messages from the preset launch to mid-May were one of the three presets, and asked the team about the award criteria",
    ],
    tags: ["Java", "Spring Boot", "Caffeine", "MySQL", "STOMP", "sliding window"],
    links: [hufscheerRepo],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "To tell individuals apart in a service without login, I discussed it with the team and we decided to issue a visitor cookie.",
          "I raised the nginx IP limit to 6,000 per minute so it only stops floods.",
          "A fixed window lets through up to twice the limit if requests are sent right before and right after the boundary, so I implemented a sliding window that keeps request timestamps.",
          "The cache can be swapped for a Redis implementation if the service moves to multiple servers.",
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "On May 6, requests came in trying to raise the cheer count to 1101, 57 times per minute, and all were rejected with 400.",
          "But when I traced which stage blocked them, it was the value range validation, not the rate limit. A request with an in-range value would have passed.",
          "Since then I check which stage blocked a request, not just its response code.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "Block counts after the change have not been measured yet.",
          "A client that does not store cookies is counted as a new visitor on every request and can avoid this limit.",
        ],
      },
    ],
  },
  {
    id: "ws-heartbeat",
    lead: { service: "Hufscheer, backend", title: "Live connections that dropped every two minutes in quiet matches" },
    title: "WebSocket Disconnects Fixed",
    org: "Hufscheer, backend", period: "2026.10",
    summary: "In quiet matches, spectators' live connections (WebSocket) dropped every 2 minutes. The server's STOMP heartbeat was turned off, so I turned it on at 10 seconds.",
    stat: { value: "126s → 260s+", label: "How long a connection through Cloudflare stayed open (the value after the fix was measured on the dev server)" },
    facts: {
      kicker: "How long a connection stayed open with no events",
      rows: [
        ["Before the fix, through Cloudflare", "dropped at 126s"],
        ["Before the fix, direct inside the server", "over 240s"],
        ["After the fix, through Cloudflare (dev server)", "over 260s"],
      ],
    },
    key: "Connection held 126s → 260s+",
    problem: "When a match was quiet, spectators' live connections (WebSocket) dropped every 2 minutes. They could miss cheers and scores that arrived in the 5 seconds before reconnecting.",
    solution: "Direct connections to the server stayed open past **240 seconds**, but connections through Cloudflare dropped after **126 seconds**. Cloudflare closes connections that carry no data, and the signal that prevents this (STOMP heartbeat) was disabled on the server. I enabled it at a 10-second interval and added a test that fails on the code before the fix ([PR #753](https://github.com/hufscheer/spectator-server/pull/753)).",
    reason: "The frontend was already requesting a signal every 10 seconds and only the server had it disabled, so I left the frontend alone and fixed the server setting.",
    result: "On the dev server, a connection through Cloudflare stayed open past **260 seconds**.",
    bullets: [],
    tags: ["Spring Boot", "WebSocket (STOMP)", "Cloudflare"],
    links: [hufscheerRepo],
    sections: [],
  },
  {
    id: "school-auth",
    title: "Per-School Manager Permissions",
    org: "Hufscheer, backend", period: "2026.04 ~ 2026.05",
    summary: "Teams and players were not tied to a school, so a manager from any school could edit them. I added the school and put a permission check on 7 update and delete APIs.",
    key: "Permission checks on 7 update and delete APIs",
    problem: "Several schools began sharing one service, but teams and players were not tied to a school, so a manager from any school could edit them.",
    solution: "I first added a nullable school foreign key to teams and players so existing data was unaffected (Flyway), then added the permission check ([PR #527](https://github.com/hufscheer/spectator-server/pull/527), [#543](https://github.com/hufscheer/spectator-server/pull/543)). A new player gets the manager's school automatically; a team's school was later set through its college unit ([PR #666](https://github.com/hufscheer/spectator-server/pull/666)).",
    result: "Only managers of the same school can use the **7** update and delete APIs for teams and players.",
    bullets: [],
    tags: ["Spring Boot", "JPA", "MySQL", "Flyway"],
    links: [hufscheerRepo],
    sections: [],
  },
  {
    id: "llm-masking",
    title: "LLM Profanity Masking Improvements",
    org: "Hufscheer, backend", period: "2026.02 ~ present",
    summary:
      "The LLM that masks profanity sometimes returned an explanation instead of the masked sentence, and that explanation appeared on screen. I blocked this with an output check in code, and added steps that reduce LLM calls.",
    stat: { value: "0.5s / $0.18", label: "Median latency and cost per 1K requests for gemma-4-31b selected from 9 candidates" },
    key: "Output checks block leaked explanations",
    problem: "The LLM that masks profanity returned an explanation instead of the masked sentence, and the explanation went straight to the screen.",
    solution: "I added an output check in code to a teammate's LLM masking feature so abnormal responses fall back to the original text, and put a static filter and a 5-minute cache in front of the LLM.",
    result: "Responses that contain an explanation are blocked at the output check. I compared 9 candidate models on 22 test sentences (2 runs each) and switched to gemma-4-31b (88.6% → 100% on those sentences, **0.5s** median latency, **$0.18** per 1K requests).",
    bullets: [
      "Put a static filter and a result cache in front of the LLM to cut calls",
      "Split the provider behind an interface, so Gemini and OpenRouter can be switched by configuration alone",
      "Block leaked explanations in two stages: output validation and the prompt",
    ],
    tags: ["Spring Boot", "Gemini", "OpenRouter", "Caffeine"],
    links: [hufscheerRepo],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "A regex profanity dictionary is fast and cheap but often masks normal sentences. So I left the judgment to the LLM and set the principle to not mask when in doubt.",
          "I enforced this principle in code at the output stage: when a check fails, the original text is used as is.",
          ["Responses are rejected if they grew abnormally long, include the model's explanation, change the sentence without a mask marker, or drop the consonant-only cheers of the original."],
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "Some models had high pass rates but produced broken output, so I read the outputs directly before choosing.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "The 88.6% → 100% score was measured on the same 22 sentences used for model selection, so it is not treated as production accuracy.",
          "Call reduction from the static filter and cache and live calls to the new model in production have not been measured yet.",
        ],
      },
    ],
  },
  {
    id: "ci-deploy",
    metric: "Production deploy 510s → 132s",
    title: "CI Speedup and Blue/Green Deployment",
    org: "Hufscheer, backend", period: "2026.02 ~ present",
    summary:
      "The CI build stage took anywhere from 8 to 17 minutes, and every deployment interrupted the service while the container was recreated. I found the causes, reduced CI time, and switched deployment to Blue/Green.",
    stat: { value: "510s → 132s", label: "time for one production deploy, mostly from dropping a second full test run in the deploy job" },
    key: "Production deploy 510s → 132s (duplicate tests removed)",
    problem: "The CI build stage swung between 8 and 17 minutes, and every deploy took the service down while the container was recreated.",
    solution: "Put the test DB on tmpfs and removed duplicate tests from the deploy job. Switched deploys to Blue/Green.",
    result: "nginx now switches to the new container only after it passes its health check. Real-time connections (WebSocket) drop at the switch and reconnect 5 seconds later. The deploy job went **from 510s to 132s**.",
    bullets: [
      "Put MySQL on tmpfs, which cut test DB time **from between 101 and 632 seconds to 54 seconds**",
      "Kept only the documentation tests in the deploy job instead of a duplicate full test run, **510s → 132s**",
      "Blue/Green deployment that swaps the nginx upstream after a health check (WebSocket reconnects after 5 seconds)",
    ],
    tags: ["GitHub Actions", "AWS", "Docker", "nginx", "MySQL", "Prometheus"],
    links: [hufscheerRepo],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "CI times varied because TRUNCATE ran for every test and because of the runner disk. The deploy job had been running the full test suite a second time, so I kept only the documentation tests there.",
          "Before a day when 2 tournaments overlapped, I considered whether to run a load test. Looking at 14 days of Prometheus data, **CPU peaked at 32% and heap at 44%**.",
          "Even on May 6, when abnormal requests flooded in, CPU stayed in **single digits** (3.4% and 7.6% in two records). I decided not to do a load test, which I estimated would take 5 to 10 days.",
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "Test DB time dropped **from a range of 101 to 632 seconds to 54 seconds** (2 runs per setup in CI).",
        ],
      },
    ],
  },
  {
    id: "manager-desktop",
    title: "Desktop Manager Web for Tournament Organizers",
    org: "Hufscheer, frontend", period: "2026.08 ~ 2026.11",
    summary: "The manager screens were available only on mobile, so tournament organizers had no desktop interface. I built 19 desktop manager screens and shipped them to production; in production logs from 11/02 to 11/26, 97.3% of match records came from these screens.",
    stat: { value: "97.3% of match records", label: "share of the 2,149 match records in production logs (11/02 ~ 11/26) sent from the desktop screens" },
    key: "97.3% of production match records from desktop",
    problem: "The manager screens were mobile only, so organizers had no PC screen for registering tournaments and matches or entering records.",
    solution: "I built it with Next.js, sharing the mobile manager's TanStack Query hooks and adding the query and mutation hooks the desktop needed. After team review, I merged it into the mobile manager app as a separate route instead of a separate app.",
    result: "I shipped **19 screens** to production; in production logs from 11/02 to 11/26, **95.7%** of manager write requests and **97.3%** of in-match records came from these screens.",
    bullets: [
      "Built the PC manager on the same server and TanStack Query hooks as the mobile manager",
      "97.3% of match records in production logs from 11/02 to 11/26 came from the desktop screens",
      "Fixed devices recording the same match not seeing each other's records by subscribing to server STOMP notifications",
    ],
    tags: ["Next.js", "React", "TypeScript", "TanStack Query", "STOMP"],
    links: [hufscheerWebRepo],
    sections: [
      {
        heading: "Production use",
        paras: [
          "I counted every nginx log line on the production API server from November 2 to 26, split by Referer path (/desktop).",
          [
            "Of 2,900 manager write requests, **2,775 (95.7%)** came from the desktop screens, as did **2,092 (97.3%)** of 2,149 in-match records.",
            "Records came in for **40 matches** across 3 tournaments. The desktop share of match records was **100%** for the 14 Gohwang Games basketball matches, **96.9%** for its 19 soccer matches, and 66.1% for the 7 Samgeonmul soccer matches.",
          ],
        ],
      },
      {
        heading: "Decisions and reasoning",
        paras: [
          "I started with a separate app, but a review pointed out that this hurt maintainability and cohesion, so I merged it into the /desktop route of the mobile manager app ([PR #612](https://github.com/hufscheer/web/pull/612)). After the merge I compared **26 mobile screens** with the previous version and found no changes.",
          "On 11/23 two devices recorded two basketball matches at the same time, but the match console fetched server data only on entry, so neither saw the other's records. In the production logs, one device in each match had reloaded that screen 51 and 43 times.",
          [
            "I first fixed it with 5-second polling, then switched to subscribing to server STOMP notifications because polling sent too many requests. In local measurements against polling, another device's record appeared in **0.9 s** instead of 3.9 ~ 4.8 s, and the viewing console's requests per 60 s fell from 72 to **18** ([PR #648](https://github.com/hufscheer/web/pull/648)).",
            "Once another device's substitution arrived, the selected player could change and a score could be credited to the wrong player; I reproduced this locally and blocked the save before release ([PR #645](https://github.com/hufscheer/web/pull/645), [#646](https://github.com/hufscheer/web/pull/646)).",
          ],
        ],
      },
      {
        heading: "Limits",
        paras: [
          "Usage shares cover only 11/02 onward, where logs remain. Match records from Mac Safari (about 19%) may have come from iPads, and logs before 11/16 lack real IPs, so I could not count users.",
          "Record latency was measured locally; in production I confirmed only that one connection I opened stays open and reconnects. A teammate opened the first PR that brought it into the production branch.",
        ],
      },
    ],
  },
  {
    id: "loci",
    title: "Lo.ci Location-Based SNS",
    org: "Solo backend", period: "2025.11 ~ 2026.02",
    summary:
      "Every map move re-aggregated all posts. I aggregated in advance when a post is written, and made the map read only the aggregate table.",
    stat: { value: "Aggregate on write", label: "Per-H3-cell pre-aggregation table with automatic fallback on failure" },
    key: "Aggregate on write, not read",
    problem: "Every map move re-aggregated all posts.",
    solution: "Posts are pre-aggregated per H3 cell when written, and the map reads only the aggregate rows.",
    result: "Switched map lookups to per-H3-cell aggregate rows with a config flag fallback to the legacy query and locking for concurrent updates.",
    bullets: [
      "Replaced the full post aggregation with a lookup on a per-H3-cell statistics table, with fallback to the old query on failure",
      "Prevented duplicates from concurrent updates to the same cell with a unique constraint, a pessimistic lock, and retries",
      "Split notifications into async events after commit, and fixed N+1 with @BatchSize and JOIN FETCH",
    ],
    tags: ["Java", "Spring Boot", "JPA", "MySQL", "Redis", "Uber H3"],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "The map does not need individual posts. It needs the number of friends' posts in a cell and the latest thumbnail.",
          "In case the new query was wrong, it falls back to the old query on an exception, and a configuration flag can switch it too.",
          "If the same user posted to the same cell almost at the same time, two aggregate rows could be created or a count could be lost.",
          ["I added a unique constraint and took a pessimistic row lock for updates. If concurrent attempts to create the first row hit the constraint, the operation retries."],
          "I fixed N+1 queries with JPA's @BatchSize and JOIN FETCH.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "Latency before and after the schema change was not measured, so no speedup number is claimed.",
          "The only test was context loading, and I could not verify the concurrent update handling with a load test.",
          "Because the aggregate update is async, the aggregate can drift if even the retry fails.",
          "The IN list also grows as the number of friends grows.",
        ],
      },
    ],
  },
  {
    id: "pinta",
    title: "Pinta (Lo.ci Redesign)",
    org: "App team, solo backend", period: "2026.02 ~ 2026.04",
    summary: "Every request re-read the account status from the DB, and profile statistics were split across 3 queries. I reduced them with a 30-second cache and 1 aggregate query.",
    stat: { value: "3 → 1", label: "profile statistics queries" },
    key: "Stats queries 3 → 1",
    problem: "Every request re-read the account status from the DB, and profile statistics were split across 3 queries.",
    solution: "Account status moved to a 30-second cache, and profile statistics to 1 aggregate query.",
    result: "Replaced per-request account DB lookups with a 30-second Caffeine cache and merged profile statistics queries **from 3 into 1**.",
    bullets: [
      "Replaced the per-request account status DB lookup with a Caffeine cache (30 seconds)",
      "Merged **3 profile statistics queries into 1**, and changed the N+1 in the feed image list to a batch lookup",
      "Moved on-demand image resizing behind CloudFront from Lambda@Edge to imgproxy on EC2",
    ],
    tags: ["Java", "Spring Boot", "MySQL", "Caffeine", "CloudFront", "Lambda@Edge", "imgproxy", "Flyway"],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "For images, I moved on-demand resizing behind CloudFront from Lambda@Edge to imgproxy on EC2.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "Response latency before and after the change was not measured.",
          "Because of the cache, an account can still pass the check for up to 30 seconds after its user leaves the service or the account is deleted. I did not build invalidation logic to prevent this.",
        ],
      },
    ],
  },
  {
    id: "vling-search",
    images: [
      { src: "/vling-video-search.webp", src2x: "/vling-video-search@2x.webp", width: 1440, height: 747, live: "https://vling.net/algorithm-score?na=KR", alt: "Vling video search screen", caption: "Video search. I built the results grid with teammates (teammates built the curation sections). Channel names are masked by the service; thumbnails and profile photos are blurred." },
      { src: "/vling-channel-search.webp", src2x: "/vling-channel-search@2x.webp", width: 1440, height: 934, live: "https://vling.net/search?na=KR&sort=trendsScorePercentile", alt: "Vling channel search screen", caption: "Channel search. I built the channel cards and part of the channel attribute filters. Channel names are masked by the service; thumbnails and profile photos are blurred." },
    ],
    title: "Vling Video Search and Channel Search Redesign",
    org: "Buzz & Beyond internship", period: "2026.07 ~ 2026.09",
    summary: "During the channel search redesign, I found that the list query included a field used only after a channel is unlocked, so depending on the plan, searches returned nothing or deducted views incorrectly. I moved that field to a per-channel query and shipped the video search and channel search redesigns with teammates.",
    visual: true,
    key: "2 search screens shipped",
    problem: "During the channel search redesign, I found that a field used only after unlocking was in the list query, so depending on the plan, searches returned nothing or deducted views incorrectly.",
    solution: "The value is not displayed while locked, so I removed it from the list query and now fetch it one channel at a time when the lock is lifted.",
    result: "Shipped the video search (**Sep 8**) and channel search (**Sep 9**) redesigns to production. I did the list query split, channel cards, URL search error messages and loading, and moving favorites between folders; teammates did the curation sections and the folder feature; we built the video results grid and the channel attribute filters together.",
    bullets: [
      "Fixed autocomplete Enter running a channel jump and a search together",
      "Restored search usage tracking that a refactor broke during the redesign",
      "Handled shared URLs that failed on re-entry (unknown category, 115-character URL)",
    ],
    tags: ["TypeScript", "React", "Next.js", "GraphQL (Apollo Client)", "Zustand"],
    links: [
      { label: "Video search", href: "https://vling.net/algorithm-score" },
      { label: "Channel search", href: "https://vling.net/search" },
    ],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "Selecting a channel in autocomplete with the arrow keys and pressing Enter opened the channel **and also ran a search**, deducting a search the user never saw. Two key handlers on the same input ran in sequence, so the second now ignores Enter when the first has already handled it.",
          "During the redesign, a refactor renamed the search GraphQL operation, so the usage rules no longer matched it. It threw no error, so nothing showed on screen; I traced the mismatch and fixed the name.",
          "On re-entry from a shared URL, an unknown category value made the query fail, and a **115-character** playlist URL was cut off by the **100-character** input limit. Category values are now validated and unknown ones ignored, and the length limit is checked on submit rather than while typing.",
        ],
      },
      {
        heading: "Role",
        paras: [
          "As a frontend intern, I split the channel search (started July 20) and video search (started August 20) redesigns with teammates.",
        ],
      },
    ],
  },
  {
    id: "vling-perf",
    lead: { service: "Buzz & Beyond (Vling), frontend internship", title: "A search page that jumped around while loading" },
    metric: "CLS 0.246 → 0.003",
    title: "Vling Search Page Performance Measurement and Improvement",
    org: "Buzz & Beyond internship", period: "2026.08 ~ 2026.09",
    summary: "The search page was slow, and the layout shifted while loading. A measurement script showed that only the search page shifted, a local reproduction traced it to the skeleton keys, and I fixed it by keying them to grid slot numbers. All numbers were measured in a sandbox environment.",
    bars: [
      { label: "Search screen CLS", before: 0.246, after: 0.003, unit: "" },
      { label: "Skeleton shown after a sort change", before: 2194, after: 40, unit: "ms" },
      { label: "Thumbnail TTFB", before: 928, after: 154, unit: "ms" },
      { label: "'Vlog' search time", before: 8.6, after: 2.4, unit: "s" },
      { label: "Candidates for one two-word query", before: 1330, after: 22, unit: "K" },
    ],
    key: "CLS 0.246 → 0.003, 2 requests per 10 cards via GraphQL aliases (sandbox)",
    problem: "Vling is a search service for YouTube channel and video data. Measuring page by page, I found that only the search page shifted heavily while loading (CLS 0.246, against 0.002 on the home page), and changing the sort left old results on screen for over 2 seconds. Channel search also sent 10 to 20 requests per scroll, which looked automated and triggered captchas.",
    solution: "I keyed the loading slots to their grid position so they are not displaced as cards load, and removed an unnecessary server round trip on every sort change. Video lookups that went out once per card are now grouped into one request with GraphQL aliases, and searches default to the last 6 months.",
    reason: "I built a dedicated batch API first, but it relied on fields that exist only in the proxy, so I reverted it and chose a standard GraphQL feature.",
    result: "CLS **0.246 → 0.003**, skeleton after sort **2,194ms → 40ms**, channel search requests **2 per 10 cards**, and 'vlog' search **8.6s → 2.4s**, all measured in a sandbox.",
    bullets: [
      "Search page CLS **0.246 → 0.003** (changed the skeleton key to the grid slot number)",
      "Batched per-card video requests with standard GraphQL aliases to **2 per 10 cards** (resolved WAF captcha)",
      "Skeleton shown after a sort change **2,194ms → 40ms** (shallow routing)",
    ],
    tags: ["Next.js", "React", "GraphQL (Apollo Client)", "Web Vitals", "Playwright"],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "Channel search video requests are grouped with standard GraphQL aliases, with the proxy adjusted to match, cutting them to **2 per 10 cards** on the test server (18/18 videos compared, no filter lost).",
          "The page shifted because the skeleton key was the array index.",
          [
            "Each time a card finished loading, the remaining skeletons shifted to later slots.",
            "When several cards finished at once, the skeletons moved together, so a single shift exceeded 0.1.",
            "I changed the key to the absolute slot number in the grid.",
          ],
          "Every time sort or filter changed, the router re-ran the server data function and transferred about 115KB.",
          [
            "The response content for a sort change was the same even when the query changed, so a server round trip was not needed.",
            "So I changed **21** routing calls on the search page to shallow routing.",
          ],
          "With optimization, thumbnails download about 32KB less each (54.4KB → 22.7KB).",
          ["Still, I accepted the extra 32KB rather than delay each grid card by 800ms, so only thumbnails skip optimization."],
          "A condition split two-word keywords and admitted a candidate if any one word matched, so one two-word Korean query ('편의점 신상') grew to 1,330K candidates.",
          ["Removing that condition cut it to **22K**."],
          "Separately, with no period condition the search scanned everything, so a search for 'vlog' took 8.6 seconds.",
          ["Setting the default period to the last 6 months brought it to **2.4s** (candidates 1.2M to 130K). The two other keywords measured with it went from 4.5s to 1.7s ('mukbang') and from 2.8s to 1.7s ('travel')."],
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "With a one-line fix, CLS went from 0.161 → 0.001 in the local reproduction and **0.246 → 0.003** in the sandbox.",
          "Loading time and search time stayed the same; what changed is that the screen no longer shifts.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "All numbers were measured in a sandbox or locally; production was not measured because of access rules.",
          "The sample size was 1 to 5 runs, and the same measurement log shows a ±30% cold and warm variation, so the ratios are approximate.",
        ],
      },
    ],
  },
  {
    id: "history-mcp",
    lead: { service: "History, personal project", title: "Decisions that could not be found again after 30 days" },
    metric: "Answer in top 10: 25 → 29 of 35 questions",
    title: "History: Personal Work Record Pipeline",
    org: "Personal", period: "2026.10 ~ present",
    summary:
      "By default, Claude Code deletes conversations older than 30 days, so I could not find past decisions and their reasons. I built a pipeline that indexes conversations, commits and documents automatically at every work session and extracts each day's decisions and their reasons.",
    stat: { value: "25 → 29", label: "of 35 questions with the answer in the top 10" },
    featured: true,
    key: "Answer in top 10: 25 → 29 of 35",
    problem: "By default, Claude Code deletes conversations after 30 days, so past decisions and their reasons could not be found again.",
    solution: "Conversations, commits and documents are collected automatically and indexed for full-text search, with embeddings for part of them so they can also be found by meaning. Each day's decisions and reasons are extracted with their source records and served through a search server (MCP). On reworded questions, documents were buried under tens of thousands of conversation messages, so I added a step that searches documents separately and merges them in.",
    reason: "I also tried a larger embedding model. It answered more document questions correctly, but queries were about 4 times slower and the model was much larger, so I left it out.",
    result: "Questions with the answer in the top 10 went **from 25 to 29 of 35**, and from 6 to 9 of 20 new questions written after this step was designed. An agent wrote the questions, so this is not a fully independent evaluation.",
    bullets: [
      "Indexes conversations, commits and documents automatically at every work session (as of November 17, 2026, **about 540,000** in full-text search, about 90,000 of them embedded) and extracts each day's decisions and reasons",
      "Serves **about 1,400 decision records** (as of November 11) through an MCP search server",
      "Found that documents lost out to conversation messages on reworded questions and pulled document candidates separately: questions with the answer in the top 10 went **from 25 to 29 of 35**, and from 6 to 9 of 20 written after the design",
    ],
    tags: ["Python", "TypeScript", "Node.js", "SQLite FTS5", "MCP", "ONNX"],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "I also tried weight tuning and excluding short chunks, which had no effect.",
          "I saved the rate at which the answer is in the top 10 as a baseline, and run the same benchmark every time I change search.",
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "I measured on 35 questions written separately in November and on 20 reworded questions written after the document channel was designed.",
          [
            "On the same day and database, questions with the answer in the top 10 went **from 25 to 29 of 35** and MRR from 0.677 to 0.709 (same values in 2 runs).",
            "Among 30 reworded questions (10 of the 35 plus the 20 new ones), found answers went **from 8 to 13**.",
            "The starting 25 already includes the 2-character index and semantic search, and response time stayed close to the baseline.",
          ],
          "As of November 17, 2026 the index held about 540,000 records, about 90,000 of them embedded. There were about 1,400 decision records as of November 11.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "The evaluation questions were written by an agent. I looked at the rankings of the 10 reworded questions among the 35 while designing the channel, and the 20 new ones were written by an agent that had read the design document, so none of them are fully independent of the design.",
          "On reworded questions the results fell 1 to 3 short of the targets set in advance (9 against a target of 10 on the 20 new questions).",
          "I run the benchmark by hand when I change search. It is not wired into CI or deploy.",
        ],
      },
    ],
  },
  {
    id: "bridge",
    lead: { service: "Bridge, personal project", title: "Agents that could press Allow on the user's behalf" },
    images: [
      { src: "/bridge-desktop.webp", width: 1440, height: 900, frame: "Bridge", alt: "Bridge Mac app conversation screen", caption: "One session hands work to two others and gets their reports. Taken with sample data." },
    ],
    title: "Bridge: One Mac App for Coding Agents",
    org: "Personal, Mac app and server", period: "2026.12 ~ present",
    summary:
      "A Mac app for using Claude Code, Codex and Antigravity in one window. So that an agent cannot press Allow for the user, it tells whether a request came from the user's window or from a program an agent started.",
    visual: true,
    key: "Source and notarized Mac app released",
    problem: "Coding agents ask the user before running a command that needs permission. When three agents (Claude Code, Codex and Antigravity) share one local server, programs those agents run can reach the server too, so an agent misled by instructions hidden in a web page could **approve commands on the user's behalf**.",
    solution: "Bridge asks macOS which program is connecting and what started it, and tells the user's window apart from a program an agent started. In the Mac app, only the Bridge window and devices the user registered can allow commands or change settings.",
    reason: "Bridge first judged by process name, but a program can change its own name, so I switched to the actual executable path reported by the operating system.",
    result: "In a security check before release, I found and closed a bypass where a program posing as the installed app by process name was accepted as the user. The source (MIT) and a Mac app notarized by Apple are public on GitHub.",
    bullets: [],
    tags: ["TypeScript", "React", "Node.js", "Electron", "SQLite", "MCP", "Swift", "SwiftUI"],
    links: [
      { label: "GitHub", href: "https://github.com/TAEW00KIM/bridge" },
      { label: "Download for Mac", href: "https://github.com/TAEW00KIM/bridge/releases/latest" },
    ],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "If the executable path cannot be read, the program is not treated as the installed app.",
          [
            "If the app quits and only the server remains, another program can later receive the process ID the app had used. The check used to compare only that ID; it now also confirms that the process is still the parent that started the server.",
            "A test that reproduces this situation fails on the code before the fix.",
          ],
          "Resuming work that stopped because of an app restart or a lost connection can run the same command twice. Bridge records when each tool starts and ends, and if the work was cut off during a command that may have changed something, it asks the user instead of resuming on its own.",
          "So that the agent that wrote the code does not approve its own result, there is a mode where a separate agent reads the changes and decides whether they pass or need fixes.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "I am the only confirmed user.",
          "It cannot stop an agent that has been allowed every command from editing Bridge's files on disk or from opening and controlling another installed app.",
        ],
      },
    ],
  },
  // hanpan and agent-env are left out of projectGroups below; add their ids there to show them again.
  {
    id: "hanpan",
    title: "Hanpan: Game Alert iOS App",
    org: "Personal, server and iOS app", period: "2026.11 ~ present",
    summary:
      "An app that tells someone close to you when your League of Legends game starts and ends. Before 1.0, a separate security review found a way to hijack another person's account verification; I closed it, and 1.0 passed App Store review on November 25.",
    stat: { value: "13 → 0", label: "successful hijacks in 20 runs of the reproduced attack (before the fix → after)" },
    key: "1.0 passed App Store review",
    problem: "An app that announces game starts becomes a stalking tool if you can register someone else's account. So alerts go only to accounts whose owner verified them, but the security review found that someone who pre-registered another person's Riot ID could take over that account the moment the real owner verified it.",
    solution: "I changed the server so only the latest registrant of an account can attempt verification, and only a challenge issued after the owner's verification can change the owner. The 10 new tests fail on the code before the fix.",
    result: "In 20 runs of the same attack script, successful hijacks went **from 13 to 0**. 1.0 passed App Store review on November 25; it is set to manual release, so I publish it myself.",
    bullets: [
      "Found and closed an account verification hijack in a security review (13 of 20 reproduced attacks succeeded before, 0 after)",
      "Designed separate build and independent QA agent gates that blocked 2 release defects before rerunning 212 server tests and 126 app tests",
      "Passed App Store review on November 25, manual release",
    ],
    tags: ["Swift", "SwiftUI", "Node.js", "SQLite", "APNs", "Riot API"],
    links: [{ label: "About and privacy policy (Korean)", href: "/hanpan/" }],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "PUBG and Overwatch have no way to verify account ownership, so 1.0 keeps them for preview users only. Otherwise anyone who knows a nickname could get someone else's game start alerts.",
          "TestFlight and the App Store get the same binary, so which games are public is set per user on the server, not by a build flag.",
          "To keep solo production releases disciplined, I designed an AI agent workflow that separates implementation from an independent QA verification gate.",
          ["In round 1, the QA gate blocked release over 2 defects: a multi-game picker shown when only one game was enabled, and an app version still at 0.8.0. After fixing both, all **212 server tests** and **126 app tests** were rerun and passed before deploy."],
          "After deployment, I cross-checked remote commits and live server responses directly, and logged TestFlight processing as a manual verification item since it cannot be polled automatically.",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "Two people use it now.",
          "A rate limit problem from the review (one user could use up the Riot API limit and stop game detection for everyone) was fixed and deployed on December 25: sign-up and verification requests now use at most 60% of the limit.",
        ],
      },
    ],
  },
  {
    id: "agent-env",
    title: "Bento: Personal AI Assistant App",
    org: "Personal, iOS and Mac app, server", period: "2026.06 ~ present",
    summary:
      "The assistant bots took several seconds to say anything, so a fast model in front now sends the first sentence. A step where that model shortened long answers was dropped after QA found that it lost content.",
    stat: { value: "5.7s → 1.9s", label: "First-response latency on test knowledge queries via fast front-model routing" },
    key: "First sentence first, long answers verbatim",
    problem: "Even for questions that needed no tools, Fetch, the research assistant bot, took a median 5.7 seconds before the first content appeared.",
    solution: "Sonnet answers first with one sentence, and questions that need research or tools go to the original bot. The original bot's answer is not rewritten; it is split into paragraphs and sent.",
    result: "In a test setup, the first sentence of a knowledge question appeared in **about 1.9 seconds**. Since November 23, all 4 assistant bots have used this front model with code-level output validation.",
    bullets: [
      "A front model sends the first sentence and hands research questions to the original bot (first sentence in about 1.9 seconds in a test setup)",
      "Dropped the step that rewrote long answers after all 3 rewritten answers out of 10 long ones lost content in QA",
      "Code checks the first sentence and holds it back if it has numbers not in the source or claims a task is done",
    ],
    tags: ["Swift", "SwiftUI", "Node.js", "Python", "LLM API"],
    sections: [
      {
        heading: "Decisions and reasoning",
        paras: [
          "At first the front model shortened long answers before sending them. Independent QA over 10 long answers showed that all 3 rewritten responses lost information (shortening dropped items, and restoring them duplicated items). So rewriting was disabled and the original text is sent verbatim in paragraphs.",
          "A code guardrail checks the one sentence the front model sends first. If it contains numbers or words not in the source, or claims a task is complete, it is held back until the full reply arrives.",
          "I compared Haiku and Sonnet on the same questions for the front model and chose Sonnet. Haiku mixed its routing reason into the answer in 10 of 14 knowledge questions.",
        ],
      },
      {
        heading: "Measurements",
        paras: [
          "On 6 knowledge questions without tools, the original bot's first content took 3.2 to 11.7 seconds (median 5.7), and Sonnet's first sentence **about 1.9 seconds** (test setup).",
        ],
      },
      {
        heading: "Limits",
        paras: [
          "First-sentence latency was measured on 6 knowledge questions in a test setup.",
          "Blocking deploys before QA sign-off is currently enforced by written workflow rules rather than a hard CI or deploy-script gate.",
        ],
      },
    ],
  },
];

export const resume = {
  title: "Skills",
  pdfLabel: "Resume (PDF, Korean)",
  skills: [
    { group: "Server", items: ["Java", "Spring Boot", "JPA", "QueryDSL", "WebSocket (STOMP)", "Node.js", "Python"] },
    { group: "Data", items: ["MySQL", "Flyway", "SQLite"] },
    {
      group: "Infrastructure",
      items: ["AWS", "Docker", "nginx", "GitHub Actions", "Prometheus"],
    },
    { group: "Web", items: ["TypeScript", "React", "Next.js", "GraphQL (Apollo Client)", "TanStack Query"] },
    { group: "Apps", items: ["Swift", "SwiftUI"] },
    { group: "AI", items: ["LLM APIs (Gemini, OpenRouter)", "LLM output validation", "MCP", "Embedding search", "Claude Code"] },
  ],
};

export const highlights: Highlight[] = [
  { value: "~210K views", label: "Hufscheer page views, 2026.01 to 11.09, with about 7,600 active users (GA)", href: "#g-hufscheer", linkText: "Hufscheer, live cheering for university sports" },
  { value: "CLS 0.246 → 0.003", label: "Fixed search layout shift and cut sort skeleton delay from 2,194ms to 40ms (sandbox)", href: "#p-vling-perf", linkText: "A search page that jumped around while loading" },
  { value: "~540K records", label: "Personal work-record MCP hybrid search index; top-10 answer hits 25 → 29 of 35", href: "#p-history-mcp", linkText: "Decisions that could not be found again" },
];

export const projectGroups: ProjectGroup[] = [
  { id: "hufscheer", name: "Hufscheer", note: "live cheering service for university sports, backend and manager web", about: hufscheerOverview, links: [{ label: "Server on GitHub", href: "https://github.com/hufscheer/spectator-server" }, { label: "Web on GitHub", href: "https://github.com/hufscheer/web" }], ids: ["ws-heartbeat", "cheer-spam", "ci-deploy", "manager-desktop", "llm-masking", "school-auth"] },
  { name: "Vling", note: "Buzz & Beyond internship, frontend", ids: ["vling-search", "vling-perf"] },
  { id: "ai-personal", name: "AI Systems & Personal Projects", note: "work-record search server and a Mac app for coding agents", about: aiOverview, ids: ["history-mcp", "bridge"] },
  // pinta is left out of the screen; add its id to show it again.
  { name: "Backend Side Projects", ids: ["loci"], showOrg: true },
];

export const ui = {
  lang: "en",
  navEdu: "Education",
  openImage: "open full size in new tab",
  glanceTitle: "At a glance",
  labelProblem: "Problem",
  labelSolution: "Solution",
  labelReason: "Why",
  labelResult: "Result",
  liveLink: "See the live page",
  more: "Read more",
  less: "Close",
  relatedProjects: "Related projects",
  projectsTitle: "Projects",
  themeToLight: "Light mode",
  themeToDark: "Dark mode",
  langLinkLabel: "한국어",
  langLinkHref: "/",
  resumeFilename: "Kim_Taewoo_Resume_ko.pdf",
  docTitle: "Kim Taewoo | Full-stack Engineer",
  description: "Portfolio of Kim Taewoo, a full-stack engineer. I build and run services that real users rely on.",
};
