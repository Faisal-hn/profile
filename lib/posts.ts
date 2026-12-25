import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { contentPath, isMarkdownFile } from "@/lib/content/utils";

export type PostFrontmatter = {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  /** Shown as the large card on the homepage, even before it is published. */
  featured: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTime: string;
  /** First image in the post, used as its cover. */
  cover?: { src: string; alt: string };
};

export type Post = PostMeta & {
  content: string;
};

function getPostsDirectory(): string {
  return contentPath("blog");
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function findCover(content: string): PostMeta["cover"] {
  const match = content.match(/!\[([^\]]*)\]\((\/blog\/[^)\s]+)\)/);
  return match ? { alt: match[1], src: match[2] } : undefined;
}

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx?$/, "");
}

function parsePost(filename: string): Post | null {
  const fullPath = path.join(getPostsDirectory(), filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  if (typeof data.title !== "string" || typeof data.excerpt !== "string") {
    return null;
  }

  const dateValue = data.date;
  let date: string;
  if (typeof dateValue === "string") {
    date = dateValue.slice(0, 10);
  } else if (dateValue instanceof Date && !Number.isNaN(dateValue.getTime())) {
    date = dateValue.toISOString().slice(0, 10);
  } else {
    return null;
  }

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : [];

  return {
    slug: slugFromFilename(filename),
    title: data.title,
    date,
    excerpt: data.excerpt,
    tags,
    published: Boolean(data.published),
    featured: Boolean(data.featured),
    readingTime: estimateReadingTime(content),
    cover: findCover(content),
    content,
  };
}

function includeDrafts(): boolean {
  return process.env.NODE_ENV !== "production";
}

export function getPostSlugs(): string[] {
  const postsDirectory = getPostsDirectory();
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter(isMarkdownFile)
    .map(slugFromFilename);
}

export function getAllPosts(): PostMeta[] {
  const postsDirectory = getPostsDirectory();
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const showDrafts = includeDrafts();

  return fs
    .readdirSync(postsDirectory)
    .filter(isMarkdownFile)
    .map(parsePost)
    .filter((post): post is Post => post !== null)
    .filter((post) => post.published || showDrafts)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(
      (post): PostMeta => ({
        slug: post.slug,
        title: post.title,
        date: post.date,
        excerpt: post.excerpt,
        tags: post.tags,
        published: post.published,
        featured: post.featured,
        readingTime: post.readingTime,
        cover: post.cover,
      }),
    );
}

/**
 * Newest post marked `featured: true`. Returned even when unpublished, so the
 * homepage can announce it; its page still 404s in production until published.
 */
export function getFeaturedPost(): PostMeta | null {
  const dir = getPostsDirectory();
  if (!fs.existsSync(dir)) {
    return null;
  }
  const featured = fs
    .readdirSync(dir)
    .filter(isMarkdownFile)
    .map(parsePost)
    .filter((post): post is Post => post !== null && post.featured)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return featured[0] ?? null;
}

export function getPostBySlug(slug: string): Post | null {
  const postsDirectory = getPostsDirectory();
  if (!fs.existsSync(postsDirectory)) {
    return null;
  }

  const mdPath = path.join(postsDirectory, `${slug}.md`);
  const mdxPath = path.join(postsDirectory, `${slug}.mdx`);
  const filename = fs.existsSync(mdPath)
    ? `${slug}.md`
    : fs.existsSync(mdxPath)
      ? `${slug}.mdx`
      : null;

  if (!filename) {
    return null;
  }

  const post = parsePost(filename);
  if (!post) {
    return null;
  }

  if (!post.published && !includeDrafts()) {
    return null;
  }

  return post;
}
