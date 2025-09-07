import UsuarioAuth from "../../hooks/UsuarioAuth"
import { useNavigate } from "react-router"
import { useEffect } from "react"

const Tareas = () => {
    const navigate = useNavigate()
    const session = UsuarioAuth
    useEffect(() => {
        const session = UsuarioAuth()
        if (!session) navigate('/')
    }, [])
    return (<h1>Tareas</h1>);
}

export default Tareas;