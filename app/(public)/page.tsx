import Link from "next/link";
import { Suspense } from "react";
import { db } from "@/db/drizzle";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ArrowRight, ArrowUpRight } from "lucide-react";

async function LatestPosts() {
  const latestPosts = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt))
    .limit(6);

  if (latestPosts.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No posts published yet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {latestPosts.map((post) => (
        <article key={post.id} className="group">
          <Link href={`/posts/${post.slug}`}>
            <div className="mb-4 aspect-[16/10] overflow-hidden rounded-lg bg-muted">
              {post.coverImage ? (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  No cover image
                </div>
              )}
            </div>

            <p className="mb-2 text-sm text-muted-foreground">
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            <h3 className="mb-2 text-xl font-semibold tracking-tight group-hover:text-primary">
              {post.title}
            </h3>

            <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
              {post.content}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
              Read article
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Personal Blog & Journal
          </p>

          <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
            Thoughts, ideas, and things worth sharing.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
            A place where I write about technology, programming, things I learn,
            and ideas that interest me.
          </p>

          <Link
            href="/posts"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Latest posts */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-muted-foreground">
              THE BLOG
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Latest articles
            </h2>
          </div>

          <Link
            href="/posts"
            className="hidden items-center gap-2 text-sm font-medium hover:text-primary sm:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="py-16 text-center text-muted-foreground">
              Loading articles...
            </div>
          }
        >
          <LatestPosts />
        </Suspense>

        <div className="mt-10 sm:hidden">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 text-sm font-medium"
          >
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* About section */}
      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              A little about this blog
            </p>

            <h2 className="text-3xl font-bold tracking-tight">
              Curiosity leads the way.
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              This is my corner of the internet. I use it to document what I'm
              learning, share my experiences, explore ideas, and occasionally
              write about things that don't fit anywhere else.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
