import {
  Binary,
  BrainCircuit,
  Braces,
  Database,
  GitBranch,
  Network,
  Radio,
  Search,
  Sparkles,
  Workflow,
  ListTodo,
} from "lucide-react";
import type { Skill } from "@/data/skills";
const symbols = {
  database: Database,
  radio: Radio,
  api: Braces,
  queue: ListTodo,
  pubsub: GitBranch,
  brain: BrainCircuit,
  sparkles: Sparkles,
  search: Search,
  graph: Network,
  algorithm: Binary,
  workflow: Workflow,
};
export function SkillIcon({ skill }: { skill: Skill }) {
  const Icon = symbols[skill.symbol ?? "api"];
  return (
    <span className="skill-badge-icon" aria-hidden="true">
      {skill.logo ? (
        <img
          src={skill.logo}
          alt=""
          width={24}
          height={24}
          decoding="async"
          className={skill.monochrome ? "monochrome-logo" : undefined}
        />
      ) : (
        <Icon size={22} strokeWidth={1.85} />
      )}
    </span>
  );
}
export function SkillBadge({
  skill,
  spanFull = false,
}: {
  skill: Skill;
  spanFull?: boolean;
}) {
  return (
    <li className={spanFull ? "skill-badge skill-badge-span" : "skill-badge"}>
      <SkillIcon skill={skill} />
      <span>{skill.name}</span>
    </li>
  );
}
