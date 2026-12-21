import Link from "next/link";
import PostCard from "./PostCard";
import type { Doc } from "@/lib/content";

const h2 = { margin: 0, fontSize: "40px", lineHeight: 1.1, fontWeight: 300, letterSpacing: "-0.03em", color: "#FFFFFF", maxWidth: "820px" } as const;

export default function InsightsList({ posts, title = "Latest from Insights", limit }: { posts: Doc[]; title?: string; limit?: number }) {
  const list = limit ? posts.slice(0, limit) : posts;
  return (
    <section id="insights" style={{ borderTop: "1px solid rgba(160,190,255,.08)", position: "relative" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "36px", paddingTop: "96px", paddingBottom: "96px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={h2}>{title}</h2>
          <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: "#A7B5CF", maxWidth: "720px", fontWeight: 300 }}>
            Analysis on sanctions, AML regulation and investigation practice, with links to primary sources.
          </p>
        </div>
        {list.length ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            {list.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p style={{ color: "#A7B5CF" }}>New articles are on their way.</p>
        )}
        <p style={{ margin: 0, fontSize: "15px", color: "#8FA0C2" }}>
          Looking for definitions? See the <Link href="/glossary/">due diligence glossary</Link>.
        </p>
      </div>
    </section>
  );
}
