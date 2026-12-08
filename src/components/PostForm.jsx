import { useState } from "react";

function PostForm({ onPublicar }) {

    const [mensaje, setMensaje] = useState("");
    const [estado, setEstado] = useState("");
    const [publicando, setPublicando] = useState(false);

    async function manejarPublicacion(evento) {
        evento.preventDefault();

        const texto = mensaje.trim();

        if (!texto) {
            setEstado("Escribe algo antes de publicar.");
            return;
        }

        setPublicando(true);
        setEstado("Publicando...");

        try {

            await onPublicar(texto);

            setMensaje("");
            setEstado("¡Publicación realizada correctamente!");

        } catch (error) {

            console.error("Error al publicar:", error);
            setEstado("No se pudo publicar el mensaje.");

        } finally {
            setPublicando(false);
        }
    }

    return (
        <div className="formulario-publicacion">

            <h2>Comparte algo con la comunidad</h2>

            <form onSubmit={manejarPublicacion}>

                <textarea
                    placeholder="¿Qué estás pensando?"
                    value={mensaje}
                    onChange={(evento) => setMensaje(evento.target.value)}
                    maxLength={1000}
                    rows={4}
                    required
                />

                <div className="publicacion-acciones">

                    <span>{mensaje.length}/1000</span>

                    <button type="submit" disabled={publicando}>
                        {publicando ? "Publicando..." : "Publicar"}
                    </button>

                </div>

                <p>{estado}</p>

            </form>

        </div>
    );
}

export default PostForm;