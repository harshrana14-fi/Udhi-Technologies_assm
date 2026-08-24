import { Topic } from "@/lib/data";
import { getStatus, relativeLastStudied, sortByPriority, TopicStatus } from "@/lib/utils";

const REASON: Record<TopicStatus, (topic: Topic) => string> = {
  critical: (t) =>
    `Lowest mastery on the list (${t.mastery}%)${
      t.lastStudied ? ` and it's been sitting since ${relativeLastStudied(t.lastStudied)?.toLowerCase()}` : ""
    }.`,
  "not-started": () => "Hasn't been opened yet — worth a first pass.",
  "needs-work": (t) => `On its way at ${t.mastery}%, but not exam-ready yet.`,
  solid: (t) => `Already solid at ${t.mastery}%.`,
  mastered: (t) => `Already mastered at ${t.mastery}%.`,
};

export default function FocusNext({ topics }: { topics: Topic[] }) {
  const picks = sortByPriority(topics)
    .filter((t) => getStatus(t) !== "mastered" && getStatus(t) !== "solid")
    .slice(0, 2);

  if (picks.length === 0) {
    return (
      <div className="rounded-card border border-leaf/30 bg-leaf-light p-5">
        <p className="font-display text-lg font-medium text-leaf">
          Every topic is solid or better.
        </p>
        <p className="mt-1 text-sm text-inkmuted">
          Nothing urgent — a light review of the weakest solid topic keeps things fresh.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-clay/25 bg-clay-light p-5">
      <p className="font- text-s tracking-wider text-clay">
        Focus Next :
      </p>
      <ul className="mt-2 space-y-2">
        {picks.map((topic) => {
          const status = getStatus(topic);
          return (
            <li key={topic.id}>
              <span className="font-display text-lg font-medium text-ink">
                {topic.name}
              </span>
              <span className="ml-2 text-sm text-inkmuted">
                {REASON[status](topic)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
