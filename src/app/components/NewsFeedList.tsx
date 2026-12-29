"use client";

import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { TOPICS, type Topic } from "@/lib/feedTopics";
import { cn } from "@/lib/utils";

export type FeedPost = {
  cid: string;
  text: string;
  handle: string;
  topic: Topic;
};

type Filter = Topic | "All";

export function NewsFeedList({ posts }: { posts: FeedPost[] }) {
  const [selected, setSelected] = useState<Filter>("All");

  // Only offer topics that have posts right now
  const filters: Filter[] = [
    "All",
    ...TOPICS.filter((topic) => posts.some((post) => post.topic === topic)),
  ];
  // Fall back to All if a refresh removed the selected topic
  const active = filters.includes(selected) ? selected : "All";
  const visiblePosts = active === "All" ? posts : posts.filter((post) => post.topic === active);

  return (
    <>
      <div role="group" aria-label="Filter posts by topic" className="flex flex-wrap justify-center gap-2 pb-4">
        {filters.map((filter) => (
          <Button
            key={filter}
            type="button"
            size="sm"
            variant="outline"
            aria-pressed={filter === active}
            onClick={() => setSelected(filter)}
            className={cn(
              "h-7 rounded-full border-slate-400 bg-transparent text-xs text-white hover:bg-slate-500 hover:text-white",
              filter === active && "border-white bg-white text-slate-700 hover:bg-white hover:text-slate-700",
            )}
          >
            {filter}
          </Button>
        ))}
      </div>
      {/* Keyed so switching topics starts back at the top */}
      <div key={active} tabIndex={0} role="region" aria-label={`${active} posts`} className="min-h-0 flex-1 overflow-y-auto">
        {visiblePosts.map((post) => (
          <div key={post.cid} className="border-b border-slate-400 p-2">
            <p className="text-sm break-words">{post.text}</p>
            <p className="text-xs text-slate-300">{post.handle}</p>
          </div>
        ))}
      </div>
    </>
  );
}
