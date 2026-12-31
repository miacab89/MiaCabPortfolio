import { unstable_cache } from "next/cache";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { fetchTopHeadlines, type Headline } from "@/lib/server/worldNews";
import { StoryImage } from "./StoryImage";

// Refreshed hourly to stay within the API's daily quota. Errors are not cached.
const getTopHeadlines = unstable_cache(fetchTopHeadlines, ["world-news-top-us-v4"], { revalidate: 3600 });

export async function TopHeadlinesPanel() {
  let headlines: Headline[] = [];
  let message = "No headlines right now. Please check back later.";

  try {
    headlines = await getTopHeadlines();
  } catch (error) {
    // Render a fallback instead of failing the whole page
    console.error("Failed to load top headlines:", error);
    message = "Headlines unavailable right now. Please try again later.";
  }

  return (
    <Card className="h-[700px] w-full max-w-[500px] border-slate-400 bg-slate-600 text-center text-white">
      <CardHeader>
        <CardTitle>Top Headlines</CardTitle>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col">
        {headlines.length === 0 ? (
          <p className="text-sm text-slate-300">{message}</p>
        ) : (
          <div tabIndex={0} role="region" aria-label="Top headlines" className="min-h-0 flex-1 overflow-y-auto">
            {headlines.map(({ id, title, url, source, image }) => (
              <div key={id} className="border-b border-slate-400 p-2">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm break-words hover:underline focus-visible:underline"
                >
                  {image && <StoryImage src={image} className="mb-2 aspect-video w-full" />}
                  {title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="text-xs text-slate-300">{source}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
