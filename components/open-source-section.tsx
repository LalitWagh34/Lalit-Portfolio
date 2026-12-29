"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  openSourceFooterLinks,
  orgAvatars,
  pullRequests,
  type OpenSourceOrg,
  type PullRequest,
  type PullRequestStatus,
} from "@/data/openSource";

type FilterTab = "merged" | "open" | "all";

function OrgAvatar({
  org,
  className,
  size = 28,
}: {
  org: OpenSourceOrg;
  className?: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const info = orgAvatars[org];
  const initials = org === "neomjs" ? "NM" : "TR";

  return (
    <span
      className={className ? `oss-avatar ${className}` : "oss-avatar"}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {failed ? (
        <span className="oss-avatar-fallback">{initials}</span>
      ) : (
        <img
          src={info.avatar}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

function PrStatusIcon({ status }: { status: PullRequestStatus }) {
  if (status === "merged") {
    return (
      <span className="oss-status-icon is-merged">
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z"
            fill="currentColor"
          />
        </svg>
        <span className="sr-only">merged</span>
      </span>
    );
  }
  return (
    <span className="oss-status-icon is-open">
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"
          fill="currentColor"
        />
      </svg>
      <span className="sr-only">open, in review</span>
    </span>
  );
}

function getDiffSquares(
  additions: number,
  deletions: number,
): Array<"add" | "del" | "empty"> {
  const total = additions + deletions;
  if (total === 0) return ["empty", "empty", "empty", "empty", "empty"];
  if (additions === 0) return ["del", "del", "del", "del", "del"];
  if (deletions === 0) return ["add", "add", "add", "add", "add"];
  let addCount = Math.round((additions / total) * 5);
  if (addCount < 1) addCount = 1;
  if (addCount > 4) addCount = 4;
  return [
    ...Array<"add">(addCount).fill("add"),
    ...Array<"del">(5 - addCount).fill("del"),
  ];
}

function DiffMeter({ pr }: { pr: PullRequest }) {
  const squares = getDiffSquares(pr.additions, pr.deletions);
  return (
    <span className="oss-diff">
      <span className="oss-diff-add">+{pr.additions.toLocaleString()}</span>
      <span className="oss-diff-del">−{pr.deletions.toLocaleString()}</span>
      <span className="oss-diff-meter" aria-hidden="true">
        {squares.map((kind, i) => (
          <i key={i} className={`oss-diff-sq is-${kind}`} />
        ))}
      </span>
    </span>
  );
}

export function OpenSourceSection() {
  const [tab, setTab] = useState<FilterTab>("merged");

  const mergedCount = pullRequests.filter((p) => p.status === "merged").length;
  const openCount = pullRequests.filter((p) => p.status === "open").length;
  const allCount = pullRequests.length;

  const visible =
    tab === "all" ? pullRequests : pullRequests.filter((p) => p.status === tab);

  const footer = openSourceFooterLinks[tab];

  return (
    <section className="section container oss-section" id="open-source">
      <header className="oss-header">
        <h2 className="oss-heading">
          Open Source <span className="oss-heading-count">/ {allCount}</span>
        </h2>
        <div className="oss-intro">
          <div className="oss-avatar-stack" aria-hidden="true">
            <OrgAvatar org="neomjs" size={28} />
            <OrgAvatar org="traceroot-ai" size={28} />
          </div>
          <p>
            {mergedCount} merged · {openCount} in review across{" "}
            <span>neomjs</span> and <span>traceroot-ai</span>
          </p>
        </div>
      </header>

      <div className="oss-controls">
        <div
          className="oss-tabs"
          role="radiogroup"
          aria-label="Filter pull requests by status"
        >
          {(
            [
              { id: "merged", label: "Merged", count: mergedCount },
              { id: "open", label: "Open", count: openCount },
              { id: "all", label: "All", count: allCount },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={active ? "oss-tab is-active" : "oss-tab"}
                onClick={() => {
                  setTab(item.id);
                  window.dispatchEvent(new Event("oss-tab-change"));
                }}
              >
                {item.label} <span>{item.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="oss-list" aria-label="Open source pull requests">
        {visible.map((pr) => (
          <li key={`${pr.repo}#${pr.number}`} className="oss-item">
            <a
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="oss-row"
            >
              <OrgAvatar org={pr.org} size={32} className="oss-row-avatar" />
              <div className="oss-row-main">
                <div className="oss-row-title-line">
                  <span className="oss-row-title">{pr.title}</span>
                </div>
                <div className="oss-row-meta">
                  <PrStatusIcon status={pr.status} />
                  <span className="oss-repo">{pr.repo}</span>
                  <DiffMeter pr={pr} />
                </div>
              </div>
              <div className="oss-row-aside">
                <span className="oss-date">{pr.date}</span>
                <span className="oss-number">#{pr.number}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="oss-footer">
        <a
          href={footer.href}
          target="_blank"
          rel="noopener noreferrer"
          className="oss-footer-link"
        >
          {footer.label} <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
