import Navbar from "./components/Navbar";
import "./App.css";
import Register from "./components/Register";
import { useState, useEffect } from "react";
import Login from "./components/Login";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

import { auth, db } from "./services/firebase";

import {
    createUserWithEmailAndPassword,
    deleteUser,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "firebase/auth";

import {
    doc,
    setDoc,
    serverTimestamp,
    collection,
    addDoc,
    onSnapshot,
    orderBy,
    query
} from "firebase/firestore";

function App() {
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [vistaAcceso, setVistaAcceso] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargandoPublicaciones, setCargandoPublicaciones] = useState(true);
  const [errorPublicaciones, setErrorPublicaciones] = useState("");

  useEffect(() => {

    const cancelarEscucha = onAuthStateChanged(auth, (usuario) => {

        setUsuarioActual(usuario);
        setCargandoSesion(false);

    });

    return () => cancelarEscucha();

}, []);

useEffect(() => {

    // Seleccionar la colección publicaciones
    const referenciaPublicaciones = collection(db, "publicaciones");

    // Ordenar las publicaciones por fecha, de más reciente a más antigua
    const consulta = query(
        referenciaPublicaciones,
        orderBy("fecha", "desc")
    );

    // Escuchar los cambios de Firestore
    const cancelarEscucha = onSnapshot(
        consulta,

        (snapshot) => {

            const datos = snapshot.docs.map((documento) => ({
                id: documento.id,
                ...documento.data()
            }));

            setPublicaciones(datos);
            setCargandoPublicaciones(false);
            setErrorPublicaciones("");

        },

        (error) => {

            console.error("Error al cargar publicaciones:", error);

            setErrorPublicaciones("No se pudieron cargar las publicaciones.");
            setCargandoPublicaciones(false);

        }
    );

    // Cancelar la escucha cuando App se desmonte
    return () => cancelarEscucha();

}, []);

  async function registrarUsuario(datos) {

    // Crear un identificador interno a partir del usuario
    const emailInterno = `${datos.usuario}@murointeractivo.app`;

    // Crear la cuenta en Firebase Authentication
    const credencial = await createUserWithEmailAndPassword(
        auth,
        emailInterno,
        datos.clave
    );

    try {

        // Guardar el perfil en Firestore
        await setDoc(doc(db, "usuarios", credencial.user.uid), {

            usuario: datos.usuario,
            nombre: datos.nombre,
            apellido: datos.apellido,
            uid: credencial.user.uid,
            creadoEn: serverTimestamp()

        });
        return true;

    } catch (error) {

        // Si falla Firestore, intentar eliminar la cuenta recién creada
        try {
            await deleteUser(credencial.user);
        } catch (errorEliminar) {
            console.error("No se pudo revertir la cuenta:", errorEliminar);
        }

        throw error;
    }

}

async function iniciarSesion(datos) {

    // Convertir el usuario en el identificador interno
    const emailInterno = `${datos.usuario.trim().toLowerCase()}@murointeractivo.app`;

    // Autenticar al usuario con Firebase
    await signInWithEmailAndPassword(
        auth,
        emailInterno,
        datos.clave
    );
  }

async function cerrarSesion() {

    try {

        await signOut(auth);

    } catch (error) {

        console.error("Error al cerrar sesión:", error);

    }
}

async function publicarMensaje(mensaje) {

    // Comprobar que existe una sesión activa
    if (!usuarioActual) {
        throw new Error("Debes iniciar sesión para publicar.");
    }

    // Obtener el nombre de usuario de la cuenta
    const autor = usuarioActual.email
        ?.split("@")[0] || "Usuario";

    // Guardar la publicación en Firestore
    await addDoc(collection(db, "publicaciones"), {

        mensaje: mensaje,

        autor: autor,

        uid: usuarioActual.uid,

        fecha: serverTimestamp()

    });

}


    return (
    <div className="app">

        <Navbar
            usuarioAutenticado={Boolean(usuarioActual)}
            onSeleccionarVista={setVistaAcceso}
        />

        <main className="contenedor">

            <section id="inicio" className="presentacion">

                <span className="etiqueta">
                    COMUNIDAD ITLA
                </span>

                <h1>
                    Un espacio para compartir ideas.
                </h1>

                <p>
                    Comparte tus pensamientos, conoce nuevas ideas
                    y participa en nuestra comunidad.
                </p>

            </section>

            {cargandoSesion ? (

                <section className="muro">
                    <p>Comprobando sesión...</p>
                </section>

            ) : usuarioActual ? (

                <section className="muro">

                    <h2>Sesión iniciada</h2>

                    <p>
                        Bienvenido, <strong>
                            {usuarioActual.email.split("@")[0]}
                        </strong>
                    </p>

                    <button
                        type="button"
                        className="boton-salir"
                        onClick={cerrarSesion}
                    >
                        Cerrar sesión
                    </button>

                    <PostForm onPublicar={publicarMensaje} />

                </section>

            ) : vistaAcceso === "login" ? (
                <section id="login" className="muro">
                    <Login onIniciarSesion={iniciarSesion} />
                </section>
            ) : vistaAcceso === "registro" ? (
                <section id="registro" className="muro">
                    <Register onRegistrar={registrarUsuario} />
                </section>
            ) : null}

            <section id="muro" className="muro">

                <div className="encabezado-muro">

                    <h2>Publicaciones recientes</h2>

                    <p>
                        Descubre lo que comparte nuestra comunidad.
                    </p>

                </div>

                {cargandoPublicaciones ? (

                 <p>Cargando publicaciones...</p>

                 ) : errorPublicaciones ? (

                 <p>{errorPublicaciones}</p>

                 ) : (

                  <PostList publicaciones={publicaciones} />

                )}

            </section>

        </main>

    </div>
);

}

export default App;
