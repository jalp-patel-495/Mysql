export const topicsPart2 = [
  {
    number: 21,
    slug: 'mysql-select-distinct',
    title: 'MySQL SELECT DISTINCT',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Returns only different (non-duplicate) result rows.',
    whyUsed: 'Useful when you want a list of unique cities, departments, or categories.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT DISTINCT column_name
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Unique Cities',
        language: 'sql',
        code: `SELECT DISTINCT city
FROM Student;`,
      },
      {
        label: 'For multiple columns, DISTINCT applies to the combination of those columns',
        language: 'sql',
        code: `SELECT DISTINCT city, age
FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT DISTINCT city FROM Student; Output',
      columns: ['city'],
      rows: [['Ahmedabad'], ['Surat'], ['Vadodara']],
    },
    explanation: [
      { term: 'DISTINCT city', desc: 'Deduplicates repeated city values so each unique city appears only once.' },
      { term: 'DISTINCT city, age', desc: 'Evaluates uniqueness across the pair of (city, age) together.' },
    ],
    realWorldUse: 'Populates dropdown filter menus (e.g., distinct product categories, countries, or graduation years) in admin dashboards.',
  },
  {
    number: 22,
    slug: 'mysql-where',
    title: 'MySQL WHERE',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Filters rows using a condition.',
    whyUsed: 'Selects or changes only the records that match a requirement.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1, column2
FROM table_name
WHERE condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Filter Students by City',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city = 'Ahmedabad';`,
      },
      {
        label: 'Other examples',
        language: 'sql',
        code: `SELECT * FROM Student WHERE age > 18;
SELECT * FROM Student WHERE student_id = 1;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE city = 'Ahmedabad' Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'WHERE', desc: 'Evaluates each row against a boolean condition and keeps only matching rows.' },
      { term: "city = 'Ahmedabad'", desc: 'String literals are wrapped in single quotes.' },
      { term: 'age > 18', desc: 'Numeric comparisons do not use quotes.' },
    ],
    realWorldUse: 'Used in nearly every application query—fetching orders for a specific user_id, active subscriptions, or items under a budget.',
  },
  {
    number: 23,
    slug: 'mysql-order-by',
    title: 'MySQL ORDER BY',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Sorts result rows by one or more columns.',
    whyUsed: 'Displays data in ascending or descending order.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1, column2
FROM table_name
ORDER BY column_name ASC;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Sort Ascending & Descending',
        language: 'sql',
        code: `-- Lowest age first
SELECT * FROM Student
ORDER BY age ASC;

-- Highest age first
SELECT * FROM Student
ORDER BY age DESC;`,
      },
    ],
    notes: ['ASC is the default sort order.'],
    expectedOutput: {
      type: 'table',
      title: 'ORDER BY age DESC Output',
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [3, 'Amit', 22, 'Ahmedabad'],
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
      ],
    },
    explanation: [
      { term: 'ORDER BY age ASC', desc: 'Sorts rows from smallest to largest age (ASC is optional since it is the default).' },
      { term: 'ORDER BY age DESC', desc: 'Sorts rows in reverse order from largest to smallest.' },
    ],
    realWorldUse: 'Sorts product listings by price low-to-high, news feeds by newest first, and leaderboards by top score.',
  },
  {
    number: 24,
    slug: 'mysql-and',
    title: 'MySQL AND',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Combines conditions; all conditions must be true.',
    whyUsed: 'Filters rows that meet multiple requirements.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1
FROM table_name
WHERE condition1 AND condition2;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Filter by City AND Minimum Age',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city = 'Ahmedabad' AND age >= 18;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE city = 'Ahmedabad' AND age >= 18 Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'AND', desc: 'Logical operator requiring both left and right predicates to evaluate to TRUE.' },
      { term: 'Chaining', desc: 'You can chain multiple AND conditions to narrow results further.' },
    ],
    realWorldUse: 'Powers multi-facet search filters like "in-stock AND price <= 500 AND category = Electronics".',
  },
  {
    number: 25,
    slug: 'mysql-or',
    title: 'MySQL OR',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Combines conditions; at least one condition must be true.',
    whyUsed: 'Finds rows matching either of multiple requirements.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1
FROM table_name
WHERE condition1 OR condition2;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Filter Students from Ahmedabad OR Surat',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city = 'Ahmedabad' OR city = 'Surat';`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE city = 'Ahmedabad' OR city = 'Surat' Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'OR', desc: 'Includes a row if either condition1 or condition2 (or both) is TRUE.' },
      { term: 'Parentheses Tip', desc: 'When mixing AND with OR, wrap OR groups in parentheses because AND has higher precedence.' },
    ],
    realWorldUse: 'Finds users matching either an email or username at login, or tickets in "open" OR "pending" status.',
  },
  {
    number: 26,
    slug: 'mysql-not',
    title: 'MySQL NOT',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Reverses a condition.',
    whyUsed: 'Excludes rows that match a condition.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1
FROM table_name
WHERE NOT condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Exclude Ahmedabad Students',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE NOT city = 'Ahmedabad';`,
      },
      {
        label: 'You can also write',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city <> 'Ahmedabad';`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE NOT city = 'Ahmedabad' Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [[2, 'Rahul', 20, 'Surat']],
    },
    explanation: [
      { term: 'NOT', desc: 'Negates a boolean condition (TRUE becomes FALSE and vice versa).' },
      { term: '<> Operator', desc: 'Standard SQL not-equal operator equivalent to !=.' },
    ],
    realWorldUse: 'Excludes archived, deleted, or admin accounts from standard user reports and analytics.',
  },
  {
    number: 27,
    slug: 'mysql-insert-into',
    title: 'MySQL INSERT INTO',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Adds new rows to a table.',
    whyUsed: 'Stores new information in the database.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `INSERT INTO table_name (column1, column2)
VALUES (value1, value2);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Insert a Single Row',
        language: 'sql',
        code: `INSERT INTO Student (student_id, student_name, age, city)
VALUES (1, 'Jalp', 21, 'Ahmedabad');`,
      },
      {
        label: 'Insert multiple rows',
        language: 'sql',
        code: `INSERT INTO Student (student_id, student_name, age, city)
VALUES
(2, 'Rahul', 20, 'Surat'),
(3, 'Amit', 22, 'Ahmedabad');`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'Student Table After Inserts',
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'Column List', desc: 'Explicitly naming columns protects your query even if new columns are added later.' },
      { term: 'Multi-row VALUES', desc: 'Inserting multiple tuples in one statement is significantly faster than separate single-row inserts.' },
    ],
    realWorldUse: 'Creates new user signups, saves checkout orders, logs telemetry events, and seeds initial reference data.',
  },
  {
    number: 28,
    slug: 'mysql-null-values',
    title: 'MySQL NULL Values',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'NULL represents a missing or unknown value. It is not the same as zero or an empty string.',
    whyUsed: 'Represents information that has not been supplied or is not known.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE column_name IS NULL;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Check Missing vs Present Phone Numbers',
        language: 'sql',
        code: `-- Find students whose phone number is missing
SELECT *
FROM Student
WHERE phone IS NULL;

-- Find students whose phone number is present
SELECT *
FROM Student
WHERE phone IS NOT NULL;`,
      },
    ],
    notes: ['Do not use = NULL or <> NULL; use IS NULL and IS NOT NULL.'],
    expectedOutput: {
      type: 'table',
      title: 'WHERE phone IS NULL Output',
      columns: ['student_id', 'student_name', 'phone'],
      rows: [[3, 'Amit', 'NULL']],
    },
    explanation: [
      { term: 'IS NULL', desc: 'Matches rows where the column has no value (unknown/unset).' },
      { term: 'IS NOT NULL', desc: 'Matches rows where a value has been provided.' },
      { term: 'Why = NULL Fails', desc: 'In SQL three-valued logic, comparing anything with = NULL returns UNKNOWN (falsy), never TRUE.' },
    ],
    realWorldUse: 'Finds uncompleted onboarding profiles (profile_completed_at IS NULL) or active soft-deleted records (deleted_at IS NULL).',
  },
  {
    number: 29,
    slug: 'mysql-update',
    title: 'MySQL UPDATE',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Changes existing values in a table.',
    whyUsed: 'Corrects or updates stored information.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `UPDATE table_name
SET column_name = value
WHERE condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Update City for Student ID 1',
        language: 'sql',
        code: `UPDATE Student
SET city = 'Vadodara'
WHERE student_id = 1;`,
      },
    ],
    warnings: ['Important: Without WHERE, every row may be updated.'],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 1 row affected (0.01 sec) — Rows matched: 1  Changed: 1  Warnings: 0',
    },
    explanation: [
      { term: 'UPDATE Student', desc: 'Specifies the target table to modify.' },
      { term: "SET city = 'Vadodara'", desc: 'Defines the column(s) and new value(s) to assign.' },
      { term: 'WHERE student_id = 1', desc: 'Restricts the update to only the matching row(s).' },
    ],
    realWorldUse: 'Updates user profile settings, increments inventory counts, or transitions an order status from "paid" to "shipped".',
  },
  {
    number: 30,
    slug: 'mysql-delete',
    title: 'MySQL DELETE',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Removes rows from a table.',
    whyUsed: 'Deletes records that are no longer required.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `DELETE FROM table_name
WHERE condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Delete Student with ID 3',
        language: 'sql',
        code: `DELETE FROM Student
WHERE student_id = 3;`,
      },
    ],
    warnings: [
      'Important: Without WHERE, all rows are deleted, but the table structure remains.',
    ],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 1 row affected (0.01 sec) — Row with student_id = 3 removed.',
    },
    explanation: [
      { term: 'DELETE FROM Student', desc: 'Targets the Student table for row deletion.' },
      { term: 'WHERE student_id = 3', desc: 'Ensures only the intended record is deleted.' },
    ],
    realWorldUse: 'Removes items from a shopping cart, cancels expired tokens, or purges user data upon GDPR account deletion requests.',
  },
  {
    number: 31,
    slug: 'mysql-limit',
    title: 'MySQL LIMIT',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Restricts how many rows a query returns.',
    whyUsed: 'Useful for showing a small result or implementing pages of results.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column1
FROM table_name
LIMIT number_of_rows;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Top Rows & Pagination with OFFSET',
        language: 'sql',
        code: `-- Show only the first 5 rows
SELECT *
FROM Student
LIMIT 5;

-- Skip 5 rows and show the next 5
SELECT *
FROM Student
LIMIT 5 OFFSET 5;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'LIMIT 5 Output (First Page)',
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'LIMIT 5', desc: 'Caps the returned result set at a maximum of 5 rows.' },
      { term: 'OFFSET 5', desc: 'Skips the first 5 rows before starting to return rows (useful for page 2).' },
    ],
    realWorldUse: 'Essential for API pagination (?page=2&limit=20), "Top 10 products", and previewing huge tables safely.',
  },
  {
    number: 32,
    slug: 'mysql-aggregate-functions',
    title: 'MySQL Aggregate Functions',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Functions that calculate one result from multiple rows.',
    whyUsed: 'Summarise data, for example by counting students or calculating average marks.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT AGGREGATE_FUNCTION(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Count & Average Examples',
        language: 'sql',
        code: `SELECT COUNT(*) AS total_students
FROM Student;

SELECT AVG(age) AS average_age
FROM Student;`,
      },
    ],
    notes: [
      'Common aggregate functions include MIN(), MAX(), COUNT(), SUM(), and AVG().',
    ],
    expectedOutput: {
      type: 'table',
      title: 'Aggregate Summary Output',
      columns: ['total_students', 'average_age'],
      rows: [[3, '21.0000']],
    },
    explanation: [
      { term: 'COUNT(*)', desc: 'Collapses multiple rows into a single total count.' },
      { term: 'AVG(age)', desc: 'Computes the arithmetic mean across all non-NULL ages.' },
      { term: 'AS alias', desc: 'Gives the computed summary column a readable output heading.' },
    ],
    realWorldUse: 'Drives KPI cards on executive dashboards—total revenue, active user count, average order value, and min/max response times.',
  },
  {
    number: 33,
    slug: 'mysql-min',
    title: 'MySQL MIN()',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Returns the smallest non-NULL value.',
    whyUsed: 'Finds the lowest price, age, mark, or other value.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT MIN(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Find Minimum Student Age',
        language: 'sql',
        code: `SELECT MIN(age) AS minimum_age
FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT MIN(age) AS minimum_age Output',
      columns: ['minimum_age'],
      rows: [[20]],
    },
    explanation: [
      { term: 'MIN(age)', desc: 'Scans the age column, ignores NULLs, and returns the lowest value.' },
      { term: 'Works on Dates & Text', desc: 'MIN() also finds the earliest date or alphabetically first string.' },
    ],
    realWorldUse: 'Displays "Starting from $19" pricing badges on category pages or finds a customer\'s first purchase date.',
  },
  {
    number: 34,
    slug: 'mysql-max',
    title: 'MySQL MAX()',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Returns the largest non-NULL value.',
    whyUsed: 'Finds the highest price, age, mark, or other value.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT MAX(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Find Maximum Student Age',
        language: 'sql',
        code: `SELECT MAX(age) AS maximum_age
FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT MAX(age) AS maximum_age Output',
      columns: ['maximum_age'],
      rows: [[22]],
    },
    explanation: [
      { term: 'MAX(age)', desc: 'Evaluates all non-NULL values and returns the highest value.' },
      { term: 'AS maximum_age', desc: 'Names the output column cleanly.' },
    ],
    realWorldUse: 'Finds the highest exam score, latest login timestamp, or peak daily transaction value.',
  },
  {
    number: 35,
    slug: 'mysql-count',
    title: 'MySQL COUNT()',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Counts rows or non-NULL values.',
    whyUsed: 'Finds how many records or filled values are present.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT COUNT(*)
FROM table_name;

SELECT COUNT(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Count All Rows vs Non-NULL Column Values',
        language: 'sql',
        code: `-- Counts all rows
SELECT COUNT(*) AS total_students
FROM Student;

-- Counts only rows where phone is not NULL
SELECT COUNT(phone) AS students_with_phone
FROM Student;`,
      },
    ],
    notes: [
      'COUNT(*) counts rows; COUNT(column_name) ignores NULL values in that column.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'COUNT Comparison Output',
      columns: ['total_students', 'students_with_phone'],
      rows: [[3, 2]],
    },
    explanation: [
      { term: 'COUNT(*)', desc: 'Counts every row returned by the FROM/WHERE clauses, even if some columns are NULL.' },
      { term: 'COUNT(phone)', desc: 'Counts only rows where phone IS NOT NULL.' },
    ],
    realWorldUse: 'Calculates pagination total counts ("Showing 1–20 of 1,450 results") and measures data completeness.',
  },
  {
    number: 36,
    slug: 'mysql-sum',
    title: 'MySQL SUM()',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Adds numeric values in a column.',
    whyUsed: 'Calculates totals such as total marks, sales, or payments.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT SUM(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Calculate Total Marks',
        language: 'sql',
        code: `SELECT SUM(marks) AS total_marks
FROM StudentMarks;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT SUM(marks) AS total_marks Output',
      columns: ['total_marks'],
      rows: [[255]],
    },
    explanation: [
      { term: 'SUM(marks)', desc: 'Adds up all non-NULL numeric values in the marks column.' },
      { term: 'NULL Handling', desc: 'NULL values are ignored; if all rows are NULL, SUM() returns NULL.' },
    ],
    realWorldUse: 'Computes monthly revenue totals, shopping cart subtotals, total hours logged, and inventory quantities.',
  },
  {
    number: 37,
    slug: 'mysql-avg',
    title: 'MySQL AVG()',
    categoryId: 'aggregate-functions',
    difficulty: 'Beginner',
    whatIsIt: 'Calculates the average of non-NULL numeric values.',
    whyUsed: 'Finds average marks, price, age, or salary.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT AVG(column_name)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Calculate Average Marks',
        language: 'sql',
        code: `SELECT AVG(marks) AS average_marks
FROM StudentMarks;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT AVG(marks) AS average_marks Output',
      columns: ['average_marks'],
      rows: [['85.0000']],
    },
    explanation: [
      { term: 'AVG(marks)', desc: 'Divides SUM(marks) by COUNT(marks), skipping NULL entries.' },
      { term: 'ROUND Tip', desc: 'Combine with ROUND(AVG(marks), 2) to format decimals cleanly.' },
    ],
    realWorldUse: 'Computes average star ratings on product reviews, average delivery times, and class exam averages.',
  },
  {
    number: 38,
    slug: 'mysql-like',
    title: 'MySQL LIKE',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Searches text using a pattern.',
    whyUsed: 'Finds values that begin with, end with, or contain certain characters.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE column_name LIKE pattern;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Prefix, Suffix, and Substring Pattern Matching',
        language: 'sql',
        code: `-- Names starting with J
SELECT * FROM Student
WHERE student_name LIKE 'J%';

-- Names ending with l
SELECT * FROM Student
WHERE student_name LIKE '%l';

-- Names containing alp
SELECT * FROM Student
WHERE student_name LIKE '%alp%';`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE student_name LIKE '%alp%' Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [[1, 'Jalp', 21, 'Ahmedabad']],
    },
    explanation: [
      { term: "'J%'", desc: 'Matches strings starting with J followed by any number of characters.' },
      { term: "'%l'", desc: 'Matches strings ending with l.' },
      { term: "'%alp%'", desc: 'Matches strings containing "alp" anywhere inside.' },
    ],
    realWorldUse: 'Implements autocomplete search bars, email domain filtering (%@gmail.com), and partial SKU lookups.',
  },
  {
    number: 39,
    slug: 'mysql-wildcards',
    title: 'MySQL Wildcards',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Special characters used with LIKE to match text patterns.',
    whyUsed: 'Makes text searches more flexible.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE column_name LIKE pattern;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Using % and _ Wildcards',
        language: 'sql',
        code: `-- % means zero or more characters
SELECT * FROM Student
WHERE student_name LIKE 'Ja%';

-- _ means exactly one character
SELECT * FROM Student
WHERE student_name LIKE 'J_lp';`,
      },
    ],
    notes: [
      'Common MySQL LIKE patterns: % — zero or more characters. _ — exactly one character.',
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE student_name LIKE 'J_lp' Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [[1, 'Jalp', 21, 'Ahmedabad']],
    },
    explanation: [
      { term: '%', desc: 'Matches zero, one, or many characters.' },
      { term: '_', desc: 'Matches exactly one single character at that position.' },
    ],
    realWorldUse: 'Matches fixed-format codes (e.g., LIKE "INV-2026-____") or flexible partial names in directory lookups.',
  },
  {
    number: 40,
    slug: 'mysql-in',
    title: 'MySQL IN',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Checks whether a value matches any value in a list or subquery.',
    whyUsed: 'Shortens a set of OR conditions.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE column_name IN (value1, value2, value3);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Match Listed Cities',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city IN ('Ahmedabad', 'Surat', 'Vadodara');`,
      },
      {
        label: 'Exclude the listed values',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE city NOT IN ('Ahmedabad', 'Surat');`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: "WHERE city IN ('Ahmedabad', 'Surat', 'Vadodara') Output",
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'IN (...)', desc: "Cleaner shorthand for city = 'Ahmedabad' OR city = 'Surat' OR city = 'Vadodara'." },
      { term: 'NOT IN (...)', desc: 'Excludes any row whose city matches a value in the list.' },
    ],
    realWorldUse: 'Filters records by multi-select UI checkboxes (e.g. status IN ("paid", "shipped", "delivered")) or batch ID lookups.',
  },
];
