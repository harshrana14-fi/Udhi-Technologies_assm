import { Topic } from "@/lib/data";
import { getStatus, relativeLastStudied } from "@/lib/utils";
import StatusBadge from "./StatusBadge";
import MasteryBar from "./MasteryBar";

function formatLastStudied(lastStudied: string): string {
  const [year, month, day] = lastStudied.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export default function TopicCard({ topic }: { topic: Topic }) {
  const status = getStatus(topic);
  const relative = relativeLastStudied(topic.lastStudied);

  return (
    <li className="rounded-card border border-line bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-base font-medium leading-snug text-ink sm:text-lg">
          {topic.name}
        </h3>
        <StatusBadge status={status} />
      </div>

      <div className="mt-3">
        <MasteryBar mastery={topic.mastery} status={status} />
      </div>

      <div className="mt-4 font-mono text-xs text-inkmuted">
        {status === "not-started" ? (
          <span className="block border-t border-line pt-3">Not attempted yet</span>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <span>
                <strong className="font-medium text-ink">{topic.mastery}%</strong>{" "}
                mastery
              </span>
              <span className="text-right">
                <strong className="font-medium text-ink">{topic.questionsAttempted}</strong>{" "}
                answered
              </span>
            </div>
            <div className="mt-3 space-y-1 border-t border-line pt-3">
              <div className="flex justify-between gap-3">
                <span>Studied</span>
                <strong className="font-medium text-ink">{relative}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span>Last studied</span>
                <strong className="whitespace-nowrap font-medium text-ink">
                  {formatLastStudied(topic.lastStudied!)}
                </strong>
              </div>
            </div>
          </>
        )}
      </div>
    </li>
  );
}
