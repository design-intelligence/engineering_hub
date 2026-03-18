export const platformMeta = {
  shortName: "Engineering Ops",
  name: "Engineering Operations Portal",
  tagline: "Internal platform for software teams",
  summary:
    "Releases, service ownership, requests, runbooks, and platform planning in one place.",
  deploymentLabel: "Dokploy-ready / Port 3000",
};

export const navigation = [
  {
    href: "/",
    label: "Overview",
    description: "Command center",
    eyebrow: "Platform Overview",
  },
  {
    href: "/services",
    label: "Services",
    description: "Ownership map",
    eyebrow: "Service Directory",
  },
  {
    href: "/releases",
    label: "Releases",
    description: "Readiness desk",
    eyebrow: "Release Desk",
  },
  {
    href: "/requests",
    label: "Requests",
    description: "Support intake",
    eyebrow: "Requests Queue",
  },
  {
    href: "/runbooks",
    label: "Runbooks",
    description: "Response guides",
    eyebrow: "Runbook Center",
  },
  {
    href: "/roadmap",
    label: "Roadmap",
    description: "Platform plan",
    eyebrow: "Platform Roadmap",
  },
] as const;

export const quickLinks = [
  { label: "Open Releases", href: "/releases", primary: true },
  { label: "Browse Services", href: "/services", primary: false },
  { label: "Check Roadmap", href: "/roadmap", primary: false },
];

export const teamSignals = [
  {
    label: "Services Tracked",
    value: "18",
    detail: "Business apps, shared APIs, and platform services with clear ownership.",
  },
  {
    label: "Changes This Week",
    value: "11",
    detail: "Deployments and infrastructure updates that need coordination.",
  },
  {
    label: "Open Team Requests",
    value: "06",
    detail: "Internal asks waiting on platform, DevOps, or shared engineering support.",
  },
];

export const useCases = [
  {
    title: "Release coordination",
    detail:
      "Before a deployment, engineers can confirm ownership, environment readiness, migration risk, and rollback notes from one place.",
  },
  {
    title: "Operational support",
    detail:
      "When something breaks, the team can quickly find the service owner, the first checks to run, and the escalation path.",
  },
  {
    title: "Internal request intake",
    detail:
      "Developers can submit or track requests for staging environments, access, CI changes, or infrastructure help.",
  },
];

export const services = [
  {
    name: "Customer Workspace",
    summary:
      "Primary client-facing product for project visibility, delivery updates, and document collaboration.",
    owner: "Product Engineering",
    stack: "Next.js, PostgreSQL, Prisma",
    deployment: "Dokploy / Node service",
    repository: "frontend/customer-workspace",
    lastDeploy: "Today, 14:10",
    health: "stable" as const,
  },
  {
    name: "Identity and Access Gateway",
    summary:
      "Shared login, role mapping, and session control layer used across internal and external applications.",
    owner: "Platform Engineering",
    stack: "Node.js, Redis, OpenID Connect",
    deployment: "Dokploy / Docker Compose",
    repository: "platform/identity-gateway",
    lastDeploy: "Yesterday, 18:45",
    health: "watch" as const,
  },
  {
    name: "Telemetry and Audit API",
    summary:
      "Central service for deployment events, audit trails, incident markers, and engineering analytics.",
    owner: "Infrastructure Systems",
    stack: "Fastify, ClickHouse, BullMQ",
    deployment: "Dokploy / Container image",
    repository: "infra/telemetry-api",
    lastDeploy: "Planned Friday",
    health: "planned" as const,
  },
];

export const releaseChecklist = [
  {
    title: "Environment variables approved",
    status: "Ready",
    note: "Production values checked against Dokploy secrets and release scope.",
  },
  {
    title: "Database migration review",
    status: "Review",
    note: "Backward compatibility and rollback impact still need sign-off.",
  },
  {
    title: "Rollback owner assigned",
    status: "Needed",
    note: "Each release should have a named responder and previous image reference.",
  },
];

export const requestsQueue = [
  {
    title: "Create staging environment for payment refactor",
    team: "Checkout Team",
    priority: "High",
    sla: "Due today",
  },
  {
    title: "Grant read access to production logs",
    team: "QA Automation",
    priority: "Medium",
    sla: "Due tomorrow",
  },
  {
    title: "Add Redis dashboard alerts for queue lag",
    team: "Platform Engineering",
    priority: "Medium",
    sla: "Due this week",
  },
];

export const runbooks = [
  {
    system: "Production incident response",
    summary: "First-response steps when a live application is degraded or unavailable.",
    window: "0-15 min",
    firstCheck:
      "Verify the latest deployment, container health, and application logs before assuming infrastructure failure.",
    escalation: "Notify the owning squad lead and platform engineer together to reduce handoff delay.",
  },
  {
    system: "Failed deployment investigation",
    summary: "Use this when a release passes locally but fails in Dokploy or the target environment.",
    window: "15-30 min",
    firstCheck:
      "Compare build command, Node version, environment variables, and startup logs with the previous successful release.",
    escalation: "Escalate to infrastructure after capturing the failing step and the last known good release tag.",
  },
];

export const roadmap = [
  {
    phase: "Phase 1",
    title: "Authentication and role-based views",
    detail:
      "Show different dashboards for platform, backend, frontend, QA, and leadership so each group sees only relevant actions.",
  },
  {
    phase: "Phase 2",
    title: "Database-backed records and editing",
    detail:
      "Move services, runbooks, release checks, and requests into Postgres so the portal becomes a living source of truth.",
  },
  {
    phase: "Phase 3",
    title: "Live integrations with GitHub and Dokploy",
    detail:
      "Pull deployment status, recent commits, CI failures, and environment metadata automatically instead of updating cards by hand.",
  },
];
