<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "db_lexicon";

// 1. Criar a conexão
$conn = new mysqli($host, $user, $pass, $dbname);

// 2. Verificar se houve erro
if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
}

// 3. Ajustar acentuação (MUITO IMPORTANTE)
$conn->set_charset("utf8mb4");

// Opcional: apenas para você saber que funcionou durante os testes
// echo "Conectado com sucesso!"; 
?>