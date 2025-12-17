<?php


class Usuario {
    private $id;
    private $nombre;
    private $correo;
    private $password;
    private $cedula;
    private $telefono;
    private $rol;
    private $estado;
    private $nombreTabla = "usuarios";
    private $conexion;

    function __construct() {
        global $host, $db_name, $user, $pass, $port;
        try {
            $this->conexion = new mysqli($host, $user, $pass, $db_name);
        }
        catch (Exception $e) {
            var_dump($e->getMessage());

        }

    }

    function insertarRegistro($nombre, $correo, $password, $cedula, $telefono, $rol) {
        try {
            // Encriptar la contraseña antes de guardar
            $passwordHash = password_hash($password, PASSWORD_DEFAULT);
            $consulta = "INSERT INTO $this->nombreTabla (nombre, correo, password, cedula, telefono, rol, estado) VALUES (?, ?, ?, ?, ?, ?, 1)";
            $stmt = $this->conexion->prepare($consulta);
            if (!$stmt) {
                throw new Exception("Error prepare insert: " . $this->conexion->error);
            }
            $stmt->bind_param("ssssss", $nombre, $correo, $passwordHash, $cedula, $telefono, $rol);
            if (!$stmt->execute()) {
                throw new Exception("Error execute insert: " . $stmt->error);
            }
            $stmt->close();
        } catch (Exception $e) {
            var_dump($e->getMessage());
        }
    }
    // Obtener usuario por correo (para login)
    function obtenerPorCorreo($correo) {
        try {
            $consulta = "SELECT * FROM $this->nombreTabla WHERE correo = ? AND estado = 1 LIMIT 1";
            $stmt = $this->conexion->prepare($consulta);
            if (!$stmt) {
                throw new Exception("Error prepare obtenerPorCorreo: " . $this->conexion->error);
            }
            $stmt->bind_param("s", $correo);
            $stmt->execute();
            $resultado = $stmt->get_result();
            if ($resultado->num_rows > 0) {
                return $resultado->fetch_assoc();
            } else {
                return false;
            }
        } catch (Exception $e) {
            var_dump($e->getMessage());
            return false;
        }
    }


    function actualizarRegistro($id, $nombre, $correo, $password, $cedula, $telefono, $rol) {
        try {
            $consulta = "UPDATE $this->nombreTabla SET nombre = '$nombre', correo = '$correo', password = '$password', cedula = '$cedula', telefono = '$telefono', rol = '$rol' WHERE id = $id";
            $this->conexion->query($consulta);
        } catch (Exception $e) {
            var_dump($e->getMessage());
        }
    }


    function eliminarRegistro($id) {
        try {
            $consulta = "DELETE FROM $this->nombreTabla WHERE id = '$id'";
            $this->conexion->query($consulta);
        } catch (Exception $e) {
            var_dump($e->getMessage());
        }
    }


    function eliminarLogicoRegistro($id) {
        try {
            $consulta = "UPDATE $this->nombreTabla SET estado = 0 WHERE id = '$id'"; 
            $this->conexion->query($consulta);
        } catch (Exception $e) {
            var_dump($e->getMessage());
        }
    }

    function obtenerRegistros() {
        try {
            $respuesta = [];
            $consulta = "SELECT * FROM $this->nombreTabla WHERE estado = 1";
            $resultado = $this->conexion->query($consulta);
            if ($resultado->num_rows > 0) {
                while ($fila = $resultado->fetch_assoc()) {
                    $respuesta[] = $fila;
                }
            }
            return $respuesta;

        } catch (Exception $e) {
            var_dump($e->getMessage());
        }
    }

    function _destruct() {
        if ($this->conexion) {
            $this->conexion->close();
        }
    }
}

$objUsuario = new Usuario();
// $objUsuario->insertarRegistro('juan','juan@gmail.com','0954345779','0988087656','USUARIO');
// $objUsuario->actualizarRegistro("2", "Alfredo", "alfredo@gmail.com", "0954345000", "0988087000", "USUARIO");
// $objUsuario->eliminarRegistro("2");
// $objUsuario->eliminarLogicoRegistro("4");
// var_dump($objUsuario->obtenerRegistros());

?>