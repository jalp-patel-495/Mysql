import { CATEGORIES } from './categories.js';
import { topicsPart1 } from './topicsPart1.js';
import { topicsPart2 } from './topicsPart2.js';
import { topicsPart3 } from './topicsPart3.js';

export const ALL_TOPICS = [...topicsPart1, ...topicsPart2, ...topicsPart3].sort(
  (a, b) => a.number - b.number
);

export const TOPIC_BY_NUMBER = Object.fromEntries(
  ALL_TOPICS.map((topic) => [topic.number, topic])
);

export const TOPIC_BY_SLUG = Object.fromEntries(
  ALL_TOPICS.map((topic) => [topic.slug, topic])
);

// Ordered sequentially through categories for natural sidebar & Next/Prev reading flow
export const ORDERED_TOPICS = CATEGORIES.flatMap((cat) =>
  cat.topicNumbers.map((num) => TOPIC_BY_NUMBER[num]).filter(Boolean)
);

export function getTopicBySlug(slug) {
  return TOPIC_BY_SLUG[slug] || null;
}

export function getAdjacentTopics(slug) {
  const index = ORDERED_TOPICS.findIndex((t) => t.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ORDERED_TOPICS[index - 1] : null,
    next: index < ORDERED_TOPICS.length - 1 ? ORDERED_TOPICS[index + 1] : null,
  };
}
