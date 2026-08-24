import { STATUS_LABEL, TopicStatus } from "@/lib/utils";

const STYLES: Record<TopicStatus, string> = {
  mastered: "bg-leaf text-white",
  solid: "bg-leaf-light text-leaf",
  "needs-work": "bg-amber-light text-amber",
  critical: "bg-clay-light text-clay",
  "not-started": "bg-slate-light text-slate",
};

export default function StatusBadge({ status }: { status: TopicStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-wide ${STYLES[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
