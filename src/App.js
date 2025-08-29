import { useState } from "react";
import TodoItem from "./Todoitem";

function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), texto: input.trim(), completada: false }
      ]);
      setInput("");
    }
  };

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  return (
    <div className="App" style={{ maxWidth: "500px", margin: "2rem auto" }}>
      <h1>MI LISTA DE TAREAS REACT</h1>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe una tarea..."
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleTarea={toggleTarea}
            eliminarTarea={eliminarTarea}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
