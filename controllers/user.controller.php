<?php
include_once("../configurations/db.php");
include_once("../models/user.class.php");

class UsuarioControlador {

    private $user;

    function __construct() {
        $this->user = new Usuario();
    }

    function insertar($nombre, $correo, $password, $cedula, $telefono, $rol) {
        if (!$nombre || !$correo || !$password || !$cedula || !$telefono || !$rol) {
            header("Content-Type: application/json");
            echo json_encode(array("respuesta" => "error", "mensaje" => "Faltan datos obligatorios."));
            exit;
        }
        $this->user->insertarRegistro($nombre, $correo, $password, $cedula, $telefono, $rol);
        header("Content-Type: application/json");
        echo json_encode(array("respuesta" => "ok"));
    }

    function actualizar($id, $nombre, $correo, $password, $cedula, $telefono, $rol) {
        $this->user->actualizarRegistro($id, $nombre, $correo, $password, $cedula, $telefono, $rol);
        header("Content-Type: application/json");
        echo json_encode(array("respuesta" => "ok"));
    }

    // SOLO SE USA UN METODO DE ELIMINACION
    // function eliminar($id) {
    //     $this->user->eliminarRegistro($id);
    //     header("content-type: application/json");
    //     echo json_encode(array("respuesta" => "ok"));
    // }

    function eliminarLogico($id) {
        $this->user->eliminarLogicoRegistro($id);
        header("Content-Type: application/json");
        echo json_encode(array("respuesta" => "ok"));
    }

    function obtenerTodos() {
        header("Content-Type: application/json");
        echo json_encode(array("respuesta" => "ok", "datos" => $this->user->obtenerRegistros()));
    }

}

$objUsuarioControlador = new UsuarioControlador();
$method = $_SERVER['REQUEST_METHOD']; //ajax javascript


// FORMA TRADICIONAL PARA ENTENDER COMO FUNCIONA
switch ($method) {
    case 'GET':
        $objUsuarioControlador->obtenerTodos();
        break;
    case 'POST':
        $objUsuarioControlador->insertar(
            $_POST['nombre'] ?? null,
            $_POST['correo'] ?? null,
            $_POST['password'] ?? null,
            $_POST['cedula'] ?? null,
            $_POST['telefono'] ?? null,
            $_POST['rol'] ?? null
        );
        break;
    case 'PUT':
        $data = file_get_contents("php://input");
        $datos = json_decode($data, true);
        $objUsuarioControlador->actualizar(
            $datos['id'] ?? null,
            $datos['nombre'] ?? null,
            $datos['correo'] ?? null,
            $datos['password'] ?? null,
            $datos['cedula'] ?? null,
            $datos['telefono'] ?? null,
            $datos['rol'] ?? null
        );
        break;
    case 'DELETE':
        $data = file_get_contents("php://input");
        $datos = json_decode($data, true);
        $objUsuarioControlador->eliminarLogico($datos['id'] ?? null);
        break;
    default:
        http_response_code(405);
        echo "Método no permitido";
        break;
}

// // Unificación de datos
// $input = array_merge($_POST, json_decode(file_get_contents("php://input"), true) ?? []);

// switch limpio
// match ($method) {
//     'GET'    => $objUsuarioControlador->obtenerTodos(),
//     'POST'   => $objUsuarioControlador->insertar($input),       // ¡Pasa todo el array!
//     'PUT'    => $objUsuarioControlador->actualizar($input),     // ¡Mucho más limpio!
//     'DELETE' => $objUsuarioControlador->eliminarLogico($input['id']),
//     default  => http_response_code(405),
// };



?>