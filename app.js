/* ============================================================
   SLO Definition Workspace — prototype
   Single-doc prototype. Vanilla JS, no framework.
   ============================================================ */

/* ---------- Icons ---------- */
const ICON = {
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="8" cy="8" r="1.3"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 11v2M10 11v2"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 6-10 6L2 8l10-6Z"/><path d="m2 16 10 6 10-6"/><path d="m2 12 10 6 10-6"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/></svg>',
  comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6.2A8 8 0 1 1 21 12Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6"/></svg>',
  warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h0"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h0"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>',
  bold: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h7a4 4 0 0 1 0 8H6zM6 12h8a4 4 0 0 1 0 8H6z"/></svg>',
  italic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 4h-9M14 20H5M15 4 9 20"/></svg>',
  at: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
  paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10 12.5 18.5a5 5 0 1 1-7-7L14 3a3.5 3.5 0 1 1 5 5L10 17a2 2 0 1 1-3-3l8-8"/></svg>',
};

/* ---------- Data ---------- */
const STATUS_LABEL = {
  draft: "Draft",
  in_review: "In review",
  approved: "Approved",
  needs_update: "Needs update",
  empty: "Not started",
};

const state = {
  view: "overview",
  currentSectionId: null,
  sideTab: "comments",
  historyTab: "changelog",
  doc: {
    sloName: "Checkout API Availability",
    subtitle:
      "Request-based availability target for the synchronous checkout endpoint, with a 99.9% commitment measured over a rolling 28-day window. This page is the living definition of that SLO.",
    service: "checkout-api",
    team: "Checkout Platform",
    tier: "Tier 1 · customer-facing revenue path",
    owners: [
      { initials: "KK", color: "#6366f1", name: "Krzysztof K." },
      { initials: "MA", color: "#10b981", name: "Maya A." },
    ],
    collaborators: [
      { initials: "JS", color: "#f59e0b", name: "Jordan S." },
      { initials: "RP", color: "#ec4899", name: "Rina P." },
      { initials: "TN", color: "#0ea5e9", name: "Theo N." },
    ],
    nextReview: "May 3, 2026",
    cadence: "Monthly",
    version: "v0.4",
    created: "Jan 14, 2026",
    target: "99.9%",
    window: "28-day rolling",
  },
  sections: [
    {
      id: "metadata",
      title: "Metadata",
      icon: "tag",
      description: "Basic identity of this SLO document — service, owners, version, and tier.",
      status: "approved",
      owner: { initials: "KK", color: "#6366f1", name: "Krzysztof K." },
      updated: "2 days ago",
      comments: 0,
      fields: [
        { label: "Document title", key: "title", value: "Checkout API Availability SLO" },
        { label: "Service", key: "service", value: "checkout-api" },
        { label: "Team", key: "team", value: "Checkout Platform" },
        { label: "Service tier", key: "tier", value: "Tier 1 — customer-facing revenue path" },
        { label: "Document owner", key: "doc_owner", value: "Krzysztof K." },
        { label: "Version", key: "version", value: "v0.4 (draft)" },
      ],
      rowLayout: [2, 2, 2],
    },
    {
      id: "context",
      title: "Service and User Context",
      icon: "users",
      description: "Who uses this service, what journey it supports, and why reliability matters here.",
      status: "approved",
      owner: { initials: "MA", color: "#10b981", name: "Maya A." },
      updated: "5 days ago",
      comments: 2,
      fields: [
        {
          label: "What does this service do?",
          key: "what",
          type: "textarea",
          value:
            "checkout-api is the synchronous API serving the last step of the purchase flow. It accepts a cart and payment intent, calls the payments provider, and returns an order confirmation. It is on the critical path for every order placed in our web and mobile apps.",
        },
        {
          label: "Primary users and journey",
          key: "journey",
          type: "textarea",
          value:
            "End customers completing checkout in the web storefront and iOS/Android apps. Journey: cart → address → payment → confirmation. This SLO covers the payment → confirmation step, which is the part customers experience as 'did my order go through'.",
        },
        {
          label: "Why reliability matters",
          key: "why",
          type: "textarea",
          value:
            "Every failed request at this step is a lost order. Revenue impact is approximately $42k per hour of unavailability during peak. Additionally, retried requests increase duplicate-charge risk, which is the top category of support tickets for Billing.",
        },
      ],
    },
    {
      id: "slo",
      title: "SLO Definition",
      icon: "target",
      description: "The SLI, measurement, and target. The core numeric commitment.",
      status: "in_review",
      owner: { initials: "KK", color: "#6366f1", name: "Krzysztof K." },
      updated: "6 hours ago",
      comments: 4,
      prompt: { type: "info", text: "Metric is defined, but rationale for the 99.9% target is missing. @Maya asked a question." },
      fields: [
        { label: "SLI type", key: "sli_type", value: "Request-based availability" },
        { label: "Measurement window", key: "window", value: "Rolling 28 days" },
        {
          label: "Good events",
          key: "good",
          type: "textarea",
          value:
            "HTTP responses from /v1/checkout with status < 500, excluding 4xx user-error codes (400, 402, 409, 422).",
        },
        {
          label: "Valid events",
          key: "valid",
          type: "textarea",
          value:
            "All HTTP responses from /v1/checkout except those returned while the user is in a documented maintenance window.",
        },
        { label: "Target", key: "target", value: "99.9% (error budget: 0.1% = ~43 minutes / 28 days)" },
        { label: "Data source", key: "source", value: "Prometheus → checkout_api_request_total (dashboard linked)" },
        {
          label: "Rationale for target",
          key: "rationale",
          type: "placeholder",
          placeholder: "Explain why 99.9% is the right target for this service. What did you look at?",
        },
      ],
      rowLayout: [2, 1, 1, 2, 1],
    },
    {
      id: "review",
      title: "Working Agreement and Review Requirements",
      icon: "calendar",
      description: "Cadence, triggers, and expectations for how this SLO gets re-evaluated over time.",
      status: "needs_update",
      owner: { initials: "MA", color: "#10b981", name: "Maya A." },
      updated: "2 weeks ago",
      comments: 1,
      fields: [
        { label: "Review cadence", key: "cadence", value: "Monthly, first Tuesday" },
        { label: "Next review", key: "next_review", value: "May 3, 2026" },
        {
          label: "Review triggers",
          key: "triggers",
          type: "textarea",
          value:
            "Also review out-of-cadence when: a Sev1/Sev2 incident hits checkout, the upstream payment provider is replaced, the target or window is challenged, or error budget is exhausted twice in a quarter.",
        },
        {
          label: "Reviewers",
          key: "reviewers",
          type: "textarea",
          value: "Checkout Platform lead (Krzysztof), SRE partner (Maya), Product (Jordan).",
        },
        {
          label: "Working agreement",
          key: "agreement",
          type: "placeholder",
          placeholder: "What does the team commit to when error budget is burning? Who calls it?",
        },
      ],
      rowLayout: [2, 1, 1, 1],
    },
    {
      id: "budget",
      title: "Error Budget Policy",
      icon: "battery",
      description: "What the team does when the budget is at risk or spent.",
      status: "draft",
      owner: { initials: "JS", color: "#f59e0b", name: "Jordan S." },
      updated: "12 days ago",
      comments: 3,
      prompt: { type: "info", text: "Draft from workshop on Apr 2. Policy not yet accepted by Engineering leadership." },
      fields: [
        {
          label: "Burn-rate alerts",
          key: "burn",
          type: "textarea",
          value:
            "Fast burn: 2% of 28-day budget in 1 hour → page on-call. Slow burn: 10% of budget in 6 hours → ticket + channel ping.",
        },
        {
          label: "Policy when budget is 50% spent",
          key: "half",
          type: "textarea",
          value:
            "Reliability work takes priority over new feature work for the affected component until trend stabilises. Tech-lead informs PM.",
        },
        {
          label: "Policy when budget is exhausted",
          key: "exhausted",
          type: "placeholder",
          placeholder: "Freeze? Who can lift the freeze? Escalation path?",
        },
        {
          label: "Escalation path",
          key: "escalation",
          type: "placeholder",
          placeholder: "Who owns the decision to keep shipping despite a spent budget?",
        },
      ],
    },
    {
      id: "deps",
      title: "Dependencies and Exclusions",
      icon: "layers",
      description: "Upstream services this SLO depends on, and traffic or windows excluded from measurement.",
      absent: true,
      absentHint: "Document which services are in the critical path and what traffic is excluded from measurement.",
    },
    {
      id: "artifacts",
      title: "Related Artifacts",
      icon: "link",
      description: "Dashboards, tickets, PRDs, runbooks, diagrams, and incidents connected to this document.",
      status: "in_review",
      owner: { initials: "RP", color: "#ec4899", name: "Rina P." },
      updated: "4 days ago",
      comments: 0,
      isArtifacts: true,
    },
    {
      id: "history",
      title: "Change History / Decision Log",
      icon: "history",
      description: "Timeline of meaningful edits and decisions, with the 'why' behind each change.",
      status: "approved",
      owner: { initials: "KK", color: "#6366f1", name: "Krzysztof K." },
      updated: "6 hours ago",
      comments: 0,
      isHistory: true,
    },
  ],
  artifacts: [
    { type: "jira", key: "CHK-2148", title: "Define SLO for checkout-api", color: "#2563eb" },
    { type: "jira", key: "CHK-2205", title: "Burn-rate alerting rollout", color: "#2563eb" },
    { type: "dash", key: "GRAF", title: "checkout-api latency & availability", color: "#ea580c" },
    { type: "inc", key: "INC-412", title: "Payment gateway timeout outage", color: "#dc2626" },
    { type: "run", key: "RUN", title: "On-call runbook — checkout 5xx spike", color: "#059669" },
    { type: "prd", key: "PRD", title: "Reliability commitment for Q2", color: "#7c3aed" },
    { type: "arch", key: "DIA", title: "Checkout dependency diagram", color: "#0891b2" },
  ],
  activity: [
    { who: "MA", color: "#10b981", name: "Maya", what: 'left a comment on <b>SLO Definition</b>: "Why 99.9 and not 99.95? What happens at 99.95 today?"', when: "6h ago" },
    { who: "KK", color: "#6366f1", name: "Krzysztof", what: 'marked <b>Metadata</b> as approved', when: "2d ago" },
    { who: "JS", color: "#f59e0b", name: "Jordan", what: 'requested input on <b>Error Budget Policy</b> from Engineering leadership', when: "3d ago" },
    { who: "RP", color: "#ec4899", name: "Rina", what: 'linked incident <b>INC-412</b> to the document', when: "4d ago" },
    { who: "TN", color: "#0ea5e9", name: "Theo", what: 'suggested an edit on <b>Service and User Context</b>', when: "5d ago" },
  ],
  comments: {
    slo: [
      {
        id: 1,
        author: "Maya A.",
        color: "#10b981",
        initials: "MA",
        time: "6h ago",
        body: "Why 99.9% and not 99.95%? We're already tracking at ~99.94 on the dashboard. Curious what tradeoff we\'re optimising for.",
        resolved: false,
      },
      {
        id: 2,
        author: "Krzysztof K.",
        color: "#6366f1",
        initials: "KK",
        time: "4h ago",
        body: "Good question. Want to keep some headroom for the payments provider switch next quarter — they are quoting 99.95 on their side and we can\'t exceed that. Let\'s add the rationale to the field below.",
        resolved: false,
      },
      {
        id: 3,
        author: "Jordan S.",
        color: "#f59e0b",
        initials: "JS",
        time: "3h ago",
        body: "Suggested change to <mark>good events</mark>: also exclude 429 (rate-limited) — those are intentional pushback, not failures.",
        resolved: false,
        kind: "suggestion",
      },
      {
        id: 4,
        author: "Maya A.",
        color: "#10b981",
        initials: "MA",
        time: "2d ago",
        body: "Confirmed with Reliability: 28-day window is the right call, resolved.",
        resolved: true,
      },
    ],
    context: [
      {
        id: 10, author: "Theo N.", color: "#0ea5e9", initials: "TN", time: "5d ago",
        body: "Worth mentioning the mobile share? Mobile is ~60% of checkouts now and the retry behaviour is different from web.", resolved: false,
      },
      {
        id: 11, author: "Maya A.", color: "#10b981", initials: "MA", time: "5d ago",
        body: "Good call. Added a line under Primary users.", resolved: true,
      },
    ],
    review: [
      { id: 20, author: "Krzysztof K.", color: "#6366f1", initials: "KK", time: "47d ago",
        body: "Cadence needs to be revisited — monthly felt right at creation, but we\'ve missed 2 in a row. Bi-weekly?", resolved: false },
    ],
    budget: [
      { id: 30, author: "Jordan S.", color: "#f59e0b", initials: "JS", time: "12d ago",
        body: "Workshop notes from Apr 2 pasted in. Need Eng leadership sign-off on the freeze clause.", resolved: false },
      { id: 31, author: "Maya A.", color: "#10b981", initials: "MA", time: "10d ago",
        body: "Who actually calls the freeze? Is it on-call or the tech lead?", resolved: false },
      { id: 32, author: "Krzysztof K.", color: "#6366f1", initials: "KK", time: "8d ago",
        body: "Tech lead during business hours, on-call IC otherwise. Will add to Escalation field.", resolved: false },
    ],
    deps: [
      { id: 40, author: "Rina P.", color: "#ec4899", initials: "RP", time: "3d ago",
        body: "Should risk-scoring be a hard dep? Last outage it took down checkout despite fail-open config.", resolved: false },
    ],
  },
  sectionActivity: {
    slo: [
      { who: "KK", color: "#6366f1", name: "Krzysztof", text: "edited <b>Good events</b> and <b>Valid events</b>", when: "6h ago" },
      { who: "MA", color: "#10b981", name: "Maya", text: "commented", when: "6h ago" },
      { who: "KK", color: "#6366f1", name: "Krzysztof", text: "changed status to <b>In review</b>", when: "1d ago" },
      { who: "KK", color: "#6366f1", name: "Krzysztof", text: "added field <b>Data source</b>", when: "2d ago" },
      { who: "KK", color: "#6366f1", name: "Krzysztof", text: "created this section from template", when: "3w ago" },
    ],
  },
  changelog: [
    {
      dot: "success",
      who: "KK",
      name: "Krzysztof K.",
      color: "#6366f1",
      when: "6 hours ago",
      title: "Refined SLI good/valid events on SLO Definition",
      desc: "Excluded 4xx user-error codes (400, 402, 409, 422) from the good-event count. Clarifies that user mistakes should not burn budget.",
      diff: '<span class="del">- Good events: HTTP < 500</span>\n<span class="add">+ Good events: HTTP < 500, excluding 400, 402, 409, 422</span>',
      tags: ["SLO Definition", "Edit"],
    },
    {
      dot: "accent",
      who: "KK",
      name: "Krzysztof K.",
      color: "#6366f1",
      when: "2 days ago",
      title: "Metadata section approved",
      desc: "All metadata fields filled in and confirmed with team lead. Moving to Approved.",
      tags: ["Metadata", "Status change"],
    },
    {
      dot: "warn",
      who: "JS",
      name: "Jordan S.",
      color: "#f59e0b",
      when: "3 days ago",
      title: "Flagged Error Budget Policy as draft pending leadership input",
      desc: "The workshop draft is ready but the freeze clause needs approval from Engineering leadership before we can mark as reviewable.",
      tags: ["Error Budget Policy", "Needs input"],
    },
    {
      dot: "gray",
      who: "RP",
      name: "Rina P.",
      color: "#ec4899",
      when: "4 days ago",
      title: "Linked INC-412 to the document",
      desc: "Payment gateway timeout outage is relevant context for the Dependencies section.",
      tags: ["Related Artifacts"],
    },
    {
      dot: "gray",
      who: "MA",
      name: "Maya A.",
      color: "#10b981",
      when: "5 days ago",
      title: "Filled Service and User Context",
      desc: "First full pass on service context based on the Q1 reliability review. Covers mobile and web journeys.",
      tags: ["Service and User Context"],
    },
  ],
  decisions: [
    {
      dot: "success",
      who: "KK",
      name: "Checkout Platform",
      color: "#6366f1",
      when: "2 days ago",
      title: "Adopt 28-day rolling measurement window",
      desc: "Decided in working session. Aligns with on-call rotation length and gives a meaningful sample without masking recent regressions. 7-day window felt too noisy, 90-day too slow to react.",
      tags: ["SLO Definition", "Decision"],
    },
    {
      dot: "accent",
      who: "MA",
      name: "Reliability Guild",
      color: "#10b981",
      when: "1 week ago",
      title: "Error budgets drive feature-work pause at 50% spent, not 100%",
      desc: "We chose to act earlier than budget exhaustion because a 100%-spent policy creates whiplash. The 50% threshold gives the team time to deliberately redirect without a hard freeze.",
      tags: ["Error Budget Policy", "Decision"],
    },
    {
      dot: "warn",
      who: "JS",
      name: "Product + Eng",
      color: "#f59e0b",
      when: "3 weeks ago",
      title: "Target 99.9%, not 99.95%",
      desc: "Revisit after the payments provider switch in Q3. The upstream provider\'s own target caps what we can commit to, so we explicitly left headroom. Rationale to be pasted into the SLO Definition field.",
      tags: ["SLO Definition", "Decision"],
    },
  ],
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function el(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function progressPct() {
  const total = state.sections.length;
  if (!total) return 0;
  const weight = { approved: 1, in_review: 0.7, draft: 0.4, needs_update: 0.3, empty: 0 };
  const sum = state.sections.reduce((a, s) => a + (weight[s.status] ?? 0), 0);
  return Math.round((sum / total) * 100);
}

function chip(status) {
  return `<span class="chip ${status}"><span class="chip-dot"></span>${STATUS_LABEL[status] ?? status}</span>`;
}

function statusBreakdown() {
  const counts = { approved: 0, in_review: 0, draft: 0, needs_update: 0 };
  state.sections.forEach((s) => { counts[s.status] = (counts[s.status] || 0) + 1; });
  return counts;
}

function needsAttention() {
  return state.sections.filter((s) => s.status === "needs_update" || s.status === "in_review" || (s.prompt && s.prompt.type === "warn"));
}

/* ---------- Navigation ---------- */
function navigate(view, sectionId = null) {
  if (view !== "overview" && view !== "section" && view !== "history") view = "overview";
  state.view = view;
  state.currentSectionId = sectionId;
  render();
  document.querySelector(".view-container").scrollTo({ top: 0, behavior: "instant" });
}

function scrollToDocSection(id) {
  const container = document.querySelector(".view-container");
  const target = document.getElementById(`sec-${id}`);
  if (!container || !target) return;
  const offset = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 24;
  container.scrollTo({ top: offset, behavior: "smooth" });
}

function syncTocOnScroll() {
  if (state.view !== "overview") return;
  const container = document.querySelector(".view-container");
  const items = $$(".toc-item");
  if (!items.length) return;
  const baseTop = container.getBoundingClientRect().top + 100;
  let currentId = null;
  for (const id of DOC_SECTION_ORDER) {
    const sec = document.getElementById(`sec-${id}`);
    if (!sec) continue;
    if (sec.getBoundingClientRect().top <= baseTop) currentId = id;
  }
  items.forEach((it) => {
    const id = it.dataset.toc;
    const s = state.sections.find((x) => x.id === id);
    const isMissing = !!(s && s.absent);
    it.classList.toggle("active", id === currentId && !isMissing);
  });
}

/* ---------- Crumbs ---------- */
function renderCrumbs() {
  const crumbs = $("#crumbs");
  const backBtn = $("#backBtn");
  const doc = state.doc;
  let html = "";
  if (state.view === "overview") {
    backBtn.style.display = "none";
    html = `
      <span class="crumb"><button data-nav="overview">${escapeHtml(doc.team)}</button></span>
      <span class="crumb-sep">/</span>
      <span class="crumb active">${escapeHtml(doc.sloName)} · Definition</span>
    `;
  } else if (state.view === "section") {
    backBtn.style.display = "grid";
    const s = state.sections.find((x) => x.id === state.currentSectionId);
    html = `
      <span class="crumb"><button data-nav="overview">${escapeHtml(doc.sloName)}</button></span>
      <span class="crumb-sep">/</span>
      <span class="crumb active">Edit · ${escapeHtml(s?.title ?? "Section")}</span>
    `;
  } else if (state.view === "history") {
    backBtn.style.display = "none";
    html = `
      <span class="crumb"><button data-nav="overview">${escapeHtml(doc.sloName)}</button></span>
      <span class="crumb-sep">/</span>
      <span class="crumb active">Change history</span>
    `;
  }
  crumbs.innerHTML = html;
}

/* ---------- Sidebar ---------- */
function renderSidebar() {
  $$(".nav-item[data-nav]").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.nav === state.view || (state.view === "section" && btn.dataset.nav === "overview")
    );
  });

  $("#docList").innerHTML = `
    <button class="doc-item active">
      <span class="doc-dot"></span>
      <span class="doc-title-wrap">
        ${escapeHtml(state.doc.sloName)}
        <div class="doc-sub">${escapeHtml(state.doc.service)} · ${escapeHtml(state.doc.target)} target</div>
      </span>
    </button>
    <button class="doc-item">
      <span class="doc-dot"></span>
      <span class="doc-title-wrap">
        Payments Gateway Latency
        <div class="doc-sub">payments-gateway · 99.95% target</div>
      </span>
    </button>
    <button class="doc-item">
      <span class="doc-dot draft"></span>
      <span class="doc-title-wrap">
        Inventory API Freshness
        <div class="doc-sub">inventory-api · draft</div>
      </span>
    </button>
  `;
}

/* ---------- Views ---------- */

const DOC_SECTION_ORDER = ["context", "slo", "review", "budget", "deps", "artifacts", "history"];

function getOrderedSections() {
  return DOC_SECTION_ORDER
    .map((id) => state.sections.find((s) => s.id === id))
    .filter(Boolean);
}

function paragraphs(text) {
  return String(text || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
}

function renderProseSection(s) {
  const fields = s.fields || [];
  let out = "";
  let buf = [];

  const flushShort = () => {
    if (!buf.length) return;
    out += `<dl class="fact-list">${buf
      .map((f) => `<dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value || "")}</dd>`)
      .join("")}</dl>`;
    buf = [];
  };

  for (const f of fields) {
    if (!f.type) {
      buf.push(f);
    } else if (f.type === "textarea") {
      flushShort();
      out += `<div class="doc-prose"><h3>${escapeHtml(f.label)}</h3>${paragraphs(f.value)}</div>`;
    } else if (f.type === "placeholder") {
      flushShort();
      out += `<button class="inline-add" data-section="${s.id}">${ICON.plus} Add ${escapeHtml(f.label.toLowerCase())}</button>`;
    }
  }
  flushShort();
  return out;
}

function renderArtifactsBody() {
  return `
    <div class="doc-artifacts">
      ${state.artifacts
        .map(
          (a) => `
        <a class="doc-artifact" href="#" onclick="event.preventDefault()">
          <div class="a-icon" style="background:${a.color}">${a.type.slice(0, 1).toUpperCase()}</div>
          <div class="a-body">
            <div class="a-title">${escapeHtml(a.title)}</div>
            <div class="a-meta"><span class="a-type">${a.type}</span>${a.key}</div>
          </div>
        </a>
      `
        )
        .join("")}
    </div>
  `;
}

function renderHistoryBody() {
  const entries = state.changelog.slice(0, 4);
  return `
    <div class="doc-changelog">
      ${entries
        .map(
          (c) => `
        <div class="doc-changelog-row">
          <div class="cl-when">${escapeHtml(c.when)}</div>
          <div class="cl-main">
            <div class="cl-title">${escapeHtml(c.title)}</div>
            <div class="cl-desc">${escapeHtml(c.desc)}</div>
            <div class="cl-by"><div class="avatar sm" style="--c:${c.color}">${c.who}</div>${escapeHtml(c.name)}</div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
    <button class="btn sm" data-nav="history" style="margin-top:6px">See full change history ${ICON.arrowRight}</button>
  `;
}

function renderDocSection(s) {
  if (s.absent) {
    return `
      <button class="missing-row" data-section="${s.id}">
        <div class="m-icon">${ICON[s.icon]}</div>
        <div class="m-info">
          <div class="m-title">Add ${escapeHtml(s.title)}</div>
          <div class="m-desc">${escapeHtml(s.absentHint || s.description || "")}</div>
        </div>
        <span class="m-cta">${ICON.plus} Add section</span>
      </button>
    `;
  }

  let body;
  if (s.isArtifacts) body = renderArtifactsBody();
  else if (s.isHistory) body = renderHistoryBody();
  else body = renderProseSection(s);

  return `
    <section class="doc-section" id="sec-${s.id}">
      <div class="doc-section-head">
        <div>
          <h2>${escapeHtml(s.title)}</h2>
          <p class="section-sub">${escapeHtml(s.description || "")}</p>
        </div>
        <button class="edit-link" data-section="${s.id}">Edit</button>
      </div>
      ${body}
    </section>
  `;
}

function renderOverview() {
  const d = state.doc;
  const ordered = getOrderedSections();

  const hero = `
    <div class="doc-hero">
      <div class="doc-eyebrow"><span class="dot"></span>SLO Definition</div>
      <div class="doc-hero-title-row">
        <h1>${escapeHtml(d.sloName)}</h1>
        <div class="doc-hero-actions">
          <button class="btn ghost">${ICON.link} Share</button>
          <button class="btn">${ICON.file} Edit document</button>
        </div>
      </div>
      <p class="doc-hero-subtitle">${escapeHtml(d.subtitle)}</p>
      <div class="doc-hero-meta">
        <div class="m-item">
          <div class="m-label">Service</div>
          <div class="m-value mono">${escapeHtml(d.service)}</div>
        </div>
        <div class="m-item">
          <div class="m-label">Team</div>
          <div class="m-value">${escapeHtml(d.team)}</div>
        </div>
        <div class="m-item">
          <div class="m-label">Tier</div>
          <div class="m-value">${escapeHtml(d.tier)}</div>
        </div>
        <div class="m-item">
          <div class="m-label">Owners</div>
          <div class="m-value">
            <div class="avatar-stack">${d.owners.map((o) => `<div class="avatar sm" style="--c:${o.color}">${o.initials}</div>`).join("")}</div>
            <span>${d.owners.map((o) => o.name.split(" ")[0]).join(", ")}</span>
          </div>
        </div>
        <div class="m-item">
          <div class="m-label">Target</div>
          <div class="m-value">${escapeHtml(d.target)}<span class="m-sub" style="margin-left:6px">over ${escapeHtml(d.window)}</span></div>
        </div>
        <div class="m-item">
          <div class="m-label">Next review</div>
          <div class="m-value">${escapeHtml(d.nextReview)}</div>
          <div class="m-sub">${escapeHtml(d.cadence)} cadence</div>
        </div>
      </div>
    </div>
  `;

  const body = `<div class="doc-body">${ordered.map(renderDocSection).join("")}</div>`;

  const tocItems = ordered
    .map(
      (s) => `
      <button class="toc-item ${s.absent ? "missing" : ""}" data-toc="${s.id}">${escapeHtml(s.title)}</button>
    `
    )
    .join("");

  const rail = `
    <aside class="doc-rail">
      <div class="toc-card">
        <h3>On this page</h3>
        <div class="toc-list">${tocItems}</div>
      </div>
      <div class="rail-quick">
        <h3>Quick facts</h3>
        <div class="q-row">
          <div class="q-label">SLI type</div>
          <div class="q-value">Request-based availability</div>
        </div>
        <div class="q-row">
          <div class="q-label">Measurement window</div>
          <div class="q-value">Rolling ${escapeHtml(d.window)}</div>
        </div>
        <div class="q-row">
          <div class="q-label">Error budget</div>
          <div class="q-value">0.1% · ~43 min / 28 d</div>
        </div>
        <div class="q-row">
          <div class="q-label">Data source</div>
          <div class="q-value">Prometheus · Grafana</div>
        </div>
        <div class="q-row">
          <div class="q-label">Document version</div>
          <div class="q-value">${escapeHtml(d.version)} · updated 6h ago</div>
        </div>
      </div>
    </aside>
  `;

  return `<div class="doc-reader"><div class="doc-reader-main">${hero}${body}</div>${rail}</div>`;
}

function renderField(f) {
  if (f.type === "textarea") {
    return `
      <div class="field-group">
        <label class="field-label">${escapeHtml(f.label)}</label>
        <textarea class="field-textarea">${escapeHtml(f.value || "")}</textarea>
      </div>
    `;
  }
  if (f.type === "placeholder") {
    return `
      <div class="field-group">
        <label class="field-label">${escapeHtml(f.label)} <span class="field-hint">— to be defined later</span></label>
        <div class="placeholder-field">${escapeHtml(f.placeholder)}</div>
      </div>
    `;
  }
  return `
    <div class="field-group">
      <label class="field-label">${escapeHtml(f.label)}</label>
      <input class="field-input" value="${escapeHtml(f.value || "")}" />
    </div>
  `;
}

function renderFieldsLayout(section) {
  const fields = section.fields || [];
  const layout = section.rowLayout;
  if (!layout) return fields.map(renderField).join("");
  let out = "";
  let idx = 0;
  for (const cols of layout) {
    const slice = fields.slice(idx, idx + cols);
    idx += cols;
    if (cols === 1) {
      out += slice.map(renderField).join("");
    } else {
      out += `<div class="${cols === 2 ? "field-row" : "field-row-3"}">${slice.map(renderField).join("")}</div>`;
    }
  }
  if (idx < fields.length) out += fields.slice(idx).map(renderField).join("");
  return out;
}

function renderSection() {
  const s = state.sections.find((x) => x.id === state.currentSectionId);
  if (!s) return renderOverview();

  const idx = state.sections.findIndex((x) => x.id === s.id);
  const prev = state.sections[idx - 1];
  const next = state.sections[idx + 1];

  const isArt = s.isArtifacts;
  const isHist = s.isHistory;

  let body;
  if (isArt) {
    body = `
      <div class="editor-callout">${ICON.info}<div>Link anything that gives context to this document — dashboards, incidents, Jira tickets, runbooks, PRDs, or architecture diagrams. These appear in the workspace sidebar and in review mode.</div></div>
      <div class="field-group">
        <label class="field-label">Linked artifacts (${state.artifacts.length})</label>
        <div class="artifact-list" style="border:1px solid var(--border);border-radius:10px;padding:6px">
          ${state.artifacts.map((a) => `
            <a class="artifact-item" href="#">
              <div class="artifact-icon" style="background:${a.color}">${a.type.slice(0, 1).toUpperCase()}</div>
              <div class="artifact-title">${escapeHtml(a.title)}<div class="artifact-meta">${a.key}</div></div>
              <button class="btn xs ghost">${ICON.more}</button>
            </a>
          `).join("")}
        </div>
      </div>
      <button class="btn" style="margin-top:8px">${ICON.plus} Link an artifact</button>
    `;
  } else if (isHist) {
    body = `
      <div class="editor-callout">${ICON.info}<div>Every meaningful edit and decision on this document is captured here. Open the full view for filters, diff details, and exports.</div></div>
      <div class="timeline" style="padding-left:28px">
        ${state.changelog.slice(0, 3).map((c) => `
          <div class="timeline-entry">
            <div class="timeline-dot ${c.dot}"></div>
            <div class="timeline-card">
              <div class="timeline-head">
                <div class="actor"><div class="avatar sm" style="--c:${c.color}">${c.who}</div><span><b>${c.name}</b></span></div>
                <span class="when">${c.when}</span>
              </div>
              <h4>${escapeHtml(c.title)}</h4>
              <p class="desc">${escapeHtml(c.desc)}</p>
            </div>
          </div>
        `).join("")}
      </div>
      <button class="btn" data-nav="history" style="margin-top:4px">Open full history ${ICON.arrowRight}</button>
    `;
  } else {
    body = renderFieldsLayout(s);
  }

  return `
    <div class="editor">
      <div class="editor-main">
        <div class="editor-head">
          <div>
            <h1 class="editor-title">${escapeHtml(s.title)}</h1>
            <p class="editor-desc">${escapeHtml(s.description)}</p>
          </div>
          <div class="editor-head-right">
            <div style="display:flex;gap:6px">
              <button class="btn sm">${ICON.comment} Request input</button>
              <button class="btn sm primary" data-nav="overview">${ICON.check} Done editing</button>
            </div>
          </div>
        </div>

        <div class="editor-meta-bar">
          <div class="meta-group"><span class="meta-label">Owner</span><span class="meta-value"><div class="avatar sm" style="--c:${s.owner.color}">${s.owner.initials}</div>${escapeHtml(s.owner.name)}</span></div>
          <div class="meta-group"><span class="meta-label">Last updated</span><span class="meta-value">${s.updated}</span></div>
          <div class="meta-group"><span class="meta-label">Comments</span><span class="meta-value">${s.comments}</span></div>
          <div class="meta-group" style="margin-left:auto"><button class="btn ghost sm">${ICON.more}</button></div>
        </div>

        <div>${body}</div>

        <div class="section-nav">
          ${prev ? `<button class="btn" data-section="${prev.id}">${ICON.arrowLeft} ${escapeHtml(prev.title)}</button>` : `<div></div>`}
          ${next ? `<button class="btn" data-section="${next.id}">${escapeHtml(next.title)} ${ICON.arrowRight}</button>` : `<button class="btn primary" data-nav="overview">Back to overview</button>`}
        </div>
      </div>

      <aside class="editor-side">${renderSidePane(s)}</aside>
    </div>
  `;
}

function renderSidePane(section) {
  const comments = state.comments[section.id] || [];
  const activity = state.sectionActivity[section.id] || [
    { who: section.owner.initials, color: section.owner.color, name: section.owner.name, text: "last edited this section", when: section.updated },
    { who: "KK", color: "#6366f1", name: "Krzysztof", text: `set status to <b>${STATUS_LABEL[section.status]}</b>`, when: "3d ago" },
    { who: "KK", color: "#6366f1", name: "Krzysztof", text: "created this section from template", when: "2w ago" },
  ];

  const tabs = `
    <div class="side-tabs">
      <button class="side-tab ${state.sideTab === "comments" ? "active" : ""}" data-side-tab="comments">${ICON.comment} Comments <span class="count">${comments.length}</span></button>
      <button class="side-tab ${state.sideTab === "activity" ? "active" : ""}" data-side-tab="activity">${ICON.history} Activity</button>
      <button class="side-tab ${state.sideTab === "artifacts" ? "active" : ""}" data-side-tab="artifacts">${ICON.link} Links</button>
    </div>
  `;

  let pane;
  if (state.sideTab === "comments") {
    pane = `
      <div class="side-pane">
        <h4>${comments.length ? `${comments.length} comment${comments.length > 1 ? "s" : ""} on this section` : "No comments yet"}</h4>
        ${comments.map((c) => `
          <div class="comment ${c.resolved ? "resolved" : ""} ${c.kind === "suggestion" ? "suggestion" : ""}">
            <div class="comment-head">
              <div class="avatar sm" style="--c:${c.color}">${c.initials}</div>
              <span class="name">${escapeHtml(c.author)}</span>
              <span class="time">${c.time}</span>
            </div>
            <div class="comment-body">${c.body}</div>
            <div class="comment-actions">
              <button>Reply</button>
              <button>${c.resolved ? "Reopen" : "Resolve"}</button>
              ${c.kind === "suggestion" ? "<button>Accept suggestion</button>" : ""}
            </div>
          </div>
        `).join("")}
        <div class="comment-composer">
          <textarea placeholder="Add a comment, @mention someone, or suggest an edit…"></textarea>
          <div class="composer-toolbar">
            <div class="tools">
              <button title="Mention">${ICON.at}</button>
              <button title="Attach">${ICON.paperclip}</button>
              <button title="Bold">${ICON.bold}</button>
              <button title="Italic">${ICON.italic}</button>
            </div>
            <button class="btn primary sm">Comment</button>
          </div>
        </div>
      </div>
    `;
  } else if (state.sideTab === "activity") {
    pane = `
      <div class="side-pane">
        <h4>Section activity</h4>
        ${activity.map((a) => `
          <div class="activity-entry">
            <div class="avatar sm" style="--c:${a.color}">${a.who}</div>
            <div class="text"><b>${a.name}</b> ${a.text}<span class="time">${a.when}</span></div>
          </div>
        `).join("")}
      </div>
    `;
  } else {
    pane = `
      <div class="side-pane">
        <h4>Linked to this section</h4>
        <div class="artifact-list">
          ${state.artifacts.slice(0, 3).map((a) => `
            <a class="artifact-item" href="#">
              <div class="artifact-icon" style="background:${a.color}">${a.type.slice(0, 1).toUpperCase()}</div>
              <div class="artifact-title">${escapeHtml(a.title)}<div class="artifact-meta">${a.key}</div></div>
            </a>
          `).join("")}
        </div>
        <button class="btn sm" style="margin-top:10px;width:100%;justify-content:center">${ICON.plus} Link an artifact</button>
      </div>
    `;
  }

  return tabs + pane;
}

function renderReview_LEGACY_UNUSED() {
  const attention = needsAttention();
  const b = statusBreakdown();

  const reason = (s) => {
    if (s.id === "review") return "Not reviewed in 47 days (cadence: 30)";
    if (s.id === "slo") return "4 open comments + 1 pending suggestion";
    if (s.id === "budget") return "Waiting for leadership sign-off";
    if (s.id === "deps") return "Open question on hard vs soft dependency";
    return "Flagged for attention";
  };

  const rows = attention.map((s) => `
    <div class="review-row">
      <div class="section-icon">${ICON[s.icon]}</div>
      <div class="r-main">
        <h3>${escapeHtml(s.title)}</h3>
        <div class="r-sub">
          ${chip(s.status)}
          <span>Owner · <b>${escapeHtml(s.owner.name)}</b></span>
          <span>Updated ${s.updated}</span>
          <span>${s.comments} comment${s.comments !== 1 ? "s" : ""}</span>
        </div>
        <div class="r-why">${ICON.warning}${reason(s)}</div>
      </div>
      <div class="r-actions">
        <button class="btn sm" data-section="${s.id}">Review now ${ICON.arrowRight}</button>
      </div>
    </div>
  `).join("");

  return `
    <div class="review-view">
      <div class="review-head">
        <div>
          <h1>Review mode</h1>
          <p>Walk through sections that need your attention since the last review. Approve, request an update, or leave a note — one section at a time.</p>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn">Export as PDF</button>
          <button class="btn primary">${ICON.check} Finish review</button>
        </div>
      </div>

      <div class="review-stats">
        <div class="review-stat success"><div class="num">${b.approved}</div><div class="lbl">Approved</div></div>
        <div class="review-stat warn"><div class="num">${b.in_review}</div><div class="lbl">In review</div></div>
        <div class="review-stat"><div class="num">${b.draft}</div><div class="lbl">Draft</div></div>
        <div class="review-stat danger"><div class="num">${b.needs_update}</div><div class="lbl">Needs update</div></div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div style="font-size:13px;color:var(--text-3)">Since last review (Apr 3): <b style="color:var(--text)">${attention.length}</b> sections changed or need attention</div>
        <div class="filter-tabs">
          <button class="filter-tab active">All (${attention.length})</button>
          <button class="filter-tab">Assigned to me</button>
          <button class="filter-tab">Stale</button>
        </div>
      </div>

      <div class="review-list">${rows}</div>

      <div class="review-checklist">
        <h3>Pre-review checklist</h3>
        <div class="checklist-item done">
          <input type="checkbox" checked />
          <span class="lbl">All sections have an owner assigned.</span>
        </div>
        <div class="checklist-item done">
          <input type="checkbox" checked />
          <span class="lbl">Related dashboards are still live and populated.</span>
        </div>
        <div class="checklist-item">
          <input type="checkbox" />
          <span class="lbl">Open comments from previous review have been addressed or explicitly deferred.</span>
        </div>
        <div class="checklist-item">
          <input type="checkbox" />
          <span class="lbl">Error budget policy has been acknowledged by engineering leadership.</span>
        </div>
        <div class="checklist-item">
          <input type="checkbox" />
          <span class="lbl">No Sev1/Sev2 incidents in the last 30 days that would change the target.</span>
        </div>
      </div>
    </div>
  `;
}

function renderHistory() {
  const entries = state.historyTab === "decisions" ? state.decisions : state.changelog;
  return `
    <div class="history-view">
      <div class="history-head">
        <h1>History and decisions</h1>
        <p>Every meaningful edit and the decisions behind them. Click any entry to see full context, diff, and related comments.</p>
      </div>

      <div class="history-tabs">
        <button class="history-tab ${state.historyTab === "changelog" ? "active" : ""}" data-history-tab="changelog">Change log</button>
        <button class="history-tab ${state.historyTab === "decisions" ? "active" : ""}" data-history-tab="decisions">Decision log</button>
        <button class="history-tab" data-history-tab="reviews">Reviews</button>
      </div>

      <div class="timeline">
        ${entries.map((c) => `
          <div class="timeline-entry">
            <div class="timeline-dot ${c.dot}"></div>
            <div class="timeline-card">
              <div class="timeline-head">
                <div class="actor">
                  <div class="avatar sm" style="--c:${c.color}">${c.who}</div>
                  <span><b>${escapeHtml(c.name)}</b></span>
                </div>
                <span class="when">${escapeHtml(c.when)}</span>
              </div>
              <h4>${escapeHtml(c.title)}</h4>
              <p class="desc">${escapeHtml(c.desc)}</p>
              ${c.diff ? `<div class="diff">${c.diff}</div>` : ""}
              ${c.tags ? `<div class="timeline-tags">${c.tags.map((t) => `<span class="tag ${t === "Decision" ? "accent" : ""}">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* ---------- Modal: create new ---------- */
function openNewDocModal() {
  const root = $("#modalRoot");
  root.innerHTML = `
    <div class="modal-backdrop" data-close>
      <div class="modal" onclick="event.stopPropagation()">
        <div class="modal-head">
          <h2>Create a new SLO document</h2>
          <p>Start from a template. You can edit and skip sections as you go — nothing is required upfront.</p>
        </div>
        <div class="modal-body">
          <div class="template-option" data-close>
            <div class="t-icon">${ICON.file}</div>
            <div>
              <h4>Blank template</h4>
              <p>All 8 sections created empty. Fill them in at your own pace.</p>
            </div>
          </div>
          <div class="template-option" data-close>
            <div class="t-icon">${ICON.layers}</div>
            <div>
              <h4>Example: availability SLO</h4>
              <p>Pre-filled with realistic examples for a request-based availability SLO.</p>
            </div>
          </div>
          <div class="template-option" data-close>
            <div class="t-icon">${ICON.sparkles}</div>
            <div>
              <h4>AI-assisted first draft</h4>
              <p>Answer 3 quick questions about your service. We\'ll draft a starter document you can refine.</p>
            </div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn ghost" data-close>Cancel</button>
        </div>
      </div>
    </div>
  `;
}

function closeModal() { $("#modalRoot").innerHTML = ""; }

/* ---------- Render ---------- */
function render() {
  renderSidebar();
  renderCrumbs();
  const view = $("#view");
  if (state.view === "section") view.innerHTML = renderSection();
  else if (state.view === "history") view.innerHTML = renderHistory();
  else view.innerHTML = renderOverview();
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const closeTarget = e.target.closest("[data-close]");
  if (closeTarget) {
    if (e.target === closeTarget || closeTarget.classList.contains("modal-backdrop") || closeTarget.classList.contains("template-option") || closeTarget.classList.contains("btn")) {
      closeModal();
      return;
    }
  }

  const nav = e.target.closest("[data-nav]");
  if (nav) { navigate(nav.dataset.nav); return; }

  const sec = e.target.closest("[data-section]");
  if (sec) { navigate("section", sec.dataset.section); return; }

  const toc = e.target.closest("[data-toc]");
  if (toc) {
    const id = toc.dataset.toc;
    const s = state.sections.find((x) => x.id === id);
    if (s && s.absent) { navigate("section", id); return; }
    scrollToDocSection(id);
    return;
  }

  const side = e.target.closest("[data-side-tab]");
  if (side) { state.sideTab = side.dataset.sideTab; render(); return; }

  const hist = e.target.closest("[data-history-tab]");
  if (hist && (hist.dataset.historyTab === "changelog" || hist.dataset.historyTab === "decisions")) {
    state.historyTab = hist.dataset.historyTab;
    render();
    return;
  }

  const action = e.target.closest("[data-action]");
  if (action) {
    if (action.dataset.action === "new-doc") openNewDocModal();
    return;
  }

  if ($("#backBtn").contains(e.target)) navigate("overview");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

document.addEventListener("DOMContentLoaded", () => {
  const c = document.querySelector(".view-container");
  if (c) c.addEventListener("scroll", syncTocOnScroll, { passive: true });
});

render();
