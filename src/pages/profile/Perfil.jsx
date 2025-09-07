import { useState, useEffect } from 'react'
import supabase from '../../supabaseClient'

const Perfil = () => {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    // Obtener sesión actual
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUsuario(session?.usuario ?? null)
      setCargando(false)
    }

    getSession()

    // Escuchar cambios en la autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUsuario(session?.usuario ?? null)
        setCargando(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (cargando) return <div>Cargando...</div>

  if (!usuario) return <div>No has iniciado sesión</div>

  return (
    <div >
      <h2>Perfil de Usuario</h2>
      <p><strong>Email:</strong> {usuario.correo}</p>
      <p><strong>ID:</strong> {usuario.id}</p>
      <button onClick={handleSignOut}>
        Cerrar Sesión
      </button>
    </div>
  )
}

export default Perfil