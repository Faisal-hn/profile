import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { formatDate } from "@/components/ui";
import { mdxComponents, mdxOptions } from "@/lib/mdx";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: post.cover ? [post.cover.src] : undefined,
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="animate-fade-up mx-auto max-w-[820px] px-6 pt-12 sm:pt-16">
      <header className="mb-10">
        <h1 className="text-balance text-[clamp(32px,4.8vw,48px)] font-semibold leading-tight tracking-[-0.03em]">
          {post.title}
        </h1>
        <p className="mt-4 text-base text-muted">
          <time dateTime={post.date}>{formatDate(post.date, "long")}</time>
          {", "}
          {post.readingTime}
          {!post.published && ", draft"}
        </p>
      </header>

      <div className="prose prose-lg prose-site max-w-none prose-headings:font-semibold prose-headings:tracking-[-0.02em] prose-a:underline-offset-4 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-card prose-table:text-base">
        <MDXRemote
          source={post.content}
          options={mdxOptions}
          components={mdxComponents}
        />
      </div>
    </article>
  );
}
