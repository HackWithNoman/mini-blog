import { getPosts } from "@/actions/postsAction";
import Link from "next/link";

export default async function PostsList() {
  const data = await getPosts();

  return (
    <div>
      {data.map((post) => (
        <div key={post.id}>
          <Link href={`/dashboard/posts/${post.slug}`}>{post.title}</Link>
        </div>
      ))}
    </div>
  );
}
