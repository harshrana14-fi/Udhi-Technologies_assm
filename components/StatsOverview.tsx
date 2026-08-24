import { Topic } from "@/lib/data";
import { getStatus, overallMastery } from "@/lib/utils";

export default function StatsOverview({ topics }: { topics: Topic[] }) {
  const statuses = topics.map(getStatus);
  const stats = [
    { label: "Overall mastery", value: `${overallMastery(topics)}%` },
    {
      label: "Mastered",
      value: statuses.filter((s) => s === "mastered").length,
    },
    {
      label: "Needs attention",
      value: statuses.filter((s) => s === "critical" || s === "needs-work").length,
    },
    {
      label: "Not started",
      value: statuses.filter((s) => s === "not-started").length,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-card border border-line bg-card px-4 py-3"
        >
          <p className="font-display text-2xl font-semibold text-ink">
            {stat.value}
          </p>
          <p className="mt-0.5 text-xs text-inkmuted">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
