import { db } from "@/db/drizzle";
import { posts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

const PostContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const [post] = await db.select().from(posts).where(eq(posts.slug, slug));

  if (!post) {
    notFound();
  }
  return (
    <div>
      <h1 className="mb-4 text-4xl font-bold">{post.title}</h1>
      <div className="whitespace-pre-wrap">{post.content}</div>
    </div>
  );
};

export default PostContent;
