import { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"

const ListTask = () => {
  const [task, setTask] = useState([])
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(false)

  const [editTaskId, setEditTaskId] = useState(null)
  const [editTitulo, setEditTitulo] = useState("")
  const [editDescripcion, setEditDescripcion] = useState("")
  const [editEstado, setEditEstado] = useState("")
  const [editFecha, setEditFecha] = useState("")

  // Para nueva tarea
  const [newTitulo, setNewTitulo] = useState("")
  const [newDescripcion, setNewDescripcion] = useState("")
  const [newEstado, setNewEstado] = useState("Pendiente")
  const [newFecha, setNewFecha] = useState("")

  const fetchTask = async () => {
    setCargando(true)
    try {
      const { data, error } = await supabase.from("Tarea").select("*")
      if (error) throw error
      setTask(data)
    } catch (err) {
      setError(err)
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    fetchTask()
  }, [])

  // Eliminar tarea
  const handleDelete = async (id) => {
    try {
      const { error } = await supabase.from("Tarea").delete().eq("id_tarea", id)
      if (error) throw error
      setTask(task.filter((t) => t.id_tarea !== id))
    } catch (err) {
      setError(err)
    }
  }

  // Guardar edición
  const handleEditSave = async (id) => {
    try {
      const { error } = await supabase
        .from("Tarea")
        .update({
          titulo: editTitulo,
          descripcion: editDescripcion,
          estado: editEstado,
          fecha_vencimiento: editFecha,
        })
        .eq("id_tarea", id)

      if (error) throw error

      setTask(
        task.map((t) =>
          t.id_tarea === id
            ? { ...t, titulo: editTitulo, descripcion: editDescripcion, estado: editEstado, fecha_vencimiento: editFecha }
            : t
        )
      )
      setEditTaskId(null)
    } catch (err) {
      setError(err)
    }
  }

  const handleCancelEdit = () => {
    setEditTaskId(null)
  }

  // Crear nueva tarea
const handleAddTask = async () => {
  if (!newTitulo.trim() || !newFecha.trim()) return
  try {
    // obtener usuario autenticado
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError) throw userError

    const { data, error } = await supabase
      .from("Tarea")
      .insert([
        {
          titulo: newTitulo,
          descripcion: newDescripcion,
          estado: newEstado,
          fecha_vencimiento: newFecha,
          id_usuario: user.id, // 👈 aquí mandamos el usuario logueado
        },
      ])
      .select()

    if (error) throw error

    setTask([...task, ...data])
    setNewTitulo("")
    setNewDescripcion("")
    setNewEstado("Pendiente")
    setNewFecha("")
  } catch (err) {
    setError(err)
  }
}
  // Dar color al estado
  const estadoClass = (estado) => {
    switch (estado) {
      case "Listo":
        return "bg-green-100 text-green-800 px-3 py-1 rounded-md text-sm font-medium"
      case "Bloqueado":
        return "bg-red-100 text-red-800 px-3 py-1 rounded-md text-sm font-medium"
      case "En revisión":
        return "bg-yellow-100 text-yellow-800 px-3 py-1 rounded-md text-sm font-medium"
      case "Finalizado":
        return "bg-blue-100 text-blue-800 px-3 py-1 rounded-md text-sm font-medium"
      default:
        return "bg-gray-100 text-gray-800 px-3 py-1 rounded-md text-sm font-medium"
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Preparación de conferencia</h1>

      {/* Nueva tarea */}
      <div className="mb-6 flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Título"
          value={newTitulo}
          onChange={(e) => setNewTitulo(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="text"
          placeholder="Descripción"
          value={newDescripcion}
          onChange={(e) => setNewDescripcion(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="date"
          value={newFecha}
          onChange={(e) => setNewFecha(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <select
          value={newEstado}
          onChange={(e) => setNewEstado(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          <option>Pendiente</option>
          <option>Listo</option>
          <option>Bloqueado</option>
          <option>En revisión</option>
          <option>Finalizado</option>
        </select>
        <button
          onClick={handleAddTask}
          className="bg-[#3667AC]  text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Agregar
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {error && <p className="text-red-500">{error.message}</p>}

      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600">
              <th className="p-3 border-b">Título</th>
              <th className="p-3 border-b">Descripción</th>
              <th className="p-3 border-b">Fecha vencimiento</th>
              <th className="p-3 border-b">Estado</th>
              <th className="p-3 border-b">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {task.map((t) => (
              <tr key={t.id_tarea} className="hover:bg-gray-50">
                {editTaskId === t.id_tarea ? (
                  <>
                    <td className="p-3 border-b">
                      <input
                        type="text"
                        value={editTitulo}
                        onChange={(e) => setEditTitulo(e.target.value)}
                        className="border px-2 py-1 rounded"
                      />
                    </td>
                    <td className="p-3 border-b">
                      <input
                        type="text"
                        value={editDescripcion}
                        onChange={(e) => setEditDescripcion(e.target.value)}
                        className="border px-2 py-1 rounded"
                      />
                    </td>
                    <td className="p-3 border-b">
                      <input
                        type="date"
                        value={editFecha}
                        onChange={(e) => setEditFecha(e.target.value)}
                        className="border px-2 py-1 rounded"
                      />
                    </td>
                    <td className="p-3 border-b">
                      <select
                        value={editEstado}
                        onChange={(e) => setEditEstado(e.target.value)}
                        className="border px-2 py-1 rounded"
                      >
                        <option>Pendiente</option>
                        <option>Listo</option>
                        <option>Bloqueado</option>
                        <option>En revisión</option>
                        <option>Finalizado</option>
                      </select>
                    </td>
                    <td className="p-3 border-b flex gap-2">
                      <button
                        onClick={() => handleEditSave(t.id_tarea)}
                        className="text-green-600 hover:underline"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-gray-600 hover:underline"
                      >
                        Cancelar
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-3 border-b">{t.titulo}</td>
                    <td className="p-3 border-b">{t.descripcion}</td>
                    <td className="p-3 border-b">{t.fecha_vencimiento}</td>
                    <td className="p-3 border-b">
                      <span className={estadoClass(t.estado)}>{t.estado}</span>
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => {
                          setEditTaskId(t.id_tarea)
                          setEditTitulo(t.titulo)
                          setEditDescripcion(t.descripcion)
                          setEditEstado(t.estado)
                          setEditFecha(t.fecha_vencimiento)
                        }}
                        className="text-blue-600 hover:underline"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(t.id_tarea)}
                        className="text-red-600 hover:underline"
                      >
                        Eliminar
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListTask
