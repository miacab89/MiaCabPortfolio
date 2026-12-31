export type Headline = {
  id: number;
  title: string;
  url: string;
  source: string;
};

type Article = { id: number; title?: string; url: string };
// Each entry groups the articles covering one story, biggest story first
type TopNewsResponse = { top_news: { news: Article[] }[] };

function toHeadline({ id, title, url }: Article): Headline | null {
  if (!title?.trim() || !URL.canParse(url)) return null;

  const { protocol, hostname } = new URL(url);
  if (protocol !== "https:" && protocol !== "http:") return null;

  return { id, title: title.trim(), url, source: hostname.replace(/^www\./, "") };
}

// One headline per top US story on a UTC day: https://worldnewsapi.com/docs/top-news/
async function fetchHeadlinesFor(day: Date): Promise<Headline[]> {
  const apiKey = process.env.WORLD_NEWS_API_KEY;
  if (!apiKey) throw new Error("WORLD_NEWS_API_KEY environment variable must be set");

  const response = await fetch(
    `https://api.worldnewsapi.com/top-news?source-country=us&language=en&date=${day.toISOString().slice(0, 10)}`,
    {
      headers: { "x-api-key": apiKey },
      // Don't hold up the rest of the page if the API is slow
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) throw new Error(`World News API responded with ${response.status}`);

  const { top_news }: TopNewsResponse = await response.json();

  return top_news.flatMap(({ news }) => {
    for (const article of news) {
      const headline = toHeadline(article);
      if (headline) return [headline];
    }
    return [];
  });
}

const MIN_HEADLINES = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

// The API's day starts at midnight UTC (evening in the US) with almost no
// stories, so top up a short list with the previous day's
export async function fetchTopHeadlines(): Promise<Headline[]> {
  const now = new Date();
  const today = await fetchHeadlinesFor(now);
  if (today.length >= MIN_HEADLINES) return today;

  try {
    const yesterday = await fetchHeadlinesFor(new Date(now.getTime() - DAY_MS));
    const seen = new Set(today.map(({ id }) => id));
    return [...today, ...yesterday.filter(({ id }) => !seen.has(id))];
  } catch (error) {
    // A short list is better than none
    if (today.length === 0) throw error;
    console.error("Failed to load yesterday's headlines:", error);
    return today;
  }
}
