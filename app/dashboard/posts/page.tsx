import Link from "next/link";
import { Suspense } from "react";
import PostsList from "./PostsList";

export default async function PostsPage() {
  return (
    <div className="p-6 text-2xl">
      <h1>Post Page</h1>
      <Link href="posts/new">Create New Post</Link>

      <Suspense fallback={<p>Loading posts...</p>}>
        <PostsList />
      </Suspense>
    </div>
  );
}
