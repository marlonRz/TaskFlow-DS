import { useEffect, useState } from "react"
import { supabase } from "../../supabaseClient"

const Departamento = () => {
  const [departamentos, setDepartamentos] = useState([])
  const [newNombre, setNewNombre] = useState("")
  const [newDescripcion, setNewDescripcion] = useState("")

  // Obtener departamentos
  const fetchDepartamentos = async () => {
    const { data, error } = await supabase.from("Departamento").select("*")
    if (error) console.error(error)
    else setDepartamentos(data)
  }

  useEffect(() => {
    fetchDepartamentos()
  }, [])

  // Crear departamento
  const handleAddDepartamento = async () => {
    if (!newNombre.trim()) return
    const { error } = await supabase.from("Departamento").insert([
      { name: newNombre, description: newDescripcion }, // usa las columnas reales de tu tabla
    ])
    if (error) console.error(error)
    else {
      setNewNombre("")
      setNewDescripcion("")
      fetchDepartamentos()
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Departamentos</h1>

      {/* Crear departamento */}
      <div className="mb-6 flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Nombre"
          value={newNombre}
          onChange={(e) => setNewNombre(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <input
          type="text"
          placeholder="Descripción"
          value={newDescripcion}
          onChange={(e) => setNewDescripcion(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <button
          onClick={handleAddDepartamento}
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
        >
          Crear
        </button>
      </div>

      {/* Listado de departamentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {departamentos.map((d) => (
          <div key={d.id_departamento} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{d.name}</h2>
            <p className="text-gray-600">{d.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Departamento
