import Link from "next/link";
import StoryCard from "../components/StoryCard";
import { Story } from "../types/Story";

export default async function Page({ params }: PageProps) {
    const HN_API = 'https://hacker-news.firebaseio.com/v0';

    const fetchStory = async (id: number): Promise<Story> => {
        const res = await fetch(`${HN_API}/item/${id}.json`);
        return res.json();
    };

    const fetchTopStories = async (page: number, limit: number): Promise<Story[]> => {
        const res = await fetch(`${HN_API}/topstories.json`);
        const ids = await res.json();
        const start = (page - 1) * limit;
        const selectedIds = ids.slice(start, start + limit);

        const stories = await Promise.all(selectedIds.map(fetchStory));
        return stories.filter(Boolean);
    }

    const Page_Size = 10
    const resolvedParams = await params;
    const currentPage = Number(resolvedParams.page) || 1;
    const stories = await fetchTopStories(currentPage, Page_Size);

    return (<>
        {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
        ))}

        <div className="flex justify-between mt-8">
            {currentPage > 1 ? (
                <Link href={`/${currentPage - 1}`} className="text-blue-500">
                    ← Previous
                </Link>
            ) : <div />}

            <div>{currentPage}</div>

            <Link href={`/${currentPage + 1}`} className="text-blue-500">
                Next →
            </Link>
        </div>
    </>)
}




interface PageProps {
    params: Promise<{ page: string }>;
}