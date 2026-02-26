<?php

class Database {
    private static ?PDO $instance = null;

    private const HOST = 'localhost';
    private const PORT = 3306;
    private const DB_NAME = 'portfolio_db';
    private const USERNAME = 'root';
    private const PASSWORD = '';

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
                self::HOST,
                self::PORT,
                self::DB_NAME
            );

            self::$instance = new PDO($dsn, self::USERNAME, self::PASSWORD, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]);
        }

        return self::$instance;
    }
}
