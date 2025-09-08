import { useEffect, useState } from 'react'
import { useNavigate } from "react-router"
import { supabase } from '../../supabaseClient'
import UsuarioAuth from '../../hooks/UsuarioAuth'
import { FaUser, FaLock } from "react-icons/fa"
import { IoEyeOutline } from "react-icons/io5"

const Autenticacion = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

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
    <div className="flex items-center justify-center min-h-screen bg-gray-100 font-sans ...">
      <div className="bg-[linear-gradient(170deg,rgba(255,255,255,1)_0%,rgba(237,221,237,1)_79%,rgba(250,167,250,1)_100%)] p-8 rounded-xl shadow-lg w-80">
        <h1 className="text-2xl font-bold text-center mb-2">TaskFlow DS</h1>
        <hr className="mb-6 border-gray-400" />

        <form className='font-light'>
          {cargando && <p className="text-center text-sm mb-3">Cargando..</p>}

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm mb-1">Email:</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500">
                <FaUser />
              </span>
              <input
                type="email"
                placeholder="Correo Empresarial"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-2">
            <label className="block text-sm mb-1">Password:</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500">
                <FaLock />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Mínimo 3 caracteres"
                minLength={3}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
              >
                <IoEyeOutline />
              </span>
            </div>
          </div>
          {/* Botones */}
          <br />
          <div className="flex justify-between font-bold">
            <button
              type="button"
              className="bg-[#3667AC] hover:bg-blue-800 text-white p-3 rounded-lg"
            >
              REGISTRARSE
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="text-sm text-center text-gray-800 border-b-2"
            >
              INICIO SESION
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Autenticacion
