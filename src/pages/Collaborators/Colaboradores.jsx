import { useEffect, useState } from "react"
import { supabase } from "../../supabaseClient"

const Colaboradores = () => {
  const [usuarios, setUsuarios] = useState([])
  const [roles, setRoles] = useState([])
  const [departamentos, setDepartamentos] = useState([])

  // Campos para crear usuario
  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [contraseña, setContraseña] = useState("")
  const [rolSeleccionado, setRolSeleccionado] = useState("")
  const [departamentoSeleccionado, setDepartamentoSeleccionado] = useState("")

  // Obtener usuarios existentes
  const fetchUsuarios = async () => {
    const { data, error } = await supabase
      .from("Usuario")
      .select("*, Departamento(name), Usuario_Rol(id_rol)")
    if (error) console.error(error)
    else setUsuarios(data)
  }

  // Obtener roles
  const fetchRoles = async () => {
    const { data, error } = await supabase.from("Rol").select("*")
    if (error) console.error(error)
    else setRoles(data)
  }

  // Obtener departamentos
  const fetchDepartamentos = async () => {
    const { data, error } = await supabase.from("Departamento").select("*")
    if (error) console.error(error)
    else setDepartamentos(data)
  }

  useEffect(() => {
    fetchUsuarios()
    fetchRoles()
    fetchDepartamentos()
  }, [])

  // Crear usuario con rol y departamento
  const handleCrearUsuario = async () => {
    if (
      !nombre.trim() ||
      !correo.trim() ||
      !contraseña.trim() ||
      !rolSeleccionado ||
      !departamentoSeleccionado
    ) {
      alert("Todos los campos son obligatorios")
      return
    }

    // 1. Limpiar correo
    const correoLimpio = correo.trim().toLowerCase()

    // 2. Validar formato de correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!regexCorreo.test(correoLimpio)) {
      alert("El correo no tiene un formato válido (ej: usuario@dominio.com)")
      return
    }

    // 3. Crear usuario en Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: correoLimpio,
      password: contraseña,
    })

    if (authError) {
      console.error("Error en auth:", authError)
      alert(`Error en auth: ${authError.message}`)
      return
    }

    const userId = authData.user?.id
    if (!userId) {
      console.error("No se pudo obtener el ID del usuario de Auth")
      alert("No se pudo crear el usuario en Auth")
      return
    }

    // 4. Insertar en tabla Usuario
    const { data: nuevoUsuario, error: errorUsuario } = await supabase
      .from("Usuario")
      .insert([
        {
          id_usuario: userId, // FK a auth.users
          name: nombre,
          email: correoLimpio,
          password: contraseña,
          estado: "activo",
          id_departamento: departamentoSeleccionado,
        },
      ])
      .select()
      .single()

    if (errorUsuario) {
      console.error("Error en Usuario:", errorUsuario)
      alert(`Error al insertar en Usuario: ${errorUsuario.message}`)
      return
    }

    // 5. Asignar rol
    const { error: errorRol } = await supabase.from("Usuario_Rol").insert([
      {
        id_usuario: nuevoUsuario.id_usuario,
        id_rol: rolSeleccionado,
      },
    ])

    if (errorRol) {
      console.error("Error en rol:", errorRol)
      alert(`Error al asignar rol: ${errorRol.message}`)
      return
    }

    // Resetear campos
    setNombre("")
    setCorreo("")
    setContraseña("")
    setRolSeleccionado("")
    setDepartamentoSeleccionado("")
    fetchUsuarios()
    alert("Usuario creado correctamente")
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Colaboradores</h1>

      {/* Formulario */}
      <div className="mb-6 flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className="border px-2 py-1 rounded"
        />

        {/* Select Departamento */}
        <select
          value={departamentoSeleccionado}
          onChange={(e) => setDepartamentoSeleccionado(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">-- Seleccionar departamento --</option>
          {departamentos.map((d) => (
            <option key={d.id_departamento} value={d.id_departamento}>
              {d.name}
            </option>
          ))}
        </select>

        {/* Select Rol */}
        <select
          value={rolSeleccionado}
          onChange={(e) => setRolSeleccionado(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option value="">-- Seleccionar rol --</option>
          {roles.map((r) => (
            <option key={r.id_rol} value={r.id_rol}>
              {r.nombre}
            </option>
          ))}
        </select>

        <button
          onClick={handleCrearUsuario}
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
        >
          Crear
        </button>
      </div>

      {/* Lista de usuarios */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {usuarios.map((u) => (
          <div key={u.id_usuario} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{u.name}</h2>
            <p>{u.email}</p>
            <p className="text-sm text-gray-600">
              Departamento: {u.Departamento?.name || "Sin asignar"}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Colaboradores


