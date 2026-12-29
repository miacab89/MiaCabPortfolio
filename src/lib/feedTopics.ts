// Bluesky posts don't come with a topic, so we infer one from keywords.
// Pills appear in this order. Terms match whole words, with an optional
// plural "s"; a post goes to the topic with the most distinct matches.
const TOPIC_KEYWORDS = {
  Tech: [
    "python", "javascript", "typescript", "programming", "programmer", "coding", "code", "coder",
    "software", "developer", "dev", "web dev", "webdev", "open source", "github", "linux", "app",
    "ai", "llm", "chatgpt", "openai", "algorithm", "startup", "tech", "computer", "cybersecurity",
    "atproto", "bluesky", "blacksky", "api", "database", "kindle edition",
  ],
  "News & Politics": [
    "politics", "political", "politician", "election", "vote", "voter", "voting", "congress",
    "senate", "senator", "president", "governor", "mayor", "democrat", "republican", "gop",
    "trump", "supreme court", "scotus", "legislation", "policy", "protest", "immigration", "ice agent",
    "fascism", "fascist", "government", "tariff", "union",
    "democracy", "white house", "breaking news", "war", "war crime", "airstrike", "military", "bomb",
    "missile", "drone", "genocide", "ceasefire", "sanction", "activist", "civil society",
  ],
  "Arts & Culture": [
    "art", "artist", "artwork", "illustration", "drawing", "painting", "craft", "design",
    "photography", "book", "novel", "author", "poem", "poetry", "movie", "film", "cinema",
    "tv show", "netflix", "music", "song", "album", "concert", "singer", "rapper", "band",
    "museum", "theater", "awards show", "comic", "anime", "podcast", "logo", "artistic", "symphony",
  ],
  Gaming: [
    "gaming", "gamer", "video game", "videogame", "game dev", "gamedev", "indie game", "nintendo",
    "playstation", "ps5", "xbox", "steam deck", "twitch", "rpg", "ttrpg", "dnd", "d&d", "pokemon",
    "pokémon", "zelda", "minecraft", "warhammer",
  ],
  Sports: [
    "sport", "nba", "wnba", "nfl", "mlb", "nhl", "basketball", "football", "baseball", "soccer",
    "hockey", "tennis", "olympics", "playoff", "touchdown", "quarterback", "athlete", "world cup",
  ],
  Science: [
    "science", "scientist", "biology", "physics", "chemistry", "astronomy", "nasa", "climate",
    "researcher", "fossil", "telescope", "mineral", "crystal", "geology",
  ],
  Health: [
    "health", "healthcare", "medical", "medicine", "medication", "doctor", "hospital", "vaccine",
    "insulin", "diabetic", "diabetes", "glp1", "glp-1", "metabolic", "disease", "therapy",
    "mental health", "disability",
  ],
  "Pets & Animals": [
    "dog", "puppy", "puppies", "cat", "kitten", "kitty", "pet", "bird", "animal", "wildlife",
    "parrot", "veterinarian",
  ],
} as const;

export type Topic = keyof typeof TOPIC_KEYWORDS | "Other";

export const TOPICS = [...Object.keys(TOPIC_KEYWORDS), "Other"] as Topic[];

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const matchers = Object.entries(TOPIC_KEYWORDS).map(([topic, keywords]) => ({
  topic: topic as Topic,
  pattern: new RegExp(
    `(?<![\\p{L}\\p{N}])(${keywords.map(escapeRegExp).join("|")})s?(?![\\p{L}\\p{N}])`,
    "giu",
  ),
}));

export function classifyTopic(text: string): Topic {
  let best: Topic = "Other";
  let bestScore = 0;

  for (const { topic, pattern } of matchers) {
    const matches = new Set(Array.from(text.matchAll(pattern), (m) => m[1].toLowerCase()));
    if (matches.size > bestScore) {
      best = topic;
      bestScore = matches.size;
    }
  }

  return best;
}
