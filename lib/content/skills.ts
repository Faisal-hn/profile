import fs from "fs";
import matter from "gray-matter";
import { contentPath } from "./utils";

export type SkillGroup = {
  category: string;
  /** Homepage card this group belongs to, e.g. "Backend". */
  area: string;
  items: string[];
};

export type SkillsContent = {
  groups: SkillGroup[];
  exploring: string[];
};

function parseGroups(value: unknown): SkillGroup[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((group: unknown) => {
      if (!group || typeof group !== "object") {
        return null;
      }
      const g = group as { category?: unknown; area?: unknown; items?: unknown };
      if (typeof g.category !== "string" || !Array.isArray(g.items)) {
        return null;
      }
      return {
        category: g.category,
        area: typeof g.area === "string" ? g.area : "Backend",
        items: g.items.filter((item): item is string => typeof item === "string"),
      };
    })
    .filter((group: SkillGroup | null): group is SkillGroup => group !== null);
}

function parseExploring(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function getSkillsContent(): SkillsContent {
  const filePath = contentPath("skills.md");
  const raw = fs.readFileSync(filePath, "utf8");
  const { data } = matter(raw);

  return {
    groups: parseGroups(data.groups),
    exploring: parseExploring(data.exploring),
  };
}

export function getSkills(): SkillGroup[] {
  return getSkillsContent().groups;
}

/** Skill groups by area, in the order areas first appear. */
export function getSkillsByArea(): { area: string; groups: SkillGroup[] }[] {
  const areas = new Map<string, SkillGroup[]>();
  for (const group of getSkills()) {
    areas.set(group.area, [...(areas.get(group.area) ?? []), group]);
  }
  return Array.from(areas, ([area, groups]) => ({ area, groups }));
}

export function getExploring(): string[] {
  return getSkillsContent().exploring;
}
