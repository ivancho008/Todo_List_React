export default function TodoItem({ tarea, toggleTarea, eliminarTarea }) {
  return (
    <div className="flex items-center justify-between bg-gray-100 p-2 rounded">
      <div className="flex items-center gap-2">
        <input
          className="w-4 h-4"
          type="checkbox"
          checked={tarea.completada}
          onChange={() => toggleTarea(tarea.id)}
        />
        <span
          className={`cursor-pointer ${
            tarea.completada ? "line-through text-gray-500" : ""
          }`}
        >
          {tarea.texto}
        </span>
      </div>

      <button
        onClick={() => eliminarTarea(tarea.id)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Eliminar
      </button>
    </div>
  );
}
