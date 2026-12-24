---
title: TinyDB
summary: A lightweight, MySQL-style relational database built in Java, with transactions and a command-line interface.
order: 3
tools: [Java, SQL, Maven]
image: ./tinydb.png
code: https://github.com/Jay-Kumar-Patel/TinyDB
---

## What it does

TinyDB is a prototype database that runs from the command line. You can create databases and tables, then insert, query, update and delete data using MySQL-like commands.

```sql
START TRANSACTION;
UPDATE employee SET name = 'Asha' WHERE id = '1';
COMMIT;
```

## Main features

- **Transactions:** commit and rollback, using a temporary copy of the database
- **Constraints:** primary keys, foreign keys, unique and not-null columns
- **Sign-in:** password, security questions and a captcha
- **Export:** a full SQL dump of the structure and data
- **Diagrams:** entity relationship diagrams generated from your tables
- **Logs:** a record of queries, errors and sign-ins

## How it stores data

Everything is saved to disk as text files. Each database has its own folder, with a schema file and one file per table.
