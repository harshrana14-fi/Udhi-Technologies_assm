import { TopicStatus } from "@/lib/utils";

const FILL: Record<TopicStatus, string> = {
  mastered: "bg-leaf",
  solid: "bg-leaf",
  "needs-work": "bg-amber",
  critical: "bg-clay",
  "not-started": "bg-slate",
};

export default function MasteryBar({
  mastery,
  status,
}: {
  mastery: number;
  status: TopicStatus;
}) {
  if (status === "not-started") {
    return (
      <div
        className="h-2 w-full rounded-full border border-dashed border-slate/50 bg-transparent"
        role="img"
        aria-label="Not started yet"
      />
    );
  }

  return (
    <div
      className="h-2 w-full rounded-full bg-line"
      role="progressbar"
      aria-valuenow={mastery}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full ${FILL[status]}`}
        style={{ width: `${mastery}%` }}
      />
    </div>
  );
}
