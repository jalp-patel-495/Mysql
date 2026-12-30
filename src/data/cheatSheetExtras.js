export const USEFUL_COMMANDS = [
  { query: 'SHOW DATABASES;', description: 'Shows all databases' },
  { query: 'USE College;', description: 'Selects a database' },
  { query: 'SHOW TABLES;', description: 'Shows tables in the selected database' },
  { query: 'DESCRIBE Student;', description: 'Shows table columns and data types' },
  { query: 'SELECT * FROM Student;', description: 'Shows all records and columns' },
  { query: 'SHOW CREATE TABLE Student;', description: 'Shows the SQL used to create the table' },
  { query: 'SHOW INDEX FROM Student;', description: 'Shows indexes on a table' },
  { query: 'INSERT INTO ...', description: 'Adds records' },
  { query: 'UPDATE ... SET ... WHERE ...', description: 'Updates records' },
  { query: 'DELETE FROM ... WHERE ...', description: 'Deletes selected records' },
  { query: 'TRUNCATE TABLE Student;', description: 'Deletes all rows but keeps the table' },
  { query: 'DROP TABLE Student;', description: 'Deletes the table and its data' },
];

export const DELETE_TRUNCATE_DROP = {
  rows: [
    {
      query: 'DELETE FROM Student;',
      removed: 'All rows (without WHERE)',
      structureKept: 'Yes',
    },
    {
      query: 'TRUNCATE TABLE Student;',
      removed: 'All rows',
      structureKept: 'Yes',
    },
    {
      query: 'DROP TABLE Student;',
      removed: 'Table and its rows',
      structureKept: 'No',
    },
  ],
  warning:
    'DELETE, TRUNCATE, DROP TABLE, and DROP DATABASE can remove data. Check the selected database and table before running them.',
};

export const RECOMMENDED_LEARNING_ORDER = [
  { step: 1, title: 'CREATE DATABASE and USE', slug: 'mysql-create-database' },
  { step: 2, title: 'CREATE TABLE', slug: 'mysql-create-table' },
  { step: 3, title: 'NOT NULL, UNIQUE, PRIMARY KEY', slug: 'mysql-primary-key' },
  { step: 4, title: 'INSERT and SELECT', slug: 'mysql-select' },
  { step: 5, title: 'ALTER TABLE and DROP TABLE', slug: 'mysql-alter-table' },
  { step: 6, title: 'FOREIGN KEY, CHECK, DEFAULT', slug: 'mysql-foreign-key' },
  { step: 7, title: 'CREATE INDEX and AUTO_INCREMENT', slug: 'mysql-create-index' },
  { step: 8, title: 'DATES and VIEWS', slug: 'mysql-dates' },
  { step: 9, title: 'SQL INJECTION and PREPARED STATEMENTS', slug: 'mysql-injection' },
];

export const QUICK_REVISION_ORDER = {
  code: `SELECT column_name, AGGREGATE_FUNCTION(column_name)
FROM table_name
JOIN another_table
    ON join_condition
WHERE row_condition
GROUP BY column_name
HAVING group_condition
ORDER BY column_name ASC
LIMIT number_of_rows;`,
  notes: [
    { clause: 'WHERE', rule: 'filters individual rows.' },
    { clause: 'GROUP BY', rule: 'creates groups.' },
    { clause: 'HAVING', rule: 'filters groups.' },
    { clause: 'ORDER BY', rule: 'sorts the result.' },
    { clause: 'LIMIT', rule: 'restricts the number of returned rows.' },
  ],
};
