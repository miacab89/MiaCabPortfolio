import { unstable_cache } from "next/cache";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { fetchTopHeadlines, type Headline } from "@/lib/server/worldNews";
import { cn } from "@/lib/utils";
import { StoryImage } from "./StoryImage";

// Refreshed hourly to stay within the API's daily quota. Errors are not cached.
const getTopHeadlines = unstable_cache(fetchTopHeadlines, ["world-news-top-us-v5"], { revalidate: 3600 });

type HeadlineLinkProps = { headline: Headline; imageClassName: string; titleClassName: string };

function HeadlineLink({ headline: { title, url, source, image }, imageClassName, titleClassName }: HeadlineLinkProps) {
  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block break-words hover:underline focus-visible:underline"
      >
        {image && <StoryImage src={image} className={imageClassName} />}
        <span className={cn("block", titleClassName)}>{title}</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <p className="mt-1 text-xs text-slate-300">{source}</p>
    </>
  );
}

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

  // Stories arrive biggest first
  const [lead, ...others] = headlines;

  return (
    <Card className="h-[700px] w-full max-w-[500px] border-slate-400 bg-slate-600 text-center text-white">
      <CardHeader>
        <CardTitle>Top Headlines</CardTitle>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col">
        {headlines.length === 0 ? (
          <p className="text-sm text-slate-300">{message}</p>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <HeadlineLink headline={lead} imageClassName="mb-3 aspect-[2/1] w-full" titleClassName="text-2xl leading-tight font-bold" />
            {others.length > 0 && (
              <>
                <hr className="my-3 border-slate-400" />
                {/* Focusable so the row can be scrolled with the arrow keys. Relative keeps
                    the sr-only text inside it, which would otherwise widen the page */}
                <div tabIndex={0} role="region" aria-label="More headlines" className="relative shrink-0 overflow-x-auto pb-3">
                  <ul className="flex gap-4">
                    {others.map((headline) => (
                      <li key={headline.id} className="w-44 shrink-0">
                        <HeadlineLink headline={headline} imageClassName="mb-2 aspect-[2/1] w-full" titleClassName="text-sm leading-snug" />
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
