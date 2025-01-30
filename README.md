# Course repository for Introduction to Database Management (5DV202)
This repository contains the specifications for the obligatory assignments for the course.

Clone this repository to have access to all files required to solve the labs. If we update the repository we will notify you, you'll get the latest update with: <br>
`git pull`

# Assignments

| Assignment | Release Date | Deadline 1 | Deadline 2 | Deadline 3 |
|------------|--------------|------------|------------|------------|
| [Lab 0 - Intro](./lab_0/)      | 2025-01-23   | ----------   | ---------- | ---------- | 
| [Lab 1 - SQL](./lab_1/)         | 2025-01-30 | 2025-02-13 | 2025-03-20 | 2025-06-16|
| [Lab 2 - CRUD]        | 2025-02-06 | 2025-03-06 | 2025-03-20 | 2025-06-16||
| [Lab 3 - XPATH/XQUERY]| 2025-02-27 | 2025-03-13 | 2025-03-27 | 2025-06-16|

*Please note that Lab 0 is not obligatory, however it is strongly recommended to have done it before Lab 1 is published.*

# SQL Labs
The labs are available in the .sql files, called "lab[lab_number].sql. The labs consists out of filling in the ```SELECT``` queries. You should not remove anything from the file! See example below:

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

## Query Specification Format

What: describes the query, and may become very specific. Read carefully to avoid missing important details.
```sql
/*
What:   Select the names and prices without decimals,
        of all clothing in the category 'Womens Sportswear'
        excluding products supplied by the country of 'Germany'. 
        Order by price descending and group by country.
*/
```

Format: Line brackets are used to show the columns and order. Only queries ordering the columns as specified are accepted.

```sql
/*
What: ...
Format: category_id | product_name | units_in_stock
*/
```

Format: Stars are used to declare name changes for columns. Only queries naming the columns as specified are accepted.
```sql
/*
What: ...
Format: * category * | product_name | * in_stock *
```


# Links and other information
* All labs are handed in using [labres](https://webapps.cs.umu.se/labresults/v2/handin.php?courseid=576)
* Help list for tutoring sessions [Tutorqueue] Link coming soon
* PostgreSQL [documentation](https://www.postgresql.org/docs/14/index.html)
