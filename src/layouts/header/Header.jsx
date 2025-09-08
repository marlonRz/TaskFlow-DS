import { useEffect, useState } from "react";
import { NavLink } from "react-router"
import { FaUser, FaSignOutAlt } from "react-icons/fa";
import { supabase } from "../../supabaseClient";

const Header = () => {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [rol, setRol] = useState(null);

  useEffect(() => {
    const fetchUsuarioYRol = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user?.id) {
        const idUsuario = session.user.id; 

        const { data: usuarioData } = await supabase
          .from("Usuario")
          .select("name")
          .eq("id_usuario", idUsuario)
          .single();

        setNombreUsuario(usuarioData?.name || "Invitado");

        // 2. Buscar el rol del usuario con join
        const { data: rolData, error } = await supabase
          .from("Usuario_Rol")
          .select(`
            Rol ( nombre )
          `)
          .eq("id_usuario", idUsuario)
          .single();

        if (error) {
          console.error("Error obteniendo rol:", error.message);
        } else {
          setRol(rolData?.Rol?.nombre || "Colaborador");
        }
      }
    };

    fetchUsuarioYRol();
  }, []);

  return (
    <aside className="w-60 h-screen bg-white shadow-md flex flex-col justify-between">
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold text-[#3667AC] p-4">TaskFlow DS</h1>

        {/* Menú */}
        <nav className="mt-6 flex flex-col space-y-4 px-4 font-extralight">
          {/* SOLO ADMIN */}
          {rol === "Administrador" && (
            <>
              <NavLink to="/Task" className="block py-2 border-b border-[#3667AC]">
                TASKS
              </NavLink>
              <NavLink to="/Departaments" className="block py-2 border-b border-[#3667AC]">
                DEPARTAMENTS
              </NavLink>
              <NavLink to="/Collaborators" className="block py-2 border-b border-[#3667AC]">
                COLLABORATORS
              </NavLink>
            </>
          )}

          {/* SOLO COLABORADOR */}
          {rol === "Colaborador" && (
            <NavLink to="/Task" className="block py-2 border-b border-[#3667AC]">
              TASKS
            </NavLink>
          )}
        </nav>
      </div>

      {/* Usuario y Logout */}
      <div className="px-4 mb-6 flex justify-between items-center space-y-4">
        <button
          className="text-2xl"
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = "/";
          }}
        >
          <FaSignOutAlt />
        </button>
        <div className="flex flex-col items-center">
          <FaUser className="text-4xl" />
          <span className="text-sm mt-1">{nombreUsuario || "Cargando..."}</span>
          <span className="text-xs text-gray-500">{rol}</span>
        </div>
      </div>
    </aside>
  );
};

export default Header;

