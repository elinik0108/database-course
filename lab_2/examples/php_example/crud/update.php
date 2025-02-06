<?php
    require '../database.php';

    Database::updateProduct($_POST['product_id'],
                            $_POST['product_name'],
                            $_POST['units_in_stock']);

    header("Location: ..");
?>
