import fs from "fs";
import matter from "gray-matter";
import { contentPath, requireString } from "./utils";

export type Learning = {
  heading: string;
  subheading: string;
  title: string;
  intro: string;
  topics: { name: string; detail: string }[];
};

/** "Learning now" section. Returns null when learning.md is absent. */
export function getLearning(): Learning | null {
  const filePath = contentPath("learning.md");
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const topics = Array.isArray(data.topics) ? data.topics : [];

  return {
    heading: requireString(data.heading, "heading"),
    subheading: requireString(data.subheading, "subheading"),
    title: requireString(data.title, "title"),
    intro: content.trim(),
    topics: topics.map((topic: { name?: unknown; detail?: unknown }) => ({
      name: requireString(topic?.name, "topics.name"),
      detail: requireString(topic?.detail, "topics.detail"),
    })),
  };
}
