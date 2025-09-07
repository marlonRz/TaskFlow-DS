import { useState } from 'react'
import {useNavigate} from "react-router"
import { supabase } from '../../supabaseClient'

const Register = () => {
    const navigate = useNavigate()
    const [correo, setCorreo] = useState('')
    const [contrasena, setContrasena] = useState('')
    const [cargando, setCargando] = useState(false)

    const handleSubmit = async () => {
        setCargando(true)
        try {
            if (correo == "" || contrasena == "") {
                alert('Por favor, Completa los campos')
                setCargando(false)
                return
            }
             const { error } = await supabase.auth.signInWithPassword({ correo, contrasena })
            if (error) throw error
            setTimeout(() => navigate("/Panel"), 1000)
        } catch (error) {
            console.log(error)
        }finally {setCargando(false)}
    }


    return (
        <div>
            <h1>Iniciar Sesion</h1>
            <form>
            {cargando && <p>Cargando..</p>}
                <div>
                    <label>Correo:</label>
                    <input
                        name="correo"
                        type="email"
                        onChange={(e) => setCorreo(e.target.value)}
                        placeholder="Correo Empresarial"
                    />
                </div>

                <div>
                    <label>Contraseña:</label>
                    <input
                        name="contrasena"
                        type="password"
                        onChange={(e) => setContrasena(e.target.value)}
                        placeholder="Mínimo 3 caracteres"
                        minLength={3}
                    />
                </div>

                <button
                    type="button"
                    onClick={handleSubmit}

                >
                    iniciar sesion
                </button>
            </form>
        </div>
    );
}

export default Register;