<?php

class Product {
    public $product_id;
    public $product_name;
    public $units_in_stock;
}

class Database {

    // TODO: Update these to match your database configuration
    public static $host = 'postgres.cs.umu.se';
    public static $db = 'YOUR_DATABASE';
    public static $user = 'YOUR_USERNAME';
    public static $pass = 'YOUR_PASSWORD';

    private static $pdo;

    static function initDBConnection() {
        if (isset(Database::$pdo)) {
            return;
        }

        $dsn = "pgsql:host=".Database::$host.";dbname=".Database::$db;

        try {
            Database::$pdo = new PDO($dsn, Database::$user, Database::$pass);
            Database::$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (\PDOException $e) {
            throw new \PDOException($e->getMessage(), (int)$e->getCode());
        }
    }

    public static function getProducts() {
        Database::initDBConnection();

        $stm = Database::$pdo->prepare("SELECT product_id, product_name, units_in_stock
                                            FROM products 
                                        ORDER BY product_id");

        $stm->setFetchMode(PDO::FETCH_CLASS, 'Product');
        $stm->execute();

        return $stm->fetchAll();
    }

    public static function deleteProduct($product_id) {
        Database::initDBConnection();

        $stm = Database::$pdo->prepare('DELETE FROM products WHERE product_id = :pid');
        $stm->execute(['pid' => $product_id]);
    }

    public static function updateProduct($product_id, $product_name, $units_in_stock) {
        Database::initDBConnection();

        $stm = database::$pdo->prepare('INSERT INTO products(product_id, product_name, units_in_stock, discontinued)
                                            VALUES(:pid, :pname, :units, 0)
                                            ON CONFLICT(product_id) DO
                                                UPDATE
                                                    SET product_name = :pname,
                                                    units_in_stock = :units');
        $stm->execute(['pname' => $product_name, 'units' => $units_in_stock, 'pid' => $product_id]);
    }
}
?>
