# Lab 0: Introduction
This lab is a warm-up exercise to verify that you can connect to your PostgreSQL
database account, create a database and execute some simple SQL commands and **how to format output**. 

Lab 0 is not is not mandatory but will help prepare you for Lab 1 and 3. These labs use auto-grading, and will require you to format your output. For example:

|Name|Date|ID|
|---|---|---|
|Adam|2013-01-01|1|

Is not the same as:

|ID|Date|Name|
|---|---|---|
|1|2013-01-01|Adam|



## Pre-requisites

You should have received a message from support during the first week of this course that instructs you on how to
connect to your course supplied database. **Note this email is sent to your cs
email.**

We recommend you utilize the university computers, or if on your own computer, use SSH. These computers have everything you need installed already. If you choose to solve labs by different means, we may not be able to help you.

Open a terminal and ssh into the school network with the command: <br>
`ssh [Your CS username]@itchy.cs.umu.se`.
 
### Connecting to PostgreSQL

1. If you haven't already, clone this repository with: <br>
`git clone git@git.cs.umu.se:courses/5dv202vt25.git`
2. Navigate to the northwind folder.<br>
`cd 5dv202vt25/lab_0/northwind_psql/`.
3. Connect to your postgresql database account using: <br>`psql -U DBUSERNAME -h postgres DBUSERNAME` <br>
*You should have received these in the email*
4. You will then be prompted to enter your password, also given in the email.
5. You are now be inside the PostgreSQL command-line interface.
6. **SIDENOTE** If you want to know what the psql command can do (or simply want a nice tool for understanding commands), type the command `tldr --update` then `tldr psql` before connecting. 

### Building the Northwind database
1. Build the database with: <br>
`\i northwind.sql`
2. Verify success by displaying the tables: <br>
`\dt`
3. Verify you see multiple tables (e.g. products, orders, etc.)
4. Run the sample query: <br>
`SELECT * FROM categories;`

### If you have problems
#### Connecting 

#### Building
1. If building fails, make sure that the outer shell is in the correct path with the command `\! ls`). This command simply runs the commands in the sql file.

## Sample queries
Try creating queries for these questions:
+ How many products are there?
+ Names of products with category Condiments?
+ Name of managers?

Example solutions:
<details>
    <summary>Solution 1</summary>

```sql
SELECT count(product_id) FROM products;
```

</details>
<details>
    <summary>Solution 2</summary>

```sql
SELECT p.product_name 
    FROM categories AS c, products AS p 
    WHERE c.category_id = p.category_id AND c.category_name='Condiments';
```

</details>
<details>
    <summary>Solution 3</summary>

```sql
SELECT DISTINCT e2.first_name, e2.last_name 
    FROM employees AS e1, employees AS e2 
    WHERE e1.reports_to = e2.employee_id;
```

</details>

## Formatting output
To be continued


## Tips
+ When you get tired of typing commands directly into the database look up the command `\i` via the `\?` command. This will be a useful workflow for Lab1.
+ The `northwind.sql` contains SQL statements to create the database. Take a look at these, they will become valuable as you later create your own databases.
+ Normally though, when working with SQL, you do not type "raw" SQL. Instead you wrap it with another language. We recommend you look up how to do this with python (a very useful language) using the library [psycopg](https://www.psycopg.org/docs/). Some basic knowledge of this concept will be useful for Lab 2. Feel free to look up other ways of doing this with other libraries / frameworks / languages.

## ER diagram of the northwind database.
![Northwind](./northwind_psql/ER.png)


