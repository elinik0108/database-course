<?php
    require 'database.php';

    $products = Database::getProducts();
?>
<html>
    <head>
        <style>
            table, th, td {
              border: 1px solid black;
            }
            input {
                height: 15px;
                margin-bottom:5px;
            }

            .controls {
                display: flex;
            }

            .controls > div {
                margin: 2em;
            }
        </style>
    </head>
    <body>
        <h2>Northwind product sample interface</h2>
        <div class="controls">
            <div>
                <h3>Update/Create</h3>
                <form method='post' action="crud/update.php">
                    <div>
                        <label>Product id</label> 
                        <input type='number' name='product_id'>
                    </div>
                    <div>
                        <label>Product name</label> 
                        <input type='text' name='product_name'>
                    </div>
                    <div>
                        <label>Units in stock</label> 
                        <input type='number' name='units_in_stock'>
                    </div>
                    <div>
                        <button>Create/Update</button>
                    </div>
                </form>
            </div>
            <div>
                <h3>Delete</h3>
                <form method='post' action='crud/delete.php'>
                    <label>Product id</label> 
                    <input type='number' name='product_id'>
                    <button>Delete</button>
                </form>
            </div>
        </div>
        <div class="controls">
            <div>
                <h3>Read</h3>
                <table>
                    <tr>
                        <th>Product id</th>
                        <th>Name</th>
                        <th>Units in stock</th>
                    </tr>
                    <?php foreach ($products as $p):?>
                    <tr>
                        <td>
                            <?=$p->product_id?>
                        </td>
                        <td>
                            <?=$p->product_name?>
                        </td>
                        <td>
                            <?=$p->units_in_stock?>
                        </td>
                    </tr>
                    <?php endforeach;?>
                </table>
            </div>
        </div>
    </body>
</html>
