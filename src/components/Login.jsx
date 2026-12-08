import { useState } from "react";

function Login({ onIniciarSesion }) {

    const [usuario, setUsuario] = useState("");
    const [clave, setClave] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    async function manejarLogin(evento) {
        evento.preventDefault();

        const datos = {
            usuario: usuario.trim().toLowerCase(),
            clave: clave
        };

        if (!datos.usuario || !datos.clave) {
            setMensaje("Completa todos los campos.");
            return;
        }

        setCargando(true);
        setMensaje("Iniciando sesión...");

        try {

            await onIniciarSesion(datos);

            setUsuario("");
            setClave("");
            setMensaje("¡Bienvenido! Sesión iniciada correctamente.");

        } catch (error) {

            console.error("Error al iniciar sesión:", error);

            if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/wrong-password" ||
                error.code === "auth/user-not-found"
            ) {
                setMensaje("Usuario o contraseña incorrectos.");
            } else {
                setMensaje("No se pudo iniciar sesión. Inténtalo nuevamente.");
            }

        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="login">

            <h2>Iniciar sesión</h2>

            <form onSubmit={manejarLogin}>

                <input
                    type="text"
                    placeholder="Usuario"
                    value={usuario}
                    onChange={(evento) => setUsuario(evento.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Clave"
                    value={clave}
                    onChange={(evento) => setClave(evento.target.value)}
                    required
                />

                <button type="submit" disabled={cargando}>
                    {cargando ? "Ingresando..." : "Iniciar sesión"}
                </button>

                <p>{mensaje}</p>

            </form>

        </div>
    );
}

export default Login;