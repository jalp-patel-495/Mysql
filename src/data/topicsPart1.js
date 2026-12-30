export const topicsPart1 = [
  {
    number: 1,
    slug: 'mysql-create-database',
    title: 'MySQL CREATE DATABASE',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'Creates a new database.',
    whyUsed: 'To keep related tables and data together.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE DATABASE database_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create & Select College Database',
        language: 'sql',
        code: `CREATE DATABASE College;
SHOW DATABASES;
USE College;`,
      },
      {
        label: 'To avoid an error if the database already exists',
        language: 'sql',
        code: `CREATE DATABASE IF NOT EXISTS College;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SHOW DATABASES; Output',
      columns: ['Database'],
      rows: [
        ['College'],
        ['information_schema'],
        ['mysql'],
        ['performance_schema'],
        ['sys'],
      ],
    },
    explanation: [
      { term: 'CREATE DATABASE College;', desc: 'Creates a new database schema named College on the MySQL server.' },
      { term: 'IF NOT EXISTS', desc: 'Prevents an error if a database with the same name already exists.' },
      { term: 'SHOW DATABASES;', desc: 'Lists all databases accessible on the current MySQL instance.' },
      { term: 'USE College;', desc: 'Sets College as the active database for subsequent table and query statements.' },
    ],
    realWorldUse: 'When starting a new web application (such as an e-commerce store or student portal), developers create an isolated database per environment (dev, staging, production) to keep schemas and user permissions cleanly separated.',
  },
  {
    number: 2,
    slug: 'mysql-drop-database',
    title: 'MySQL DROP DATABASE',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'Deletes a database and all tables and data inside it.',
    whyUsed: 'To remove a database that is no longer needed.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `DROP DATABASE database_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Delete the College Database',
        language: 'sql',
        code: `DROP DATABASE College;`,
      },
      {
        label: 'Safer form',
        language: 'sql',
        code: `DROP DATABASE IF EXISTS College;`,
      },
    ],
    warnings: ['Warning: This permanently deletes the database and its contents.'],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 0 rows affected (0.02 sec) — Database "College" and all contained tables were removed.',
    },
    explanation: [
      { term: 'DROP DATABASE College;', desc: 'Immediately removes the entire College database directory, tables, views, and rows.' },
      { term: 'IF EXISTS', desc: 'Avoids throwing an error if the database does not exist when running teardown scripts.' },
    ],
    realWorldUse: 'Used in automated CI/CD test pipelines to tear down temporary integration-test databases after a test suite completes, or when decommissioning legacy systems after archival.',
  },
  {
    number: 3,
    slug: 'mysql-create-table',
    title: 'MySQL CREATE TABLE',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'Creates a table with columns and data types.',
    whyUsed: 'To store records in rows and columns.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column1 datatype constraint,
    column2 datatype constraint,
    column3 datatype constraint
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create the Student Table',
        language: 'sql',
        code: `CREATE TABLE Student (
    student_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    age INT,
    email VARCHAR(100)
);`,
      },
      {
        label: 'Check the table',
        language: 'sql',
        code: `SHOW TABLES;
DESCRIBE Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'DESCRIBE Student; Output',
      columns: ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'],
      rows: [
        ['student_id', 'int', 'YES', '', 'NULL', ''],
        ['first_name', 'varchar(50)', 'YES', '', 'NULL', ''],
        ['last_name', 'varchar(50)', 'YES', '', 'NULL', ''],
        ['age', 'int', 'YES', '', 'NULL', ''],
        ['email', 'varchar(100)', 'YES', '', 'NULL', ''],
      ],
    },
    explanation: [
      { term: 'CREATE TABLE Student', desc: 'Defines a new relational table named Student in the currently selected database.' },
      { term: 'INT', desc: 'Stores whole integer numbers such as student_id and age.' },
      { term: 'VARCHAR(50)', desc: 'Stores variable-length text strings up to the specified maximum character count.' },
      { term: 'DESCRIBE Student;', desc: 'Displays column names, types, nullability, keys, and defaults for verification.' },
    ],
    realWorldUse: 'Every database migration tool (Flyway, Prisma, Liquibase) executes CREATE TABLE scripts to define core entities like users, orders, invoices, and audit logs.',
  },
  {
    number: 4,
    slug: 'mysql-drop-table',
    title: 'MySQL DROP TABLE',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'Deletes a table and all its records.',
    whyUsed: 'To remove a table that is no longer required.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `DROP TABLE table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Delete the Student Table',
        language: 'sql',
        code: `DROP TABLE Student;`,
      },
      {
        label: 'Safer form',
        language: 'sql',
        code: `DROP TABLE IF EXISTS Student;`,
      },
    ],
    warnings: [
      'Warning: The table structure and its data are deleted. To remove only all rows and keep the table, use TRUNCATE TABLE table_name;.',
    ],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 0 rows affected (0.01 sec) — Table "Student" has been permanently dropped.',
    },
    explanation: [
      { term: 'DROP TABLE Student;', desc: 'Deletes both the schema definition and every row stored inside Student.' },
      { term: 'IF EXISTS', desc: 'Prevents a runtime error when the table has already been dropped or never existed.' },
      { term: 'TRUNCATE TABLE', desc: 'Alternative command when you want to empty all rows while preserving the table columns and constraints.' },
    ],
    realWorldUse: 'Used during schema refactoring to remove obsolete staging tables or temporary import tables after ETL processing finishes.',
  },
  {
    number: 5,
    slug: 'mysql-alter-table',
    title: 'MySQL ALTER TABLE',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'Changes the structure of an existing table.',
    whyUsed: 'To add, modify, rename, or remove columns.',
    normalQueries: [
      {
        label: 'Add a column',
        language: 'sql',
        code: `ALTER TABLE table_name
ADD column_name datatype;`,
      },
      {
        label: 'Modify a column',
        language: 'sql',
        code: `ALTER TABLE table_name
MODIFY column_name new_datatype;`,
      },
      {
        label: 'Rename a column (MySQL 8.0+)',
        language: 'sql',
        code: `ALTER TABLE table_name
RENAME COLUMN old_name TO new_name;`,
      },
      {
        label: 'Drop a column',
        language: 'sql',
        code: `ALTER TABLE table_name
DROP COLUMN column_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Alter Student Table Columns',
        language: 'sql',
        code: `ALTER TABLE Student
ADD phone VARCHAR(15);

ALTER TABLE Student
MODIFY phone VARCHAR(20);

ALTER TABLE Student
RENAME COLUMN phone TO mobile_number;

ALTER TABLE Student
DROP COLUMN mobile_number;`,
      },
    ],
    expectedOutput: {
      type: 'message',
      message: 'Query OK, 0 rows affected — Student table altered sequentially (added phone, resized to VARCHAR(20), renamed to mobile_number, then dropped).',
    },
    explanation: [
      { term: 'ADD phone VARCHAR(15)', desc: 'Appends a new nullable column named phone to the Student table.' },
      { term: 'MODIFY phone VARCHAR(20)', desc: 'Changes the data type or length of an existing column without renaming it.' },
      { term: 'RENAME COLUMN', desc: 'Renames a column cleanly in MySQL 8.0+ while keeping its data intact.' },
      { term: 'DROP COLUMN', desc: 'Removes the column and all data stored in that column from the table.' },
    ],
    realWorldUse: 'In live production apps, products evolve constantly—for example adding a two_factor_enabled column to a Users table or expanding a postal_code VARCHAR length without losing existing user data.',
  },
  {
    number: 6,
    slug: 'mysql-constraints',
    title: 'MySQL CONSTRAINTS',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'A constraint is a rule applied to a table column or columns.',
    whyUsed: 'To help keep data correct and prevent invalid records.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column1 datatype constraint,
    column2 datatype constraint
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create ExampleStudent with Multiple Constraints',
        language: 'sql',
        code: `CREATE TABLE ExampleStudent (
    student_id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT CHECK (age >= 16),
    city VARCHAR(50) DEFAULT 'Ahmedabad'
);`,
      },
    ],
    notes: [
      'Common constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, and DEFAULT.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'DESCRIBE ExampleStudent; Output',
      columns: ['Field', 'Type', 'Null', 'Key', 'Default'],
      rows: [
        ['student_id', 'int', 'NO', 'PRI', 'NULL'],
        ['name', 'varchar(50)', 'NO', '', 'NULL'],
        ['email', 'varchar(100)', 'YES', 'UNI', 'NULL'],
        ['age', 'int', 'YES', '', 'NULL'],
        ['city', 'varchar(50)', 'YES', '', 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: 'PRIMARY KEY', desc: 'Uniquely identifies each student row and disallows NULL.' },
      { term: 'NOT NULL', desc: 'Ensures every inserted student has a name.' },
      { term: 'UNIQUE', desc: 'Prevents two students from registering with the same email.' },
      { term: 'CHECK (age >= 16)', desc: 'Rejects rows where age is below 16.' },
      { term: "DEFAULT 'Ahmedabad'", desc: 'Automatically sets city when no city value is specified.' },
    ],
    realWorldUse: 'Constraints act as a final safety net inside the database so even if a bug slips past backend API validation, corrupted or duplicate records cannot be written.',
  },
  {
    number: 7,
    slug: 'mysql-not-null',
    title: 'MySQL NOT NULL',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'Prevents a column from containing a NULL value.',
    whyUsed: "To make important information mandatory, such as a person's name.",
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column_name datatype NOT NULL
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create Table & Valid Insert',
        language: 'sql',
        code: `CREATE TABLE RequiredStudent (
    student_id INT,
    student_name VARCHAR(50) NOT NULL
);

INSERT INTO RequiredStudent (student_id, student_name)
VALUES (1, 'Jalp');`,
      },
      {
        label: 'This insert fails because the required name is missing',
        language: 'sql',
        code: `INSERT INTO RequiredStudent (student_id)
VALUES (2);`,
      },
    ],
    expectedOutput: {
      type: 'message',
      message: "1st INSERT: Query OK, 1 row affected. | 2nd INSERT: ERROR 1364 (HY000): Field 'student_name' doesn't have a default value.",
    },
    explanation: [
      { term: 'student_name VARCHAR(50) NOT NULL', desc: 'Marks student_name as a required column that cannot be omitted or set to NULL.' },
      { term: 'Valid Insert', desc: 'Providing both student_id and student_name succeeds cleanly.' },
      { term: 'Failing Insert', desc: 'Omitting student_name without a DEFAULT triggers MySQL Error 1364.' },
    ],
    realWorldUse: 'Applied to essential fields such as order_total, user_password_hash, created_at, and customer_name so downstream reports never crash on missing mandatory values.',
  },
  {
    number: 8,
    slug: 'mysql-unique',
    title: 'MySQL UNIQUE',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'Prevents duplicate non-NULL values in a column or group of columns.',
    whyUsed: 'To keep values such as usernames and email addresses distinct. MySQL permits multiple NULL values in a UNIQUE column.',
    normalQueries: [
      {
        label: 'Column-level UNIQUE',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column_name datatype UNIQUE
);`,
      },
      {
        label: 'Or add a named constraint',
        language: 'sql',
        code: `ALTER TABLE table_name
ADD CONSTRAINT constraint_name UNIQUE (column_name);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create UserAccount & Insert Valid Rows',
        language: 'sql',
        code: `CREATE TABLE UserAccount (
    user_id INT PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(100) UNIQUE
);

INSERT INTO UserAccount (user_id, username, email)
VALUES (1, 'jalp01', 'jalp@example.com');

INSERT INTO UserAccount (user_id, username, email)
VALUES (2, 'rahul02', 'rahul@example.com');`,
      },
      {
        label: "This insert fails because 'jalp01' already exists",
        language: 'sql',
        code: `INSERT INTO UserAccount (user_id, username, email)
VALUES (3, 'jalp01', 'amit@example.com');`,
      },
    ],
    expectedOutput: {
      type: 'message',
      message: "First 2 inserts succeed. | 3rd INSERT: ERROR 1062 (23000): Duplicate entry 'jalp01' for key 'useraccount.username'.",
    },
    explanation: [
      { term: 'UNIQUE', desc: 'Creates a unique index that rejects any duplicate non-NULL value.' },
      { term: 'Named Constraint', desc: 'Using ADD CONSTRAINT constraint_name UNIQUE makes error messages and future constraint removal easier.' },
      { term: 'Multiple NULLs', desc: 'In MySQL, NULL represents unknown, so two rows can both have NULL in a UNIQUE column.' },
    ],
    realWorldUse: 'Used on email addresses, usernames, national IDs, SKU codes, and invoice numbers to guarantee uniqueness even under concurrent signups.',
  },
  {
    number: 9,
    slug: 'mysql-primary-key',
    title: 'MySQL PRIMARY KEY',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'A constraint that uniquely identifies every row in a table.',
    whyUsed: 'To give each record a unique identity and allow other tables to reference it.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column_name datatype PRIMARY KEY
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create Course Table with Primary Key',
        language: 'sql',
        code: `CREATE TABLE Course (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(100)
);

INSERT INTO Course (course_id, course_name)
VALUES
(101, 'Python'),
(102, 'Web Development');`,
      },
    ],
    notes: [
      'A primary key cannot contain duplicate or NULL values. A table has one PRIMARY KEY constraint, which can include multiple columns.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'Course Table Contents',
      columns: ['course_id', 'course_name'],
      rows: [
        [101, 'Python'],
        [102, 'Web Development'],
      ],
    },
    explanation: [
      { term: 'PRIMARY KEY', desc: 'Combines NOT NULL + UNIQUE and acts as the clustered index in InnoDB for fast row lookups.' },
      { term: 'Single PK Constraint', desc: 'Each table may have only one PRIMARY KEY, though it can span multiple columns (composite key).' },
    ],
    realWorldUse: 'Every entity table in relational design (users, products, orders, payments) uses a primary key so APIs can fetch `/courses/101` unambiguously and foreign keys can link to it.',
  },
  {
    number: 10,
    slug: 'mysql-foreign-key',
    title: 'MySQL FOREIGN KEY',
    categoryId: 'constraints',
    difficulty: 'Intermediate',
    whatIsIt: 'A constraint that links a column in one table to a key in another table.',
    whyUsed: 'To maintain valid relationships between related tables.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE child_table (
    column_name datatype,
    FOREIGN KEY (column_name)
        REFERENCES parent_table(parent_column)
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Parent Department & Child Employee Tables',
        language: 'sql',
        code: `CREATE TABLE Department (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50)
);

CREATE TABLE Employee (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50),
    department_id INT,
    FOREIGN KEY (department_id)
        REFERENCES Department(department_id)
);

INSERT INTO Department
VALUES (1, 'IT');

INSERT INTO Employee
VALUES (101, 'Jalp', 1);`,
      },
    ],
    notes: [
      'The referenced department must exist. A foreign-key column can be NULL if it is not declared NOT NULL.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'Employee Table After Valid Insert',
      columns: ['employee_id', 'employee_name', 'department_id'],
      rows: [[101, 'Jalp', 1]],
    },
    explanation: [
      { term: 'REFERENCES Department(department_id)', desc: 'Requires any non-NULL value in Employee.department_id to exist in Department.department_id.' },
      { term: 'Referential Integrity', desc: 'Prevents orphan employee records pointing to non-existent departments.' },
    ],
    realWorldUse: 'Links orders to customers, order_items to products, and comments to blog posts so deleting or mistyping a parent ID never leaves broken references.',
  },
  {
    number: 11,
    slug: 'mysql-check',
    title: 'MySQL CHECK',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'A constraint that requires a value to satisfy a condition.',
    whyUsed: 'To prevent values that do not follow a rule, such as a negative price.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column_name datatype CHECK (condition)
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create Product Table with CHECK Rules',
        language: 'sql',
        code: `CREATE TABLE Product (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(50),
    price DECIMAL(10,2) CHECK (price > 0),
    quantity INT CHECK (quantity >= 0)
);

INSERT INTO Product
VALUES (1, 'Keyboard', 799.00, 10);`,
      },
      {
        label: 'This insert fails because the price must be greater than zero',
        language: 'sql',
        code: `INSERT INTO Product
VALUES (2, 'Mouse', -100.00, 5);`,
      },
    ],
    notes: ['MySQL enforces CHECK constraints in MySQL 8.0.16 and later.'],
    expectedOutput: {
      type: 'message',
      message: "1st INSERT: Query OK, 1 row affected. | 2nd INSERT: ERROR 3819 (HY000): Check constraint 'product_chk_1' is violated.",
    },
    explanation: [
      { term: 'CHECK (price > 0)', desc: 'Rejects any insert or update with zero or negative price.' },
      { term: 'CHECK (quantity >= 0)', desc: 'Allows zero stock but prevents negative inventory counts.' },
    ],
    realWorldUse: 'Enforces business invariants like discount percentages between 0 and 100, end_date >= start_date, or positive transaction amounts.',
  },
  {
    number: 12,
    slug: 'mysql-default',
    title: 'MySQL DEFAULT',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'Provides a predefined value when an INSERT does not provide a value for a column.',
    whyUsed: 'To automatically fill common values, such as a default city or status.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    column_name datatype DEFAULT default_value
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create Customer Table with Default City',
        language: 'sql',
        code: `CREATE TABLE Customer (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(50),
    city VARCHAR(50) DEFAULT 'Ahmedabad'
);

INSERT INTO Customer (customer_id, customer_name)
VALUES (1, 'Jalp');

INSERT INTO Customer (customer_id, customer_name, city)
VALUES (2, 'Rahul', DEFAULT);

SELECT * FROM Customer;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT * FROM Customer; Output',
      columns: ['customer_id', 'customer_name', 'city'],
      rows: [
        [1, 'Jalp', 'Ahmedabad'],
        [2, 'Rahul', 'Ahmedabad'],
      ],
    },
    explanation: [
      { term: "DEFAULT 'Ahmedabad'", desc: "Automatically fills 'Ahmedabad' when city is omitted from INSERT." },
      { term: 'DEFAULT keyword in VALUES', desc: 'Explicitly instructs MySQL to apply the column default value.' },
    ],
    realWorldUse: 'Used for default order status ("pending"), account role ("member"), boolean flags (is_active DEFAULT 1), and created_at DEFAULT CURRENT_TIMESTAMP.',
  },
  {
    number: 13,
    slug: 'mysql-create-index',
    title: 'MySQL CREATE INDEX',
    categoryId: 'database-development',
    difficulty: 'Intermediate',
    whatIsIt: 'Creates an index on one or more columns.',
    whyUsed: 'An index can help MySQL find matching rows faster. Indexes use storage and can make inserts and updates slower.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE INDEX index_name
ON table_name (column_name);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create & Inspect an Index on Student',
        language: 'sql',
        code: `CREATE INDEX idx_student_last_name
ON Student (last_name);

SELECT *
FROM Student
WHERE last_name = 'Patel';

SHOW INDEX FROM Student;`,
      },
      {
        label: 'Remove an index',
        language: 'sql',
        code: `DROP INDEX idx_student_last_name ON Student;`,
      },
    ],
    notes: ['PRIMARY KEY and UNIQUE constraints create indexes automatically.'],
    expectedOutput: {
      type: 'table',
      title: 'SHOW INDEX FROM Student; (Key Fields)',
      columns: ['Table', 'Non_unique', 'Key_name', 'Column_name', 'Index_type'],
      rows: [['Student', 1, 'idx_student_last_name', 'last_name', 'BTREE']],
    },
    explanation: [
      { term: 'CREATE INDEX', desc: 'Builds a B-Tree lookup structure on last_name so WHERE last_name = ... avoids a full table scan.' },
      { term: 'SHOW INDEX FROM Student;', desc: 'Lists all indexes and their columns on the table.' },
      { term: 'DROP INDEX', desc: 'Deletes an unused index to reclaim disk space and speed up writes.' },
    ],
    realWorldUse: 'Essential for high-traffic search filters, login lookups by email, foreign-key join columns, and sorting recent orders by created_at.',
  },
  {
    number: 14,
    slug: 'mysql-auto-increment',
    title: 'MySQL AUTO_INCREMENT',
    categoryId: 'constraints',
    difficulty: 'Beginner',
    whatIsIt: 'Automatically generates a number for a column when a new row is inserted.',
    whyUsed: 'To create IDs without entering them manually.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    id INT AUTO_INCREMENT PRIMARY KEY,
    column_name datatype
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create AutoStudent & Insert Names',
        language: 'sql',
        code: `CREATE TABLE AutoStudent (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(50) NOT NULL
);

INSERT INTO AutoStudent (student_name)
VALUES ('Jalp'), ('Rahul'), ('Amit');

SELECT * FROM AutoStudent;`,
      },
    ],
    notes: ['MySQL automatically assigns the IDs.'],
    expectedOutput: {
      type: 'table',
      title: 'SELECT * FROM AutoStudent; Output',
      columns: ['student_id', 'student_name'],
      rows: [
        [1, 'Jalp'],
        [2, 'Rahul'],
        [3, 'Amit'],
      ],
    },
    explanation: [
      { term: 'AUTO_INCREMENT', desc: 'Starts at 1 by default and increments by 1 for each newly inserted row.' },
      { term: 'Omitted ID column', desc: 'Because student_id is omitted in the INSERT column list, MySQL generates 1, 2, 3 automatically.' },
    ],
    realWorldUse: 'Standard pattern for surrogate primary keys on users, tickets, invoices, and log entries so concurrent inserts never collide on ID numbers.',
  },
  {
    number: 15,
    slug: 'mysql-dates',
    title: 'MySQL DATES',
    categoryId: 'database-development',
    difficulty: 'Beginner',
    whatIsIt: 'MySQL date and time data types store dates, times, or both.',
    whyUsed: 'For birthdays, registration dates, appointments, and orders.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE TABLE table_name (
    date_column DATE,
    time_column TIME,
    datetime_column DATETIME,
    timestamp_column TIMESTAMP
);`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create Event Table & Insert Event',
        language: 'sql',
        code: `CREATE TABLE Event (
    event_id INT PRIMARY KEY,
    event_name VARCHAR(100),
    event_date DATE,
    start_time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO Event (event_id, event_name, event_date, start_time)
VALUES (1, 'College Fest', '2027-01-15', '10:30:00');

SELECT * FROM Event;`,
      },
      {
        label: 'Useful date functions',
        language: 'sql',
        code: `SELECT CURDATE(); -- Current date
SELECT CURTIME(); -- Current time
SELECT NOW();     -- Current date and time
SELECT YEAR('2026-12-30');`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT * FROM Event; Output',
      columns: ['event_id', 'event_name', 'event_date', 'start_time', 'created_at'],
      rows: [[1, 'College Fest', '2027-01-15', '10:30:00', '2026-12-30 12:57:11']],
    },
    explanation: [
      { term: 'DATE', desc: 'Stores calendar dates in YYYY-MM-DD format.' },
      { term: 'TIME', desc: 'Stores time-of-day in HH:MM:SS format.' },
      { term: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', desc: 'Automatically records the exact creation timestamp when a row is inserted.' },
      { term: 'CURDATE(), CURTIME(), NOW(), YEAR()', desc: 'Built-in functions to retrieve current date/time or extract date parts.' },
    ],
    realWorldUse: 'Powers audit trails (created_at, updated_at), booking calendars, billing periods, and analytics grouped by year or month.',
  },
  {
    number: 16,
    slug: 'mysql-views',
    title: 'MySQL VIEWS',
    categoryId: 'database-development',
    difficulty: 'Intermediate',
    whatIsIt: 'A view is a named SELECT query that can be used like a virtual table.',
    whyUsed: 'To simplify repeated queries and show only selected columns or rows.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `CREATE VIEW view_name AS
SELECT column1, column2
FROM table_name
WHERE condition;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Create & Query StudentNames View',
        language: 'sql',
        code: `CREATE VIEW StudentNames AS
SELECT student_id, first_name, last_name
FROM Student;

SELECT * FROM StudentNames;`,
      },
      {
        label: 'Delete a view',
        language: 'sql',
        code: `DROP VIEW StudentNames;`,
      },
    ],
    notes: [
      'A normal view stores its query definition, not a separate copy of the table data.',
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT * FROM StudentNames; Output',
      columns: ['student_id', 'first_name', 'last_name'],
      rows: [
        [1, 'Jalp', 'Patel'],
        [2, 'Rahul', 'Shah'],
        [3, 'Amit', 'Mehta'],
      ],
    },
    explanation: [
      { term: 'CREATE VIEW StudentNames AS ...', desc: 'Saves the SELECT query under a reusable virtual table name.' },
      { term: 'SELECT * FROM StudentNames;', desc: 'Executes the underlying query dynamically and returns only the exposed columns.' },
      { term: 'DROP VIEW', desc: 'Removes the view definition without deleting data from Student.' },
    ],
    realWorldUse: 'Reporting dashboards and analyst roles query views that hide sensitive columns (like password_hash or phone) and pre-join complex tables.',
  },
  {
    number: 17,
    slug: 'mysql-injection',
    title: 'MySQL INJECTION',
    categoryId: 'database-development',
    difficulty: 'Intermediate',
    whatIsIt: 'SQL injection is a security weakness where untrusted input is treated as part of an SQL command.',
    whyUsed: 'Why is it important? An attacker may change a query\'s meaning and access or modify data without permission.',
    normalQueries: [
      {
        label: 'Normal query (unsafe pattern)',
        language: 'python',
        code: `sql = "SELECT * FROM users WHERE username = '" + username + "'"
cursor.execute(sql)`,
      },
    ],
    exampleQueries: [
      {
        label: 'Example of safer parameterized query (Python)',
        language: 'python',
        code: `sql = "SELECT * FROM users WHERE username = %s"
cursor.execute(sql, (username,))`,
      },
    ],
    notes: [
      'The %s placeholder is used by Python MySQL connector-style parameter binding. Do not put quotes around the placeholder. Use the placeholder style supported by your database library.',
    ],
    warnings: [
      'Security Alert: Never concatenate user input directly into SQL strings. An input like "\' OR \'1\'=\'1" can bypass authentication or dump tables.',
    ],
    expectedOutput: {
      type: 'message',
      message: "Parameterized execution treats username strictly as a literal string value, never as executable SQL syntax.",
    },
    explanation: [
      { term: 'String Concatenation (Unsafe)', desc: 'Joins raw user text into the SQL command, letting malicious quotes or keywords alter query logic.' },
      { term: '%s Parameter Binding', desc: 'Passes the SQL template and user value separately so the driver escapes and binds the input safely.' },
      { term: 'No Quotes Around %s', desc: 'The database driver handles quoting/typing automatically when binding parameters.' },
    ],
    realWorldUse: 'Mandatory across all backend login forms, search endpoints, and REST APIs (OWASP Top 10 A03 Injection prevention).',
  },
  {
    number: 18,
    slug: 'mysql-prepared-statements',
    title: 'MySQL PREPARED STATEMENTS',
    categoryId: 'database-development',
    difficulty: 'Intermediate',
    whatIsIt: 'A prepared statement is an SQL statement prepared first and executed later with values supplied separately.',
    whyUsed: 'It separates SQL code from input values, helps prevent SQL injection, and can be reused.',
    normalQueries: [
      {
        label: 'Standard Syntax',
        language: 'sql',
        code: `PREPARE statement_name FROM 'SQL statement with ? placeholder';

SET @variable_name = value;

EXECUTE statement_name USING @variable_name;

DEALLOCATE PREPARE statement_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Prepare & Execute Student Lookup',
        language: 'sql',
        code: `PREPARE student_query
FROM 'SELECT * FROM Student WHERE student_id = ?';

SET @student_id = 1;

EXECUTE student_query USING @student_id;

DEALLOCATE PREPARE student_query;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'EXECUTE student_query USING @student_id; Output',
      columns: ['student_id', 'first_name', 'last_name', 'age', 'email'],
      rows: [[1, 'Jalp', 'Patel', 21, 'jalp@example.com']],
    },
    explanation: [
      { term: 'PREPARE', desc: 'Creates the prepared statement.' },
      { term: '?', desc: 'Parameter placeholder.' },
      { term: 'SET', desc: 'Assigns a value to a session variable.' },
      { term: 'EXECUTE', desc: 'Runs the statement using that value.' },
      { term: 'DEALLOCATE PREPARE', desc: 'Releases the prepared statement.' },
    ],
    realWorldUse: 'Used in stored procedures, dynamic SQL builders, and database drivers to compile a query plan once and execute it safely thousands of times with different parameters.',
  },
  {
    number: 19,
    slug: 'mysql-sql',
    title: 'MySQL SQL',
    categoryId: 'database-fundamentals',
    difficulty: 'Beginner',
    whatIsIt: 'SQL (Structured Query Language) is the language used to communicate with relational databases.',
    whyUsed: 'It lets you create databases and tables, insert data, search records, and update or delete data.',
    normalQueries: [
      {
        label: 'General SQL statement format',
        language: 'sql',
        code: `-- General SQL statement format
SQL_COMMAND;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Complete End-to-End SQL Flow',
        language: 'sql',
        code: `CREATE DATABASE College;
USE College;

CREATE TABLE Student (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(50)
);

INSERT INTO Student VALUES (1, 'Jalp');

SELECT * FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT * FROM Student; Output',
      columns: ['student_id', 'student_name'],
      rows: [[1, 'Jalp']],
    },
    explanation: [
      { term: 'DDL (CREATE, USE)', desc: 'Defines and selects the database and table structure.' },
      { term: 'DML (INSERT)', desc: 'Adds a new record into the Student table.' },
      { term: 'DQL (SELECT)', desc: 'Retrieves stored rows back from the database.' },
      { term: 'Semicolon (;)', desc: 'Terminates each SQL statement.' },
    ],
    realWorldUse: 'Forms the universal foundation for querying transactional apps, building analytics dashboards, and managing backend data across MySQL, PostgreSQL, and SQLite.',
  },
  {
    number: 20,
    slug: 'mysql-select',
    title: 'MySQL SELECT',
    categoryId: 'basic-sql-queries',
    difficulty: 'Beginner',
    whatIsIt: 'Retrieves data from a table.',
    whyUsed: 'Used to view records stored in a database.',
    normalQueries: [
      {
        label: 'Select specific columns',
        language: 'sql',
        code: `SELECT column1, column2
FROM table_name;`,
      },
      {
        label: 'To select every column',
        language: 'sql',
        code: `SELECT *
FROM table_name;`,
      },
    ],
    exampleQueries: [
      {
        label: 'Retrieve Specific Columns & All Columns',
        language: 'sql',
        code: `SELECT student_name, age
FROM Student;

SELECT *
FROM Student;`,
      },
    ],
    expectedOutput: {
      type: 'table',
      title: 'SELECT student_name, age FROM Student; Output',
      columns: ['student_name', 'age'],
      rows: [
        ['Jalp', 21],
        ['Rahul', 20],
        ['Amit', 22],
      ],
    },
    explanation: [
      { term: 'SELECT student_name, age', desc: 'Projects only the needed columns, reducing network and memory overhead.' },
      { term: 'SELECT *', desc: 'Wildcard shorthand that returns every column defined in the table.' },
      { term: 'FROM Student', desc: 'Specifies the source table to read rows from.' },
    ],
    realWorldUse: 'Powers every read operation in software: loading user profiles, listing products on a storefront, or fetching student rosters.',
  },
];
