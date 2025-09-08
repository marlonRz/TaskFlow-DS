import { useLocation } from "react-router";

const Topbar = () => {
  const location = useLocation();

  // Mapeamos cada ruta con el título
  const titles = {
    "/panel": "DASHBOARD",
    "/task": "TASKS",
    "/departaments": "DEPARTAMENTS",
    "/collaborators": "COLLABORATORS",
  };

  // Obtenemos el título según la ruta actual
  const pageTitle = titles[location.pathname] || "DASHBOARD";

  return (
    <header className="w-full h-14 bg-white shadow-sm flex items-center justify-between px-6 border-b">
      {/* Título de la página */}
      <h2 className="text-lg font-bold text-[#3667AC]">{pageTitle}</h2>

      {/* Sección derecha */}
      <div className="flex items-center space-x-4">
        <span className="uppercase text-sm font-semibold">TO EXPIRE</span>
      </div>
    </header>
  );
};

export default Topbar;
