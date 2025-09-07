import UsuarioAuth from "../../hooks/UsuarioAuth";
import { useNavigate } from "react-router";
import { useEffect } from "react";

const Panel = () => {
    const navigate = useNavigate()
    const session = UsuarioAuth
    useEffect(() => {
        const session = UsuarioAuth()
        if (!session) navigate('/')
    }, [])
    return (<h1>HOla</h1>);
}

export default Panel;