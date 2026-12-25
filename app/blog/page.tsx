import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Page, formatDate } from "@/components/ui";
import { getSite } from "@/lib/content/site";
import { getAllPosts } from "@/lib/posts";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: "Blog",
    description: `Writing by ${site.name}`,
  };
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Page
      title="Blog"
      intro="Articles on building with agents, scaling and data integrity."
    >
      {posts.length === 0 ? (
        <p className="text-muted">No posts yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="relative flex flex-col gap-x-6 gap-y-4 py-7 first:pt-0 sm:flex-row"
            >
              {post.cover && (
                <Image
                  src={post.cover.src}
                  alt=""
                  width={440}
                  height={248}
                  sizes="(min-width: 640px) 220px, 100vw"
                  className="aspect-video w-full rounded-[10px] object-cover sm:w-[220px] sm:self-start"
                />
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-semibold leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors after:absolute after:inset-0 hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-1.5 text-muted">{post.excerpt}</p>
                <p className="mt-2 text-[15px] text-faint">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {", "}
                  {post.readingTime}
                  {!post.published && ", draft"}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
