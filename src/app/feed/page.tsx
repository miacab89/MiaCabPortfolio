import { NewsFeedPanel } from "../components/NewsFeedPanel"
import { TopHeadlinesPanel } from "../components/TopHeadlinesPanel"
export const dynamic = "force-dynamic";

export default function FeedView () {
    return(
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
            <TopHeadlinesPanel/>
            <NewsFeedPanel/>
        </div>
    )
}