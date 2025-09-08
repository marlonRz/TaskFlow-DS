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
        })
        .eq("id_tarea", id)

      if (error) throw error

      setTask(
        task.map((t) =>
          t.id_tarea === id
            ? { ...t, titulo: editTitulo, descripcion: editDescripcion, estado: editEstado }
            : t
        )
      )
      setEditTaskId(null)
    } catch (err) {
      setError(err)
    }
  }

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditTaskId(null)
  }

  return (
    <div>
      <h1>Lista De Tareas</h1>
      {cargando && <p>Cargando...</p>}
      {error && <p>{error.message}</p>}
      {task.map((t) => (
        <div key={t.id_tarea}>
          {editTaskId === t.id_tarea ? (
            <div>
              <input
                type="text"
                value={editTitulo}
                onChange={(e) => setEditTitulo(e.target.value)}
                placeholder="Título"
              />
              <input
                type="text"
                value={editDescripcion}
                onChange={(e) => setEditDescripcion(e.target.value)}
                placeholder="Descripción"
              />
              <input
                type="text"
                value={editEstado}
                onChange={(e) => setEditEstado(e.target.value)}
                placeholder="Estado"
              />
              <button onClick={() => handleEditSave(t.id_tarea)}>Guardar</button>
              <button onClick={handleCancelEdit}>Cancelar</button>
            </div>
          ) : (
            <div>
              <p>{t.titulo}</p>
              <p>{t.descripcion}</p>
              <p>{t.estado}</p>
              <button
                onClick={() => {
                  setEditTaskId(t.id_tarea)
                  setEditTitulo(t.titulo)
                  setEditDescripcion(t.descripcion)
                  setEditEstado(t.estado)
                }}
              >
                Editar
              </button>
              <button onClick={() => handleDelete(t.id_tarea)}>Eliminar</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default ListTask
