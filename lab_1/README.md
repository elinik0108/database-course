# Lab 1: SQL

## Introduction

The lab is available in the .sql file [lab1.sql](lab1.sql). Using the Northwind database from [lab 0](../lab_0/README.md), answer the attached questions as SQL queries. You are free to use any SQL operation you want, but in general we recommend that you keep things as simple as possible. The lab consists out of filling in the ```SELECT``` queries. You should not remove anything from the file! See example below:

### Before you add your answer:
```sql
SELECT 'Query 0'; -- Do not remove
/*
    What:       Select the product names of all products (example)
    Format:     none
*/
SELECT 'END'; -- Do not remove
```
### After you add your answer:
```sql
SELECT 'Query 0'; -- Do not remove
/*
    What:       Select the product names of all products (example)
    Format:     none
*/
SELECT product_name FROM products;
SELECT 'END'; -- Do not remove
```

## Pre-requisites
You shoud have completed Lab 0 prior to starting, otherwise you may miss important details with the setup and format. If you have not, please read the [Lab 0 README](../lab_0/README.md) and follow the instructions to set up the northwind database.


## Requirements

- You may work **alone or in pairs.**
- Do not use generative AI (ChatGPT, or similar)
- You are not allowed to use hard coded IDs.
- You must not use temporary tables.
- You must format your SQL in a readable way. The most important thing here is to be consistent.
  - **Tip:** Use an automatic formatter if you want.
- You must correctly answer all given queries.
- Your submission must pass the automatic tests.

**Failure to meet the requirements above will result in the grade O.**

## Submission

Once you are finished, fill in your answers in
the attached file and upload the file to [labres](https://webapps.cs.umu.se/labresults/v2/handin.php?courseid=576). If you are working with a friend, make sure to add their username to the group when submitting your solution. The number of tries is not limited, meaning you can submit how many times you want until the deadline.

## Note
PostgreSQL is a dialect of SQL. Most syntax is identical to other dialects but it is not always the case. If you search for guidance on the internet, make sure you search for PostgreSQL specific documentation.

## ER diagram of the Northwind database

![Northwind](../lab_0/northwind_psql/ER.png)
