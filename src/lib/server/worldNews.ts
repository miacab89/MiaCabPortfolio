export type Headline = {
  id: number;
  title: string;
  url: string;
  source: string;
  image?: string;
};

type Article = { id: number; title?: string; url: string; image?: string | null; category?: string | null };
// Each entry groups the articles covering one story, biggest story first
type TopNewsResponse = { top_news: { news: Article[] }[] };

// Always https, since browsers may block http images on an https page
function toImageUrl(image?: string | null): string | undefined {
  if (!image || !/^https?:/i.test(image) || !URL.canParse(image)) return undefined;
  return image.replace(/^http:/i, "https:");
}

function toHeadline({ id, title, url, image }: Article): Headline | null {
  if (!title?.trim() || !URL.canParse(url)) return null;

  const { protocol, hostname } = new URL(url);
  if (protocol !== "https:" && protocol !== "http:") return null;

  return { id, title: title.trim(), url, source: hostname.replace(/^www\./, ""), image: toImageUrl(image) };
}

const SPORTS_HOSTS = [
  "espn.com", "cbssports.com", "foxsports.com", "nbcsports.com", "bleacherreport.com",
  "yardbarker.com", "deadspin.com", "si.com", "sportingnews.com", "theathletic.com",
];
// Matches a whole URL section, such as /sports/, /outkick-sports/, /nfl/ or /betting/
const SPORTS_SECTION =
  /^((.+-)?sports?|sports?-.+|w?nba|nfl|mlb|nhl|mls|ncaa|ufc|nascar|golf|tennis|soccer|football|baseball|basketball|hockey|college-(football|basketball)|(.+-)?betting|gambling|odds)$/;

// The API's category is often missing, so the link is checked too
function isSports({ category, url }: Article): boolean {
  if (category === "sports") return true;
  if (!URL.canParse(url)) return false;

  const { hostname, pathname } = new URL(url);
  if (SPORTS_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`))) return true;

  // The last part is the article's own name, not a section
  const sections = pathname.toLowerCase().split("/").filter(Boolean).slice(0, -1);
  return sections.some((section) => SPORTS_SECTION.test(section));
}

const PUZZLE_NAME =
  /\b(wordle|quordle|octordle|connections|strands|spelling bee|crossword|sudoku|pips|letter boxed|nyt mini|the mini|puzzles?)\b/i;
const PUZZLE_HELP = /\b(hints?|answers?|clues?|solutions?|spoilers?)\b/i;

// Daily game help, such as "Wordle hints and answers". Needs both parts, so
// news that only mentions a game is kept
function isPuzzleHelp({ title }: Article): boolean {
  return !!title && PUZZLE_NAME.test(title) && PUZZLE_HELP.test(title);
}

// One headline per top US story, minus sports, betting and puzzle hints, on a UTC day: https://worldnewsapi.com/docs/top-news/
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
    // Judge the story by all its coverage: sports sites also cover major news
    const articles = news.filter((article) => !isSports(article) && !isPuzzleHelp(article));
    if (articles.length <= news.length / 2) return [];

    for (const article of articles) {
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
