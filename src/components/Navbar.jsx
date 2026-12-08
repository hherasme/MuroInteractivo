function Navbar({ usuarioAutenticado, onSeleccionarVista }) {
    return (
        <header className="navbar">
            <div className="navbar-contenido">
                <a href="#inicio" className="marca" onClick={() => onSeleccionarVista(null)}>
                    Muro Interactivo
                </a>

                <nav>
                    <a href="#muro" onClick={() => onSeleccionarVista(null)}>Muro</a>

                    {!usuarioAutenticado && (
                        <>
                            <a href="#login" onClick={() => onSeleccionarVista("login")}>
                                {"Iniciar sesi\u00f3n"}
                            </a>

                            <a href="#registro" className="boton-nav" onClick={() => onSeleccionarVista("registro")}>
                                Crear usuario
                            </a>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
