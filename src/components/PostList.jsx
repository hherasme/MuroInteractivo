function PostList({ publicaciones }) {

    if (publicaciones.length === 0) {
        return (
            <div className="mensaje-vacio">
                <h3>¡Bienvenido al Muro Interactivo!</h3>

                <p>
                    Todavía no hay publicaciones.
                    ¡Sé el primero en compartir algo!
                </p>
            </div>
        );
    }

    return (
        <div className="lista-publicaciones">

            {publicaciones.map((publicacion) => (

                <article className="tarjeta-publicacion" key={publicacion.id}>

                    <div className="publicacion-autor">
                        <strong>{publicacion.autor}</strong>
                    </div>

                    <p>{publicacion.mensaje}</p>

                    <small>
                        {publicacion.fecha?.toDate
                            ? publicacion.fecha.toDate().toLocaleString("es-DO")
                            : "Registrando fecha..."}
                    </small>

                </article>

            ))}

        </div>
    );
}

export default PostList;