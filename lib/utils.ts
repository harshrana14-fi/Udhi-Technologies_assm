import { Topic } from "./data";

export type TopicStatus =
  | "not-started"
  | "critical"
  | "needs-work"
  | "solid"
  | "mastered";

/**
 * Mastery bands. Chosen to separate "actively failing" (critical) from
 * "on the way but not exam-ready" (needs-work) from "would pass today" (solid/mastered).
 * Not-started is its own status, never a 0% mastery topic.
 */
export function getStatus(topic: Topic): TopicStatus {
  if (topic.questionsAttempted === 0 && topic.lastStudied === null) {
    return "not-started";
  }
  if (topic.mastery < 40) return "critical";
  if (topic.mastery < 70) return "needs-work";
  if (topic.mastery < 85) return "solid";
  return "mastered";
}

export const STATUS_LABEL: Record<TopicStatus, string> = {
  "not-started": "Not started",
  critical: "Critical",
  "needs-work": "Needs work",
  solid: "Solid",
  mastered: "Mastered",
};

/**
 * How many whole days between two dates (UTC-safe, ignores time of day).
 */
function daysBetween(a: Date, b: Date): number {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / MS_PER_DAY);
}

export function daysUntilExam(examDate: string, today: Date = new Date()): number {
  return daysBetween(today, new Date(examDate));
}

/**
 * Human relative-time string for lastStudied, e.g. "3 days ago", "2 weeks ago".
 * Returns null for topics that have never been studied so callers can render
 * a dedicated "not started" state instead.
 */
export function relativeLastStudied(
  lastStudied: string | null,
  today: Date = new Date()
): string | null {
  if (!lastStudied) return null;
  const diff = daysBetween(new Date(lastStudied), today);
  if (diff <= 0) return "Today";
  if (diff === 1) return "1 day ago";
  if (diff < 14) return `${diff} days ago`;
  const weeks = Math.floor(diff / 7);
  if (diff < 60) return `${weeks} week${weeks > 1 ? "s" : ""} ago`;
  const months = Math.floor(diff / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}

/**
 * Priority order for "what to work on next":
 * 1. Critical topics (already struggling) — knowledge decays, these lose more the longer they sit.
 * 2. Not-started topics — no foothold at all yet.
 * 3. Needs-work topics — closer to solid, less urgent than the above.
 * 4. Solid, then mastered.
 * Ties within a tier break on staleness: whichever was studied longest ago goes first.
 */
const TIER_ORDER: Record<TopicStatus, number> = {
  critical: 0,
  "not-started": 1,
  "needs-work": 2,
  solid: 3,
  mastered: 4,
};

export function priorityScore(topic: Topic, today: Date = new Date()): number {
  const status = getStatus(topic);
  const staleness = topic.lastStudied ? daysBetween(new Date(topic.lastStudied), today) : 9999;
  // Lower score = higher priority. Tier dominates; staleness (negated) breaks ties within a tier.
  return TIER_ORDER[status] * 100000 - staleness;
}

export function sortByPriority(topics: Topic[], today: Date = new Date()): Topic[] {
  return [...topics].sort((a, b) => priorityScore(a, today) - priorityScore(b, today));
}

export function overallMastery(topics: Topic[]): number {
  const started = topics.filter((t) => !(t.questionsAttempted === 0 && t.lastStudied === null));
  if (started.length === 0) return 0;
  const sum = started.reduce((acc, t) => acc + t.mastery, 0);
  return Math.round(sum / started.length);
}
