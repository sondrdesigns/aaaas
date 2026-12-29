"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getNews, type NewsPost } from "@/lib/store";
import { useStore } from "@/lib/useStore";

function formatDate(iso: string) {
  const d = new Date(iso);
  if (isNaN(+d)) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsPage() {
  const v = useStore();
  const [posts, setPosts] = useState<NewsPost[]>([]);

  useEffect(() => {
    setPosts(getNews());
  }, [v]);

  return (
    <div>
      <PageHeader
        eyebrow="Newsroom"
        title="News & Announcements"
        subtitle="The latest from the Asian American Academy of Arts and Sciences."
      />

      <section className="min-h-[40vh]">
        <div className="container mx-auto px-5 md:px-8 py-14 md:py-20">
          {posts.length === 0 ? (
            <p className="text-center text-text-muted italic">
              No announcements have been posted yet.
            </p>
          ) : (
            <ol className="mx-auto max-w-3xl border-t-[3px] border-double border-brand-primary">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="py-12 border-b border-rule text-center"
                >
                  <span className="label !text-[0.66rem] text-brass-deep block mb-2">
                    {post.category}
                  </span>
                  <time className="block text-text-muted italic mb-4">
                    {formatDate(post.date)}
                  </time>
                  <h2 className="mx-auto max-w-2xl text-2xl md:text-3xl text-brand-primary leading-snug mb-4">
                    {post.title}
                  </h2>
                  <p className="mx-auto max-w-2xl text-text-muted whitespace-pre-line text-balance">
                    {post.body}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </div>
  );
}
