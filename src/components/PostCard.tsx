import Link from "next/link";
import type { Post } from "@/content/posts";
import { postPhoto } from "@/config/images";
import { Art } from "./ui";

export const formatDate = (d: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

export function PostCard({ post, level: H = "h3" }: { post: Post; level?: "h2" | "h3" }) {
  return (
    <article>
      <Link href={`/blog/${post.slug}`}>
        <Art photo={postPhoto[post.slug]} />
        <H>{post.title}</H>
        <p className="mb-2">{post.excerpt}</p>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </Link>
    </article>
  );
}
