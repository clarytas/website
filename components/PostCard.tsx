import Link from "next/link";
import { formatDate, type Doc } from "@/lib/content";

// One article card in the Resources (blog) list.
export default function PostCard({ post }: { post: Doc }) {
  return (
    <Link
      href={`/resources/${post.slug}/`}
      className="card"
      style={{ border: "1px solid rgba(160,190,255,.12)", borderRadius: "16px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px", color: "inherit" }}
    >
      {post.image ? (
        <img src={post.image} alt="" loading="lazy" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "10px", display: "block" }} />
      ) : (
        <div aria-hidden="true" className="cover" style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: "10px" }}>
          <span>{post.category || "Insights"}</span>
        </div>
      )}
      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", color: "#7F93B8" }}>
        {(post.category || "Insights").toUpperCase()} · {formatDate(post.date)}
      </span>
      <span style={{ color: "#FFFFFF", fontSize: "17px", lineHeight: 1.4 }}>{post.title}</span>
      {post.description && <span style={{ color: "#A7B5CF", fontSize: "14.5px", lineHeight: 1.55 }}>{post.description}</span>}
    </Link>
  );
}
