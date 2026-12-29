"use client";
import { useState } from "react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "./ui";
import { SkillBadge } from "./skill-badge";
const filterLabels: Record<string, string> = {
  "All skills": "All",
  Languages: "Languages",
  Frontend: "Frontend",
  "Backend & APIs": "Backend",
  "Databases & Messaging": "Data",
  "AI & Algorithms": "AI",
  "Tools & Infrastructure": "Tools",
};
export function SkillsSection() {
  const [category, setCategory] = useState("All skills");
  const isFiltered = category !== "All skills";
  const groups = isFiltered
    ? skillGroups.filter((group) => group.name === category)
    : skillGroups;
  const count = groups.reduce((total, group) => total + group.items.length, 0);
  return (
    <section className="skills-section" id="skills">
      <div className="section container">
        <SectionHeading
          eyebrow="02 / THE TOOLKIT"
          title="The stack behind the work."
          description="Languages, frameworks, and ideas I use to turn a problem into working software."
        />
        <div className="skills-toolbar">
          <div className="skills-filters-wrap">
            <div
              className="skills-filters"
              role="group"
              aria-label="Filter skills by category"
            >
              {["All skills", ...skillGroups.map((group) => group.name)].map(
                (name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={category === name}
                    onClick={() => {
                      setCategory(name);
                      window.dispatchEvent(
                        new CustomEvent("section-filter-change", {
                          detail: { id: "skills" },
                        }),
                      );
                    }}
                  >
                    {filterLabels[name] ?? name}
                  </button>
                ),
              )}
            </div>
          </div>
          <span className="skills-count" role="status">
            {count} skills / {groups.length}{" "}
            {groups.length === 1 ? "category" : "categories"}
          </span>
        </div>
        <div
          className={
            isFiltered
              ? "skill-groups-grid is-filtered"
              : "skill-groups-grid"
          }
        >
          {groups.map((group) => {
            const isOdd = group.items.length % 2 === 1;
            return (
              <article
                className="skill-group-card"
                key={group.code}
                data-category={group.code}
                data-count={group.items.length}
                style={
                  { "--skill-count": group.items.length } as React.CSSProperties
                }
              >
                <div className="skill-group-heading">
                  <h3>{group.name}</h3>
                  <span>{group.code}</span>
                </div>
                <ul className="skill-badges" aria-label={group.name}>
                  {group.items.map((skill, index) => (
                    <SkillBadge
                      key={skill.name}
                      skill={skill}
                      spanFull={isOdd && index === group.items.length - 1}
                    />
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
