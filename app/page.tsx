import { progressData } from "@/lib/data";
import ExamCountdown from "@/components/ExamCountdown";
import StatsOverview from "@/components/StatsOverview";
import FocusNext from "@/components/FocusNext";
import TopicList from "@/components/TopicList";

export default function Home() {
  const { student, topics } = progressData;

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-10">
      <ExamCountdown student={student} />
      <StatsOverview topics={topics} />
      <FocusNext topics={topics} />
      <TopicList topics={topics} />
    </main>
  );
}
