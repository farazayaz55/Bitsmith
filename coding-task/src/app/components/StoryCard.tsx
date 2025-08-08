import { Story } from '../types/Story';

export default function StoryCard({ story }: { story: Story }) {
  return (
    <div className="border-b py-4">
      <a href={story.url} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-blue-600 hover:underline">
        {story.title}
      </a>
      <p className="text-sm text-gray-500">by {story.by}</p>
    </div>
  );
}