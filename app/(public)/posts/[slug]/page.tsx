import { Suspense } from "react";
import PostContent from "./PostContent";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="mx-auto max-w-3xl p-6">
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostContent params={params} />
      </Suspense>
    </article>
  );
}
