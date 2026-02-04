<?php
$host = "sql202.infinityfree.com";
$user = "if0_41024952";
$senha = "DWCNcHbj3ugraN";
$banco = "if0_41024952_bancoseguro";

$conexao = mysqli_connect($host, $user, $senha, $banco);

if (!$conexao) {
    die("Erro na conexão");
}
