export const CATEGORIES = [
  {
    id: 'database-fundamentals',
    name: 'Database Fundamentals',
    description: 'Create, inspect, alter, and manage databases and table structures from scratch.',
    icon: 'Database',
    topicNumbers: [19, 1, 2, 3, 4, 5],
  },
  {
    id: 'constraints',
    name: 'Constraints',
    description: 'Enforce data integrity with NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT, and AUTO_INCREMENT.',
    icon: 'ShieldCheck',
    topicNumbers: [6, 7, 8, 9, 10, 11, 12, 14],
  },
  {
    id: 'basic-sql-queries',
    name: 'Basic SQL Queries',
    description: 'Read, sort, insert, update, delete, paginate, alias, and document records cleanly.',
    icon: 'Terminal',
    topicNumbers: [20, 21, 23, 27, 29, 30, 31, 42, 60],
  },
  {
    id: 'aggregate-functions',
    name: 'Aggregate Functions',
    description: 'Summarize datasets with COUNT, SUM, AVG, MIN, MAX, GROUP BY, and HAVING.',
    icon: 'BarChart3',
    topicNumbers: [32, 33, 34, 35, 36, 37, 51, 52],
  },
  {
    id: 'filtering-operators',
    name: 'Filtering & Operators',
    description: 'Filter rows precisely using WHERE, AND, OR, NOT, NULL checks, LIKE, wildcards, IN, BETWEEN, and operators.',
    icon: 'Filter',
    topicNumbers: [22, 24, 25, 26, 28, 38, 39, 40, 41, 61],
  },
  {
    id: 'joins-relationships',
    name: 'Joins & Relationships',
    description: 'Combine rows across normalized tables with INNER, LEFT, RIGHT, CROSS, Self Joins, UNION, and UNION ALL.',
    icon: 'GitMerge',
    topicNumbers: [43, 44, 45, 46, 47, 48, 49, 50],
  },
  {
    id: 'advanced-sql',
    name: 'Advanced SQL',
    description: 'Write expressive queries using EXISTS, ANY, ALL, INSERT INTO SELECT, CASE, and NULL handling functions.',
    icon: 'Sparkles',
    topicNumbers: [53, 54, 55, 56, 57, 58],
  },
  {
    id: 'database-development',
    name: 'Database Development',
    description: 'Optimize and secure databases with indexes, dates, views, stored procedures, prepared statements, and SQL injection defense.',
    icon: 'Code2',
    topicNumbers: [13, 15, 16, 17, 18, 59],
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.id, cat])
);
