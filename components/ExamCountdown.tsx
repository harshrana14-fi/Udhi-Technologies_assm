import { Student } from "@/lib/data";
import { daysUntilExam } from "@/lib/utils";

function formatExamDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ExamCountdown({ student }: { student: Student }) {
  const days = daysUntilExam(student.examDate);

  return (
    <div className="flex flex-col gap-5 rounded-card border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-inkmuted">
          {student.examBoard} · {student.subject}
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold italic text-ink sm:text-3xl">
          {student.name}&rsquo;s progress
        </h1>
        <p className="mt-1 text-sm text-inkmuted">
          Exam day: {formatExamDate(student.examDate)}
        </p>
      </div>

      <div className="flex items-center gap-3 self-start rounded-card border-2 border-ink/10 bg-paper px-5 py-3 sm:flex-col sm:items-center sm:self-auto sm:text-center">
        <span className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          {days}
        </span>
        <span className="font-mono text-xs uppercase tracking-wider text-inkmuted">
          days to go
        </span>
      </div>
    </div>
  );
}
