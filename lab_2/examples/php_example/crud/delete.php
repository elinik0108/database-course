<?php
    require '../database.php';

    Database::deleteProduct($_POST['product_id']);

    header("Location: ..");
?>
