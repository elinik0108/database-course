SELECT 'Query 0'; 
-- Select the product names of all products


SELECT 'Query 1'; 
/*
    What:       Select the product names and their category for products with a supplier
                located in Sweden.
    Format:     | product_name | category_id | country |
*/



SELECT 'Query 2'; 
/*
    What:       Select the product name and the name of their supplier in the
                categories 'Meat/Poultry', 'Seafood' or 'Produce'.
    Format:     | product_name | company_name | category_name |
*/



SELECT 'Query 3'; 
/*
    What:       Select the product names and unit prices of all products in the category
                'Seafood' excluding products supplied by the country of 'Japan'.
                Order by unit price descending.
    Format:     | product_name | unit_price | category_name | country |
*/



SELECT 'Query 4'; 
/*
    What:       Retrieve the names of employees who have the phrase "BA degree" or "BS degree" in their note.
    Format:     | first_name | last_name | notes |
*/



SELECT 'Query 5'; 
/*
    What:       Retrieve the number of orders placed by each customer and ordered by the number of orders for
                each customer in descending order.
                OBS: There exists orders for which customer_id is NULL, include these and let customer_id be NULL.
    Format:     | customer_id | * order_count * |
*/



SELECT 'Query 6'; 
/*

    What:       Repeat query 5 but only report for customers with more than 5 orders who are not in Venezuela, 
                Brazil or Argentina.
    Format:     | customer_id | country | * order_count * |
*/



SELECT 'Query 7'; 
/*
    What:       List the product name and category of the products which have no orders between 1996-07-10 and 1996-09-09.
                Exclude duplicates and order by product_name ascending.
    Format:     | product_name | category_name | 
*/


SELECT 'Query 8';
/*
    What:       Show the number of orders per employee for order dates between 1996-07-01 and 1996-07-15.
                If the answer is 0 for an employee, include that in the answer.
    Format:     | employee_id | * order_count * | 
*/


SELECT 'Query 9';
/*
    What:       For each product report their current unit price and the max, min, average, median and count of unit prices from actual orders.
                (Hint use PostgreSQL's PERCENTILE_CONT(0.5) to calculate median)
    Format:     | product_id | unit_price | * max_price * | * min_price * | * average * | * median * | * price_count * |
*/


SELECT 'Query 10';
/*  
    What:       Give names and who they report to of all the employees under the authority of Andrew Fuller.  
                Note that if we added additional employees that were any level below Andrew, they should be included in this result  
    Format:     | first_name | last_name | * reports_to * |  
*/ 