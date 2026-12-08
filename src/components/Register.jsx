import { useState } from "react";

function Register({ onRegistrar }) {

    const [usuario, setUsuario] = useState("");
    const [clave, setClave] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");

    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarRegistro(evento) {
        evento.preventDefault();

        const datos = {
            usuario: usuario.trim().toLowerCase(),
            clave,
            nombre: nombre.trim(),
            apellido: apellido.trim()
        };

        if (!/^[a-z0-9._-]{3,20}$/.test(datos.usuario)) {
            setMensaje("El usuario debe tener entre 3 y 20 caracteres.");
            return;
        }

        if (datos.clave.length < 6) {
            setMensaje("La clave debe tener al menos 6 caracteres.");
            return;
        }

        setCargando(true);
        setMensaje("Registrando usuario...");

        try {
            await onRegistrar(datos);

            setUsuario("");
            setClave("");
            setNombre("");
            setApellido("");

            setMensaje("¡Cuenta creada correctamente!");

        } catch (error) {
            console.error("Error al registrar:", error);

            if (error.code === "auth/email-already-in-use") {
                setMensaje("Este nombre de usuario ya está registrado.");
            } else if (error.code === "auth/weak-password") {
                setMensaje("La contraseña es demasiado débil.");
            } else if (error.code === "permission-denied") {
                setMensaje("No tienes permiso para guardar el perfil.");
            } else {
                setMensaje("No se pudo completar el registro.");
            }

        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="registro">

            <h2>Crear una cuenta</h2>

            <form onSubmit={manejarRegistro}>

                <input
                    type="text"
                    placeholder="Usuario"
                    value={usuario}
                    onChange={(evento) => setUsuario(evento.target.value)}
                    minLength={3}
                    maxLength={20}
                    required
                />

                <input
                    type="password"
                    placeholder="Clave"
                    value={clave}
                    onChange={(evento) => setClave(evento.target.value)}
                    minLength={6}
                    required
                />

                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(evento) => setNombre(evento.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Apellido"
                    value={apellido}
                    onChange={(evento) => setApellido(evento.target.value)}
                    required
                />

                <button type="submit" disabled={cargando}>
                    {cargando ? "Registrando..." : "Registrarme"}
                </button>

                <p>{mensaje}</p>

            </form>

        </div>
    );
}

export default Register;