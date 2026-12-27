import { posts } from "@/content/posts";
import { photos } from "@/config/images";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/ui";
import { PostCard } from "@/components/PostCard";

export const metadata = pageMeta({
  title: "Home Maintenance Guides for Homeowners",
  description: "Practical guides on roofs before heavy rain, AC faults, damp walls, water heater safety and repainting.",
  path: "/blog",
  photo: photos.staircase,
  keywords: ["home maintenance tips"],
});

export default function Blog() {
  return (
    <>
      <PageHead crumbs={[{ name: "Journal", path: "/blog" }]} title="Home maintenance journal" intro="Checks you can make yourself, and the point at which to stop and call someone." />
      <section className="wrap sec !pt-4"><div className="journal">{posts.map((p) => <PostCard key={p.slug} post={p} level="h2" />)}</div></section>
    </>
  );
}
