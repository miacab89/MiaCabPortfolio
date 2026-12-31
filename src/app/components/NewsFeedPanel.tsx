// 'use client';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card"
import { AtpAgent } from '@atproto/api' 
import { unstable_cache } from "next/cache";
import { BlueSkyRateLimiter } from "@/lib/server/bskyRateLimiter";
import { classifyTopic } from "@/lib/feedTopics";
import { NewsFeedList, type FeedPost } from "./NewsFeedList";

type LinkCard = { uri: string; title?: string; description?: string; thumb?: string };

type FeedItem = {
  post: {
    cid: string;
    record: { text: string; tags?: string[] };
    author: { handle: string };
    // A link card sits under media when the post also quotes another post
    embed?: { external?: LinkCard; media?: { external?: LinkCard } };
    likeCount?: number;
    repostCount?: number;
    replyCount?: number;
    quoteCount?: number;
  }
};

const engagement = ({ post }: FeedItem) =>
  (post.likeCount ?? 0) + (post.repostCount ?? 0) + (post.replyCount ?? 0) + (post.quoteCount ?? 0);

const linkCard = ({ post }: FeedItem) => post.embed?.external ?? post.embed?.media?.external;

// The linked story's preview image, if the post links to one
function toStory(card?: LinkCard): FeedPost["story"] {
  if (!card?.thumb || !/^https?:\/\//i.test(card.uri)) return undefined;
  return { url: card.uri, title: card.title?.trim() || card.uri, thumb: card.thumb };
}

// Most popular first, each tagged with a topic for the filter pills
function toPopularPosts(feed: FeedItem[]): FeedPost[] {
  // The timeline repeats a post when several people repost it
  const unique = [...new Map(feed.map((item) => [item.post.cid, item])).values()];

  return unique
    // Image-only posts have nothing to show in this text-only list
    .filter(({ post }) => post.record.text.trim())
    .sort((a, b) => engagement(b) - engagement(a))
    .map((item) => ({ post: item.post, card: linkCard(item) }))
    .map(({ post, card }) => ({
      cid: post.cid,
      text: post.record.text,
      handle: post.author.handle,
      story: toStory(card),
      topic: classifyTopic(
        [
          post.record.text,
          ...(post.record.tags ?? []),
          card?.title,
          card?.description,
        ].filter(Boolean).join(" "),
      ),
    }));
}

// Cached so we log in to Bluesky at most once every 5 minutes instead of on
// every page view (createSession is rate limited). Errors are not cached.
const getTimeline = unstable_cache(async (): Promise<FeedItem[]> => {
  const identifier = process.env.BSKY_HANDLE;
  const password = process.env.BSKY_PASSWORD;
  if (!identifier || !password) {
    throw new Error("BSKY_HANDLE and BSKY_PASSWORD environment variables must be set");
  }

  const agent = new AtpAgent({ service: 'https://bsky.social' });
  await agent.login({ identifier, password });

  const { data } = await BlueSkyRateLimiter.makeRequest(() =>
    agent.getTimeline({limit: 100})) as unknown as { data: { feed: FeedItem[] } };

  return JSON.parse(JSON.stringify(data)).feed;
}, ["bsky-timeline-100"], { revalidate: 300 });

async function NewsFeedPanel() {
  let posts: FeedPost[] = [];
  let feedError = false;

  try {
    posts = toPopularPosts(await getTimeline());
  } catch (error) {
    // Render a fallback instead of failing the whole page
    console.error("Failed to load Bluesky feed:", error);
    feedError = true;
  }

  return (
    <Card className="w-[500px] h-[700px] text-center text-white bg-slate-600 border-slate-400">
      <CardHeader>
        <CardTitle>Popular Feeds</CardTitle>
        <CardDescription>
        </CardDescription>
        <CardAction>
        </CardAction>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col">
        {feedError && (
          <p className="text-sm text-slate-300">Feed unavailable right now. Please try again later.</p>
        )}
        {posts.length > 0 && <NewsFeedList posts={posts} />}
      </CardContent>
      <CardFooter>
        {/* {nextPage && (
          <button
            className="text-blue-500 hover:underline"
            onClick={async () => {
              const { data: nextData } = await agent.getTimeline({
                cursor: "...",
                limit: 10
              });
              const { feed: nextPostsArray, cursor: nextPage } = nextData;
              nextPostsArray.forEach((post) => {
                console.log(post.post.record.text);
              });
              // Update the state with the new posts and cursor
              // You can use a state management solution like React's useState or Redux to handle this
            }}
          >
            Load More
          </button>
        )}    */}
      </CardFooter>
    </Card>
  // Update the state with the new posts and cursor
  // You can use a state management solution like React's useState or Redux to handle this
  )
}

export { NewsFeedPanel };