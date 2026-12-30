export const topicsPart3 = [
  {
    number: 41,
    slug: 'mysql-between',
    title: 'MySQL BETWEEN',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Checks whether a value is within an inclusive range.',
    whyUsed: 'Filters values between a lower and upper limit.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE column_name BETWEEN start_value AND end_value;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Filter Students Aged 18 to 25',
        language: 'sql',
        code: `SELECT *
FROM Student
WHERE age BETWEEN 18 AND 25;`,
      },
    ],
    notes: ['Both endpoints (18 and 25) are included.'],
    expectedOutput: {
      type: 'table',
      title: 'WHERE age BETWEEN 18 AND 25 Output',
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
        [3, 'Amit', 22, 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'BETWEEN 18 AND 25', desc: 'Equivalent to age >= 18 AND age <= 25 (inclusive on both ends).' },
      { term: 'NOT BETWEEN', desc: 'Selects values strictly outside the given range.' },
    ],
    realWorldUse: 'Filters price sliders (price BETWEEN 500 AND 2000) and monthly report date ranges (created_at BETWEEN "2026-01-01" AND "2026-01-31").',
  },
  {
    number: 42,
    slug: 'mysql-aliases',
    title: 'MySQL Aliases',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Gives a temporary name to a column or table in a query.',
    whyUsed: 'Makes query output easier to read and can make joins shorter.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name AS alias_name
FROM table_name AS table_alias;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Column & Table Aliases',
        language: 'sql',
        code: `SELECT student_name AS Name, age AS StudentAge
FROM Student;

SELECT s.student_name
FROM Student AS s;`,
      },
    ],
    notes: ['AS is optional in many alias expressions.'],
    expectedOutput: {
      type: 'table',
      title: 'SELECT student_name AS Name, age AS StudentAge Output',
      columns: ['Name', 'StudentAge'],
      rows: [
        ['Jalp', 21],
        ['Rahul', 20],
        ['Amit', 22],
      ],
    },
    explanation: [
      { term: 'student_name AS Name', desc: 'Renames the output column header only for this query result.' },
      { term: 'Student AS s', desc: 'Shortens table references in joins and qualified column names (s.student_name).' },
    ],
    realWorldUse: 'Formats clean JSON/CSV export headers and keeps multi-table JOIN queries concise and readable.',
  },
  {
    number: 43,
    slug: 'mysql-joins',
    title: 'MySQL JOINS',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Combines related rows from two or more tables.',
    whyUsed: 'Retrieves related information stored in separate tables.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1
JOIN table2
ON table1.common_column = table2.common_column;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Join Student and Department',
        language: 'sql',
        code: `SELECT Student.student_name, Department.department_name
FROM Student
INNER JOIN Department
ON Student.department_id = Department.department_id;`,
      },
    ],
    notes: ['The exact rows returned depend on the type of JOIN.'],
    expectedOutput: {
      type: 'table',
      title: 'Student & Department Joined Output',
      columns: ['student_name', 'department_name'],
      rows: [
        ['Jalp', 'Computer Science'],
        ['Rahul', 'Information Tech'],
      ],
    },
    explanation: [
      { term: 'JOIN / INNER JOIN', desc: 'Pairs rows across two tables wherever the ON condition evaluates to TRUE.' },
      { term: 'ON clause', desc: 'Specifies the linking key between Student and Department (usually FK = PK).' },
    ],
    realWorldUse: 'Core of normalized relational databases—joining orders with customers, students with courses, or invoices with line items.',
  },
  {
    number: 44,
    slug: 'mysql-inner-join',
    title: 'MySQL INNER JOIN',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Returns rows that have matching values in both tables.',
    whyUsed: 'Shows only records with a match on each side.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1
INNER JOIN table2
ON table1.common_column = table2.common_column;`,
      },
    ],
    exampleQueries: [
      {
        label: 'INNER JOIN with Table Aliases',
        language: 'sql',
        code: `SELECT s.student_name, d.department_name
FROM Student AS s
INNER JOIN Department AS d
ON s.department_id = d.department_id;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'INNER JOIN Output',
      columns: ['student_name', 'department_name'],
      rows: [
        ['Jalp', 'Computer Science'],
        ['Rahul', 'Information Tech'],
      ],
    },
    explanation: [
      { term: 'INNER JOIN', desc: 'Excludes students without a department and departments without students.' },
      { term: 's & d aliases', desc: 'Qualify ambiguous column names clearly and concisely.' },
    ],
    realWorldUse: 'Lists active enrollments, completed order payments, or employees assigned to verified departments.',
  },
  {
    number: 45,
    slug: 'mysql-left-join',
    title: 'MySQL LEFT JOIN',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Returns every row from the left table and matching rows from the right table.',
    whyUsed: 'Keeps all left-table records, even when there is no match.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1
LEFT JOIN table2
ON table1.common_column = table2.common_column;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Keep All Students Including Unassigned Ones',
        language: 'sql',
        code: `SELECT s.student_name, d.department_name
FROM Student AS s
LEFT JOIN Department AS d
ON s.department_id = d.department_id;`,
      },
    ],
    notes: ['When no department matches, the department columns are NULL.'],
    expectedOutput: {
      type: 'table',
      title: 'LEFT JOIN Output',
      columns: ['student_name', 'department_name'],
      rows: [
        ['Jalp', 'Computer Science'],
        ['Rahul', 'Information Tech'],
        ['Amit', 'NULL'],
      ],
    },
    explanation: [
      { term: 'LEFT JOIN', desc: 'Preserves every row from Student (the left table).' },
      { term: 'Unmatched Rows', desc: 'If Amit has department_id = NULL, he still appears with department_name = NULL.' },
    ],
    realWorldUse: 'Shows all customers alongside their order counts (including customers with zero orders) or finds unmatched records using WHERE d.department_id IS NULL.',
  },
  {
    number: 46,
    slug: 'mysql-right-join',
    title: 'MySQL RIGHT JOIN',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Returns every row from the right table and matching rows from the left table.',
    whyUsed: 'Keeps all right-table records, even when there is no match.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1
RIGHT JOIN table2
ON table1.common_column = table2.common_column;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Keep All Departments Including Empty Ones',
        language: 'sql',
        code: `SELECT s.student_name, d.department_name
FROM Student AS s
RIGHT JOIN Department AS d
ON s.department_id = d.department_id;`,
      },
    ],
    notes: ['When no student matches, the student columns are NULL.'],
    expectedOutput: {
      type: 'table',
      title: 'RIGHT JOIN Output',
      columns: ['student_name', 'department_name'],
      rows: [
        ['Jalp', 'Computer Science'],
        ['Rahul', 'Information Tech'],
        ['NULL', 'Mechanical'],
      ],
    },
    explanation: [
      { term: 'RIGHT JOIN', desc: 'Preserves every row from Department (the right table).' },
      { term: 'Unmatched Rows', desc: 'Departments with no enrolled students appear with student_name = NULL.' },
    ],
    realWorldUse: 'Lists all master catalog categories or departments—even newly created ones with zero assigned records yet.',
  },
  {
    number: 47,
    slug: 'mysql-cross-join',
    title: 'MySQL CROSS JOIN',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Returns every possible combination of rows from both tables (Cartesian product).',
    whyUsed: 'Useful when every combination is required.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1
CROSS JOIN table2;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Every Student & Course Combination',
        language: 'sql',
        code: `SELECT s.student_name, c.course_name
FROM Student AS s
CROSS JOIN Course AS c;`,
      },
    ],
    notes: [
      'If the first table has 3 rows and the second has 4, the result has 12 combinations.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'CROSS JOIN Output (Sample)',
      columns: ['student_name', 'course_name'],
      rows: [
        ['Jalp', 'Python'],
        ['Jalp', 'Web Development'],
        ['Rahul', 'Python'],
        ['Rahul', 'Web Development'],
      ],
    },
    explanation: [
      { term: 'CROSS JOIN', desc: 'Requires no ON condition; multiplies every row of table1 with every row of table2.' },
      { term: 'Row Count', desc: 'Total rows = rows(table1) × rows(table2).' },
    ],
    realWorldUse: 'Generates product variant matrices (all sizes × all colors), pricing tier grids, or complete student-by-exam attendance sheets.',
  },
  {
    number: 48,
    slug: 'mysql-self-join',
    title: 'MySQL Self Join',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Joins a table to itself using different aliases.',
    whyUsed: 'Useful for relationships within one table, such as employees and their managers.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT a.column_name, b.column_name
FROM table_name AS a
JOIN table_name AS b
ON a.related_column = b.key_column;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Match Employees with Their Managers',
        language: 'sql',
        code: `-- Example Employee table has employee_id, employee_name, manager_id
SELECT e.employee_name AS Employee,
       m.employee_name AS Manager
FROM Employee AS e
LEFT JOIN Employee AS m
ON e.manager_id = m.employee_id;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'Self Join Output',
      columns: ['Employee', 'Manager'],
      rows: [
        ['Jalp', 'NULL'],
        ['Rahul', 'Jalp'],
        ['Amit', 'Jalp'],
      ],
    },
    explanation: [
      { term: 'Employee AS e & Employee AS m', desc: 'Creates two logical references to the same table.' },
      { term: 'LEFT JOIN', desc: 'Keeps top-level managers whose manager_id is NULL in the output.' },
    ],
    realWorldUse: 'Models org charts (employee → manager), nested category trees (subcategory → parent category), and referral chains.',
  },
  {
    number: 49,
    slug: 'mysql-union',
    title: 'MySQL UNION',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Combines the results of two or more SELECT queries and removes duplicate result rows.',
    whyUsed: 'Combines similar data from multiple tables or queries without repeating duplicates.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name FROM table1
UNION
SELECT column_name FROM table2;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Combine Cities Without Duplicates',
        language: 'sql',
        code: `SELECT city FROM CurrentStudents
UNION
SELECT city FROM FormerStudents;`,
      },
    ],
    notes: [
      'Each SELECT must return the same number of columns, with compatible data types.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'UNION Output (Unique Cities)',
      columns: ['city'],
      rows: [['Ahmedabad'], ['Surat'], ['Rajkot']],
    },
    explanation: [
      { term: 'UNION', desc: 'Stacks results vertically and runs a DISTINCT pass to remove duplicate rows.' },
      { term: 'Column Alignment', desc: 'Every SELECT in a UNION must match in column count and compatible types.' },
    ],
    realWorldUse: 'Merges unique email lists from active subscribers and past event attendees into one deduplicated campaign list.',
  },
  {
    number: 50,
    slug: 'mysql-union-all',
    title: 'MySQL UNION ALL',
    categoryId: 'joins-relationships',
    difficulty: 'Intermediate',
    whatIsIt: 'Combines SELECT results and keeps duplicate rows.',
    whyUsed: 'Useful when every result row should be retained.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name FROM table1
UNION ALL
SELECT column_name FROM table2;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Combine Cities Retaining All Rows',
        language: 'sql',
        code: `SELECT city FROM CurrentStudents
UNION ALL
SELECT city FROM FormerStudents;`,
      },
    ],
    notes: ['Unlike UNION, UNION ALL does not remove duplicates.'],
    expectedOutput: {
      type: 'table',
      title: 'UNION ALL Output (Includes Duplicates)',
      columns: ['city'],
      rows: [['Ahmedabad'], ['Surat'], ['Ahmedabad'], ['Rajkot']],
    },
    explanation: [
      { term: 'UNION ALL', desc: 'Appends rows directly without sorting or deduplicating, making it faster than UNION.' },
    ],
    realWorldUse: 'Combines partitioned/archived monthly transaction logs or audit tables where every event row must be preserved.',
  },
  {
    number: 51,
    slug: 'mysql-group-by',
    title: 'MySQL GROUP BY',
    categoryId: 'aggregate-functions',
    difficulty: 'Intermediate',
    whatIsIt: 'Groups rows that have the same value in selected columns.',
    whyUsed: 'Commonly used with aggregate functions to calculate totals or counts per group.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name, AGGREGATE_FUNCTION(other_column)
FROM table_name
GROUP BY column_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Count Students Per City',
        language: 'sql',
        code: `SELECT city, COUNT(*) AS total_students
FROM Student
GROUP BY city;`,
      },
    ],
    notes: ['This counts students in each city.'],
    expectedOutput: {
      type: 'table',
      title: 'GROUP BY city Output',
      columns: ['city', 'total_students'],
      rows: [
        ['Ahmedabad', 2],
        ['Surat', 1],
      ],
    },
    explanation: [
      { term: 'GROUP BY city', desc: 'Buckets rows sharing the same city value into one summary row per city.' },
      { term: 'COUNT(*)', desc: 'Runs independently inside each city bucket.' },
    ],
    realWorldUse: 'Generates sales per category, daily signup counts, or average scores per department.',
  },
  {
    number: 52,
    slug: 'mysql-having',
    title: 'MySQL HAVING',
    categoryId: 'aggregate-functions',
    difficulty: 'Intermediate',
    whatIsIt: 'Filters groups after GROUP BY.',
    whyUsed: 'Filters aggregate results, such as groups with more than five records.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name, AGGREGATE_FUNCTION(other_column)
FROM table_name
GROUP BY column_name
HAVING aggregate_condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Cities with More Than 2 Students',
        language: 'sql',
        code: `SELECT city, COUNT(*) AS total_students
FROM Student
GROUP BY city
HAVING COUNT(*) > 2;`,
      },
    ],
    notes: [
      'WHERE filters rows before grouping; HAVING filters groups after grouping.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'HAVING COUNT(*) > 2 Output',
      columns: ['city', 'total_students'],
      rows: [['Ahmedabad', 4]],
    },
    explanation: [
      { term: 'WHERE vs HAVING', desc: 'WHERE runs before GROUP BY on individual rows; HAVING runs after GROUP BY on aggregated groups.' },
      { term: 'HAVING COUNT(*) > 2', desc: 'Drops any city group whose student count is 2 or fewer.' },
    ],
    realWorldUse: 'Identifies duplicate email accounts (HAVING COUNT(*) > 1), high-value VIP customers (HAVING SUM(total) > 10000), or popular courses.',
  },
  {
    number: 53,
    slug: 'mysql-exists',
    title: 'MySQL EXISTS',
    categoryId: 'advanced-sql',
    difficulty: 'Advanced',
    whatIsIt: 'Tests whether a subquery returns at least one row.',
    whyUsed: 'Filters records based on whether related records exist.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table1 AS a
WHERE EXISTS (
    SELECT 1
    FROM table2 AS b
    WHERE b.common_column = a.common_column
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Departments Having at Least One Employee',
        language: 'sql',
        code: `SELECT d.department_id, d.department_name
FROM Department AS d
WHERE EXISTS (
    SELECT 1
    FROM Employee AS e
    WHERE e.department_id = d.department_id
);`,
      },
    ],
    notes: ['This returns departments that have at least one employee.'],
    expectedOutput: {
      type: 'table',
      title: 'WHERE EXISTS Output',
      columns: ['department_id', 'department_name'],
      rows: [
        [1, 'IT'],
        [2, 'Computer Science'],
      ],
    },
    explanation: [
      { term: 'Correlated Subquery', desc: 'References d.department_id from the outer query inside the subquery.' },
      { term: 'Short-Circuiting', desc: 'EXISTS stops scanning as soon as it finds the first matching employee row.' },
    ],
    realWorldUse: 'Efficiently checks permissions, finds customers who have placed at least one order, or detects orphan/unused records with NOT EXISTS.',
  },
  {
    number: 54,
    slug: 'mysql-any',
    title: 'MySQL ANY',
    categoryId: 'advanced-sql',
    difficulty: 'Advanced',
    whatIsIt: 'Compares a value with values returned by a subquery; the comparison is true if it is true for at least one returned value.',
    whyUsed: 'Compares a record against a set of values.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table_name
WHERE column_name comparison_operator ANY (
    SELECT column_name
    FROM another_table
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Products Priced Higher Than Any Stationery Item',
        language: 'sql',
        code: `SELECT product_name, price
FROM Product
WHERE price > ANY (
    SELECT price
    FROM Product
    WHERE category = 'Stationery'
);`,
      },
    ],
    notes: [
      'This finds products whose price is greater than at least one price in the Stationery category.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'price > ANY (...) Output',
      columns: ['product_name', 'price'],
      rows: [
        ['Keyboard', '799.00'],
        ['Notebook', '120.00'],
      ],
    },
    explanation: [
      { term: '> ANY (...)', desc: 'True as long as price is greater than the minimum value returned by the subquery.' },
      { term: '= ANY (...)', desc: 'Behaves equivalently to the IN operator.' },
    ],
    realWorldUse: 'Compares product prices, salaries, or scores against dynamic threshold sets returned by subqueries.',
  },
  {
    number: 55,
    slug: 'mysql-all',
    title: 'MySQL ALL',
    categoryId: 'advanced-sql',
    difficulty: 'Advanced',
    whatIsIt: 'Compares a value with every value returned by a subquery.',
    whyUsed: 'Checks whether a value meets a condition against the entire returned set.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT columns
FROM table_name
WHERE column_name comparison_operator ALL (
    SELECT column_name
    FROM another_table
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Products Priced Higher Than All Stationery Items',
        language: 'sql',
        code: `SELECT product_name, price
FROM Product
WHERE price > ALL (
    SELECT price
    FROM Product
    WHERE category = 'Stationery'
);`,
      },
    ],
    notes: [
      'This finds products whose price is greater than every price in the Stationery category.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'price > ALL (...) Output',
      columns: ['product_name', 'price'],
      rows: [['Keyboard', '799.00']],
    },
    explanation: [
      { term: '> ALL (...)', desc: 'True only if price exceeds the maximum value returned by the subquery.' },
      { term: 'Empty Subquery', desc: 'If the subquery returns zero rows, ALL evaluates to TRUE.' },
    ],
    realWorldUse: 'Finds products more expensive than every item in a benchmark tier, or students beating all scores in another cohort.',
  },
  {
    number: 56,
    slug: 'mysql-insert-into-select',
    title: 'MySQL INSERT INTO SELECT',
    categoryId: 'advanced-sql',
    difficulty: 'Intermediate',
    whatIsIt: 'Copies rows returned by a SELECT query into an existing table.',
    whyUsed: 'Moves or copies selected data between tables.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `INSERT INTO destination_table (column1, column2)
SELECT column1, column2
FROM source_table
WHERE condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Archive Former Students',
        language: 'sql',
        code: `INSERT INTO FormerStudents (student_id, student_name)
SELECT student_id, student_name
FROM Student
WHERE status = 'Former';`,
      },
    ],
    notes: [
      'The destination table must already exist, and the selected values must match its target columns.',
    ],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 2 rows affected (0.01 sec) — Records: 2  Duplicates: 0  Warnings: 0',
    },
    explanation: [
      { term: 'INSERT INTO FormerStudents', desc: 'Targets an existing archive table.' },
      { term: 'SELECT ... FROM Student', desc: 'Supplies the exact matching columns and filtered rows directly inside the database engine.' },
    ],
    realWorldUse: 'Archives completed orders into history tables, populates summary tables for fast reporting, and migrates rows during schema upgrades.',
  },
  {
    number: 57,
    slug: 'mysql-case',
    title: 'MySQL CASE',
    categoryId: 'advanced-sql',
    difficulty: 'Intermediate',
    whatIsIt: 'Returns a value based on the first matching condition.',
    whyUsed: 'Creates conditional labels or calculated results in a query.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name,
       CASE
           WHEN condition1 THEN result1
           WHEN condition2 THEN result2
           ELSE default_result
       END AS alias_name
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Assign Letter Grades from Marks',
        language: 'sql',
        code: `SELECT student_name, marks,
       CASE
           WHEN marks >= 80 THEN 'A Grade'
           WHEN marks >= 60 THEN 'B Grade'
           WHEN marks >= 40 THEN 'C Grade'
           ELSE 'Fail'
       END AS grade
FROM StudentMarks;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'CASE Grading Output',
      columns: ['student_name', 'marks', 'grade'],
      rows: [
        ['Jalp', 92, 'A Grade'],
        ['Rahul', 74, 'B Grade'],
        ['Amit', 35, 'Fail'],
      ],
    },
    explanation: [
      { term: 'CASE ... END', desc: 'Evaluates WHEN branches top-to-bottom and stops at the first TRUE condition.' },
      { term: 'ELSE', desc: 'Provides the fallback value when none of the WHEN conditions match.' },
    ],
    realWorldUse: 'Buckets users into age tiers, maps status codes to human labels, and builds conditional pivot counts like SUM(CASE WHEN status = "paid" THEN 1 ELSE 0 END).',
  },
  {
    number: 58,
    slug: 'mysql-null-functions',
    title: 'MySQL NULL Functions',
    categoryId: 'advanced-sql',
    difficulty: 'Intermediate',
    whatIsIt: 'Functions that help handle NULL values.',
    whyUsed: 'Replaces missing values or checks whether a value is NULL.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT IFNULL(column_name, replacement_value)
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Replace NULL Phone Values for Display',
        language: 'sql',
        code: `-- Replace NULL phone values with text for display
SELECT student_name, IFNULL(phone, 'Not Provided') AS phone_number
FROM Student;`,
      },
      {
        label: 'Other useful functions',
        language: 'sql',
        code: `-- Return the first non-NULL expression
SELECT COALESCE(phone, email, 'No contact') AS contact
FROM Student;

-- Return 1 if expression is NULL, otherwise 0
SELECT ISNULL(phone)
FROM Student;

-- Return replacement if value is NULL
SELECT IFNULL(phone, 'Not Provided')
FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'IFNULL & COALESCE Output',
      columns: ['student_name', 'phone_number'],
      rows: [
        ['Jalp', '9876543210'],
        ['Amit', 'Not Provided'],
      ],
    },
    explanation: [
      { term: 'IFNULL(a, b)', desc: 'Returns a if not NULL, otherwise returns b.' },
      { term: 'COALESCE(a, b, c)', desc: 'Standard SQL function returning the first non-NULL argument in the list.' },
      { term: 'ISNULL(x)', desc: 'Returns 1 when x is NULL and 0 otherwise.' },
    ],
    realWorldUse: 'Prevents NULL propagation in arithmetic (e.g. price - IFNULL(discount, 0)) and shows clean fallback labels in exported reports.',
  },
  {
    number: 59,
    slug: 'mysql-stored-procedures',
    title: 'MySQL Stored Procedures',
    categoryId: 'database-development',
    difficulty: 'Advanced',
    whatIsIt: 'A named set of SQL statements stored in the database.',
    whyUsed: 'Reuses database operations and keeps commonly used SQL logic together.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `DELIMITER //

CREATE PROCEDURE procedure_name()
BEGIN
    SQL_statement;
END //

DELIMITER ;

CALL procedure_name();`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create & Call GetAllStudents Procedure',
        language: 'sql',
        code: `DELIMITER //

CREATE PROCEDURE GetAllStudents()
BEGIN
    SELECT * FROM Student;
END //

DELIMITER ;

CALL GetAllStudents();`,
      },
      {
        label: 'Delete the procedure',
        language: 'sql',
        code: `DROP PROCEDURE GetAllStudents;`,
      },
    ],
    notes: [
      "DELIMITER is a client command used so the procedure's internal semicolons do not end the whole CREATE PROCEDURE statement prematurely.",
    ],
    expectedOutput: {
      type: 'table',
      title: 'CALL GetAllStudents(); Output',
      columns: ['student_id', 'student_name', 'age', 'city'],
      rows: [
        [1, 'Jalp', 21, 'Ahmedabad'],
        [2, 'Rahul', 20, 'Surat'],
      ],
    },
    explanation: [
      { term: 'DELIMITER //', desc: 'Temporarily switches statement terminator from ; to // while defining the procedure body.' },
      { term: 'BEGIN ... END', desc: 'Wraps one or more SQL statements inside the stored procedure.' },
      { term: 'CALL GetAllStudents();', desc: 'Executes the saved procedure by name.' },
    ],
    realWorldUse: 'Encapsulates multi-step transactional workflows (like end-of-month ledger closing or bulk data cleanups) directly on the database server.',
  },
  {
    number: 60,
    slug: 'mysql-comments',
    title: 'MySQL Comments',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Notes in SQL code that are not executed as SQL statements.',
    whyUsed: 'Explain queries and make code easier to understand.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `-- Single-line comment

# Another single-line comment

/*
Multi-line
comment
*/`,
      },
    ],
    exampleQueries: [
      {
        label: 'Documenting Queries with Comments',
        language: 'sql',
        code: `-- Show all student records
SELECT * FROM Student;

/*
Update the city for student ID 1.
This is a multi-line comment.
*/
UPDATE Student
SET city = 'Ahmedabad'
WHERE student_id = 1;`,
      },
    ],
    expectedOutput: {
      type: 'message',
      message: 'Comments are ignored by the MySQL parser; only the SELECT and UPDATE statements execute.',
    },
    explanation: [
      { term: '-- comment', desc: 'Standard SQL single-line comment (note: requires a space after -- in MySQL).' },
      { term: '# comment', desc: 'MySQL-specific single-line comment syntax.' },
      { term: '/* ... */', desc: 'C-style block comment spanning multiple lines.' },
    ],
    realWorldUse: 'Documents migration scripts, explains non-obvious query optimization hints, and records who/why a hotfix query was written.',
  },
  {
    number: 61,
    slug: 'mysql-operators',
    title: 'MySQL Operators',
    categoryId: 'filtering-operators',
    difficulty: 'Beginner',
    whatIsIt: 'Symbols or keywords used to calculate values or compare conditions.',
    whyUsed: 'Used in filters, calculations, and logical tests.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `SELECT column_name
FROM table_name
WHERE expression operator value;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Arithmetic, Comparison & Logical Operators',
        language: 'sql',
        code: `-- Arithmetic operators
SELECT 10 + 5, 10 - 5, 10 * 5, 10 / 5, 10 % 3;

-- Comparison operators
SELECT * FROM Student WHERE age = 21;
SELECT * FROM Student WHERE age <> 21;
SELECT * FROM Student WHERE age > 18;
SELECT * FROM Student WHERE age >= 18;
SELECT * FROM Student WHERE age < 25;
SELECT * FROM Student WHERE age <= 25;

-- Logical operators
SELECT * FROM Student
WHERE age >= 18 AND city = 'Ahmedabad';

SELECT * FROM Student
WHERE city = 'Ahmedabad' OR city = 'Surat';

SELECT * FROM Student
WHERE NOT city = 'Ahmedabad';`,
      },
    ],
    notes: [
      'Common operator groups: Arithmetic: +, -, *, /, %. Comparison: =, <> (not equal), != (not equal), >, <, >=, <=. Logical: AND, OR, NOT. Other useful operators/keywords: IN, BETWEEN, LIKE, IS NULL.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'Arithmetic Operators Output',
      columns: ['10 + 5', '10 - 5', '10 * 5', '10 / 5', '10 % 3'],
      rows: [[15, 5, 50, '2.0000', 1]],
    },
    explanation: [
      { term: 'Arithmetic (+, -, *, /, %)', desc: 'Performs mathematical calculations directly in SELECT or WHERE clauses.' },
      { term: 'Comparison (=, <>, !=, >, <, >=, <=)', desc: 'Compares values and returns TRUE, FALSE, or UNKNOWN.' },
      { term: 'Logical (AND, OR, NOT)', desc: 'Combines or negates boolean expressions.' },
    ],
    realWorldUse: 'Calculates line-item totals (quantity * price), applies tax percentages, and filters records using multi-condition logic.',
  },
];
