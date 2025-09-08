import UsuarioAuth from "../../hooks/UsuarioAuth"
import { useNavigate } from "react-router"
import { useEffect } from "react"
import ListTask from "../../components/ListTask"

const Tareas = () => {
    const navigate = useNavigate()
    const session = UsuarioAuth
    useEffect(() => {
        const session = UsuarioAuth()
        if (!session) navigate('/')
    }, [])


    return (
        <div>
            <ListTask/>
        </div>

    );
}

export default Tareas;