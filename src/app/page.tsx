import { NewsFeedPanel } from "./components/NewsFeedPanel";
import { TopHeadlinesPanel } from "./components/TopHeadlinesPanel";
export const dynamic = "force-dynamic";

// export const curiousmetadata = {
//   title: "curiousfeed",
//   description: "curiousfeed is a social media platform that allows users to share and discover interesting content from around the web.",
// };

// export const portfolometadata = {
//   title: "Mia's Portfolio",
//   description: "Mia's Portfolio is a personal website that showcases my work, skills, and experience as a software developer.",
// };


export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <TopHeadlinesPanel/>
      <NewsFeedPanel/>
    </div>
  );
}
