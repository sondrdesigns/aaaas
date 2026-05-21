"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { getNews, type NewsPost } from "@/lib/store";
import { useStore } from "@/lib/useStore";
import { Megaphone } from "lucide-react";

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

      <section className="py-16 md:py-20 bg-white min-h-[40vh]">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {posts.length === 0 ? (
            <p className="text-center text-text-muted">
              No announcements have been posted yet.
            </p>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <Card
                  key={post.id}
                  className="p-7 border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-primary bg-surface-tint px-2.5 py-1 rounded-full">
                      <Megaphone size={12} />
                      {post.category}
                    </span>
                    <span className="text-xs text-text-muted">
                      {formatDate(post.date)}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-text-main mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-text-muted leading-relaxed whitespace-pre-line">
                    {post.body}
                  </p>
                  <p className="mt-4 text-xs text-text-muted">
                    Posted by {post.author}
                  </p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
