import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [usuarios, setUsuarios] = useState([]);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  // OBTENER USUARIOS
  useEffect(() => {

    obtenerUsuarios();

  }, []);

  const obtenerUsuarios = async () => {

    try {

      const response =
        await axios.get("http://localhost:3001/api/usuarios");

      setUsuarios(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  // GUARDAR Y ACTUALIZAR
  const guardarUsuario = async () => {

    if (nombre === "" || correo === "") {

      alert("❌ Debes completar todos los campos");
      return;

    }

    try {

      // AGREGAR
      if (editandoId === null) {

        await axios.post(
          "http://localhost:3001/api/usuarios",
          {
            nombre,
            correo
          }
        );

        alert("✅ Usuario agregado correctamente");

      }

      // ACTUALIZAR
      else {

        await axios.put(
          `http://localhost:3001/api/usuarios/${editandoId}`,
          {
            nombre,
            correo
          }
        );

        alert("✅ Usuario actualizado correctamente");

      }

      // LIMPIAR
      setNombre("");
      setCorreo("");
      setEditandoId(null);

      obtenerUsuarios();

    } catch (error) {

      alert("❌ Error al guardar usuario");

    }

  };

  // EDITAR
  const cargarEditar = (usuario) => {

    setNombre(usuario.nombre);
    setCorreo(usuario.correo);
    setEditandoId(usuario.id);

  };

  // CANCELAR EDICIÓN
  const cancelarEdicion = () => {

    setNombre("");
    setCorreo("");
    setEditandoId(null);

  };

  // ELIMINAR
  const eliminarUsuario = async (id) => {

    const confirmar =
      window.confirm("¿Seguro que quieres eliminar este usuario?");

    if (!confirmar) return;

    try {

      await axios.delete(
        `http://localhost:3001/api/usuarios/${id}`
      );

      alert("✅ Usuario eliminado correctamente");

      obtenerUsuarios();

    } catch (error) {

      alert("❌ Error al eliminar usuario");

    }

  };

  return (

    <div style={styles.contenedor}>

      {/* TÍTULO */}

      <h1 style={styles.titulo}>
        🚀 Proyecto Full Stack Web II
      </h1>

      {/* SUBTÍTULO */}

      <h2 style={styles.subtitulo}>
        ✅ React + Node.js + MySQL funcionando correctamente
      </h2>

      {/* FORMULARIO */}

      <div style={styles.formulario}>

        <h2>
          {
            editandoId === null
              ? "➕ Registrar usuario"
              : "✏️ Editar usuario"
          }
        </h2>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={guardarUsuario}
          style={styles.botonGuardar}
        >

          {
            editandoId === null
              ? "Guardar usuario"
              : "Actualizar usuario"
          }

        </button>

        {
          editandoId !== null && (

            <button
              onClick={cancelarEdicion}
              style={styles.botonCancelar}
            >

              Cancelar edición

            </button>

          )
        }

      </div>

      {/* LISTA */}

      <h2 style={{
        marginBottom: "20px"
      }}>
        👥 Usuarios registrados
      </h2>

      <div style={styles.lista}>

        {
          usuarios.map((usuario) => (

            <div
              key={usuario.id}
              style={styles.card}
            >

              <h3>
                ID: {usuario.id}
              </h3>

              <p>
                👤 {usuario.nombre}
              </p>

              <p>
                📧 {usuario.correo}
              </p>

              <div>

                <button
                  onClick={() => cargarEditar(usuario)}
                  style={styles.botonEditar}
                >
                  Editar
                </button>

                <button
                  onClick={() => eliminarUsuario(usuario.id)}
                  style={styles.botonEliminar}
                >
                  Eliminar
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );

}

// ESTILOS

const styles = {

  contenedor: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "40px",
    fontFamily: "Arial"
  },

  titulo: {
    fontSize: "45px",
    marginBottom: "10px",
    textShadow: "0 0 15px rgba(255,255,255,0.3)"
  },

  subtitulo: {
    color: "#4ade80",
    marginBottom: "35px",
    textAlign: "center"
  },

  formulario: {
    background: "#1e293b",
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    marginBottom: "35px",
    boxShadow: "0 0 12px rgba(0,0,0,0.4)"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "none",
    fontSize: "15px",
    boxSizing: "border-box"
  },

  botonGuardar: {
    width: "100%",
    padding: "10px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "10px"
  },

  botonCancelar: {
    width: "100%",
    padding: "10px",
    background: "#64748b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  lista: {
    width: "100%",
    maxWidth: "600px"
  },

  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)"
  },

  botonEditar: {
    padding: "10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    marginRight: "10px"
  },

  botonEliminar: {
    padding: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }

};

export default App;