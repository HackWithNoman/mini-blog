
import { Suspense } from "react";
import Link from "next/link";
import { db } from "@/db/drizzle";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";
import { ArrowUpRight } from "lucide-react";

async function PostsList() {
  const allPosts = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt));

  if (allPosts.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">No articles yet</h2>
        <p className="mt-2 text-muted-foreground">
          Check back later for new articles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {allPosts.map((post) => (
        <article key={post.id} className="group">
          <Link href={`/posts/${post.slug}`}>
            {/* Cover image */}
            <div className="mb-5 aspect-[16/10] overflow-hidden rounded-lg bg-muted">
              {post.coverImage ? (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No cover image
                </div>
              )}
            </div>

            {/* Date */}
            <p className="mb-3 text-sm text-muted-foreground">
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            {/* Title */}
            <h2 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
              {post.title}
            </h2>

            {/* Description */}
            <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
              {post.content}
            </p>

            {/* Read more */}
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

export default function PostsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      {/* Page heading */}
      <section className="border-b py-16 md:py-24">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          The Journal
        </p>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          All Articles
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          Thoughts, tutorials, experiments, and things I've learned
          along the way.
        </p>
      </section>

      {/* Posts */}
      <section className="py-16">
        <Suspense
          fallback={
            <div className="py-20 text-center text-muted-foreground">
              Loading articles...
            </div>
          }
        >
          <PostsList />
        </Suspense>
      </section>
    </main>
  );
}
