import { useEffect, useState } from 'react'
import { useNavigate } from "react-router"
import { supabase } from '../../supabaseClient'
import UsuarioAuth from '../../hooks/UsuarioAuth'

const Autenticacion = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)

  useEffect(() => {
    const sesion = UsuarioAuth()
    if (sesion) {
      redirigirPorRol(sesion.user.id)
    }
  }, [])

  const handleSubmit = async () => {
    setCargando(true)
    try {
      if (email === "" || password === "") {
        alert('Por favor, completa los campos')
        setCargando(false)
        return
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
      })

      if (error) throw error

      // Usuario autenticado → consultamos el rol
      if (data?.user) {
        await redirigirPorRol(data.user.id)
      }

    } catch (error) {
      console.log("Error al iniciar sesión:", error.message)
      alert("Credenciales incorrectas")
    } finally {
      setCargando(false)
    }
  }

  const redirigirPorRol = async (idUsuario) => {
    // Buscar en la tabla intermedia Usuario_Rol
    const { data, error } = await supabase
      .from("Usuario_Rol")
      .select("id_rol, Rol(nombre)")   // asumiendo que tu tabla Rol tiene un campo "nombre"
      .eq("id_usuario", idUsuario)
      .single()

    if (error) {
      console.error("Error obteniendo rol:", error)
      navigate("/") // fallback
      return
    }

    const rol = data?.Rol?.nombre

    switch (rol) {
      case "Administrador":
        navigate("/Panel")
        break
      case "Colaborador":
        navigate("/Task")
        break
      default:
        navigate("/") // por defecto
    }
  }

  return (
    <div>
      <h1>Iniciar Sesión</h1>
      <form>
        {cargando && <p>Cargando..</p>}
        <div>
          <label>Correo:</label>
          <input
            name="email"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo Empresarial"
          />
        </div>

        <div>
          <label>Contraseña:</label>
          <input
            name="password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 3 caracteres"
            minLength={3}
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
        >
          Iniciar Sesión
        </button>
      </form>
    </div>
  )
}

export default Autenticacion
