const UsuarioAuth = () => {
    try {
        const _localStorage = localStorage.getItem('sb-zetdttlerdxvtmjkifrw-auth-token') ?? ''
        if (_localStorage) {
            const sesion = _localStorage ? JSON.parse(_localStorage): null
            return sesion
        }
    } catch (error) {
        console.log(error)
    }
    return null
}
 
export default UsuarioAuth;