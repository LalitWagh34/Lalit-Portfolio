export type PullRequestStatus = "merged" | "open";

export type OpenSourceOrg = "neomjs" | "traceroot-ai";

export type PullRequest = {
  title: string;
  repo: string;
  org: OpenSourceOrg;
  number: number;
  status: PullRequestStatus;
  date: string;
  additions: number;
  deletions: number;
  files: number;
  url: string;
};

export const orgAvatars: Record<
  OpenSourceOrg,
  { name: string; avatar: string; url: string }
> = {
  neomjs: {
    name: "neomjs",
    avatar: "https://github.com/neomjs.png?size=64",
    url: "https://github.com/neomjs",
  },
  "traceroot-ai": {
    name: "traceroot-ai",
    avatar: "https://github.com/traceroot-ai.png?size=64",
    url: "https://github.com/traceroot-ai",
  },
};

export const pullRequests: PullRequest[] = [
  {
    title: "feat: Emit authored store rows in toConfig() via StoreBlueprint mixin",
    repo: "neomjs/neo",
    org: "neomjs",
    number: 25474,
    status: "merged",
    date: "Dec 29",
    additions: 810,
    deletions: 27,
    files: 9,
    url: "https://github.com/neomjs/neo/pull/25474",
  },
  {
    title: "refactor(main): extract Route mixin from DomEvents (#25392)",
    repo: "neomjs/neo",
    org: "neomjs",
    number: 25449,
    status: "merged",
    date: "Dec 29",
    additions: 530,
    deletions: 507,
    files: 4,
    url: "https://github.com/neomjs/neo/pull/25449",
  },
  {
    title:
      "fix(examples): align Big Data Grid column count with advertised width (#25252)",
    repo: "neomjs/neo",
    org: "neomjs",
    number: 25436,
    status: "merged",
    date: "Dec 28",
    additions: 181,
    deletions: 26,
    files: 6,
    url: "https://github.com/neomjs/neo/pull/25436",
  },
  {
    title:
      "fix(rest): enforce window bounds and source filter in session I/O backfill",
    repo: "traceroot-ai/traceroot",
    org: "traceroot-ai",
    number: 4459,
    status: "open",
    date: "Dec 27",
    additions: 75,
    deletions: 3,
    files: 2,
    url: "https://github.com/traceroot-ai/traceroot/pull/4459",
  },
  {
    title: "fix(ai): flush trailing SSE buffer on EOF and strip CR",
    repo: "traceroot-ai/traceroot",
    org: "traceroot-ai",
    number: 4438,
    status: "open",
    date: "Dec 26",
    additions: 466,
    deletions: 243,
    files: 4,
    url: "https://github.com/traceroot-ai/traceroot/pull/4438",
  },
  {
    title: "fix(ui): abort stale AI history fetch on project switch and close",
    repo: "traceroot-ai/traceroot",
    org: "traceroot-ai",
    number: 4433,
    status: "open",
    date: "Dec 26",
    additions: 344,
    deletions: 9,
    files: 2,
    url: "https://github.com/traceroot-ai/traceroot/pull/4433",
  },
  {
    title:
      "fix(tracing): handle Windows rename EPERM as lock contention in tryCreate",
    repo: "traceroot-ai/traceroot-codex-plugin",
    org: "traceroot-ai",
    number: 49,
    status: "open",
    date: "Dec 25",
    additions: 118,
    deletions: 61,
    files: 3,
    url: "https://github.com/traceroot-ai/traceroot-codex-plugin/pull/49",
  },
];

export const openSourceFooterLinks = {
  merged: {
    label: "View merged PRs on GitHub",
    href: "https://github.com/search?q=is%3Apr+is%3Amerged+author%3ALalitWagh34+-user%3ALalitWagh34&type=pullrequests",
  },
  open: {
    label: "View open PRs on GitHub",
    href: "https://github.com/search?q=is%3Apr+is%3Aopen+author%3ALalitWagh34+-user%3ALalitWagh34&type=pullrequests",
  },
  all: {
    label: "View all PRs on GitHub",
    href: "https://github.com/search?q=is%3Apr+author%3ALalitWagh34+-user%3ALalitWagh34&type=pullrequests",
  },
} as const;
