<?php
include 'conexao.php';


$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $termo = $data['termo'];
    $tipo = $data['tipo'];
    $definicao = $data['definicao'];
    $exemplo = $data['exemplo'];
    $detalhes = $data['detalhes'];

    $sql = "INSERT INTO termos (termo, tipo, definicao, exemplo, detalhes) 
            VALUES ('$termo', '$tipo', '$definicao', '$exemplo', '$detalhes')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "sucesso"]);
    } else {
        echo json_encode(["status" => "erro", "message" => $conn->error]);
    }
}
?>