import { NewsFeedPanel } from "../components/NewsFeedPanel"
import { TopHeadlinesPanel } from "../components/TopHeadlinesPanel"
export const dynamic = "force-dynamic";

export default function FeedView () {
    return(
        <div className="flex w-full flex-wrap justify-center gap-8">
            <TopHeadlinesPanel/>
            <NewsFeedPanel/>
        </div>
    )
}