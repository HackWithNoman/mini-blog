"use server";

import { db } from "@/db/drizzle";
import { posts } from "@/db/schema";
import { createSlug } from "@/lib/helper";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const getPosts = async () => {
  const data = await db.select().from(posts);
  return data;
};

export const addPost = async (
  title: string,
  slug: string,
  content: string,
  coverImage?: string,
) => {
  const formattedSlug = createSlug(slug || title);

  await db.insert(posts).values({
    title,
    slug: formattedSlug,
    content,
    coverImage,
  });

  revalidatePath("/");

  redirect(`/posts/${formattedSlug}`);
};

export const deletePost = async (id: string) => {
  await db.delete(posts).where(eq(posts.id, id));
  revalidatePath("/");
};
