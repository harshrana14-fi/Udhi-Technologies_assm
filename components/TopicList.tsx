import { Topic } from "@/lib/data";
import { sortByPriority } from "@/lib/utils";
import TopicCard from "./TopicCard";

export default function TopicList({ topics }: { topics: Topic[] }) {
  const ordered = sortByPriority(topics);

  return (
    <section aria-labelledby="topics-heading">
      <div className="flex items-baseline justify-between">
        <h2
          id="topics-heading"
          className="font-display text-lg font-medium text-ink sm:text-xl"
        >
          All topics
        </h2>
        <p className="font-mono text-xs text-inkmuted">
          sorted by what needs attention first
        </p>
      </div>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </ul>
    </section>
  );
}
