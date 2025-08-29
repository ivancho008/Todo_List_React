import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null); // índice de la tarea en edición
  const [editingText, setEditingText] = useState(""); // texto que se está editando

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditingText(tasks[index]);
  };

  const saveEdit = (index) => {
    const newTasks = [...tasks];
    newTasks[index] = editingText;
    setTasks(newTasks);
    setEditingIndex(null); // salimos del modo edición
    setEditingText("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Lista de Tareas</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Escribe una tarea..."
      />
      <button
        onClick={addTask}
        style={{ backgroundColor: "blue", color: "white", marginLeft: "10px" }}
      >
        Agregar
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {editingIndex === index ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button
                  onClick={() => saveEdit(index)}
                  style={{
                    backgroundColor: "green",
                    color: "white",
                    marginLeft: "10px",
                  }}
                >
                  Guardar
                </button>
              </>
            ) : (
              <>
                {t}
                <button
                  onClick={() => startEditing(index)}
                  style={{
                    marginLeft: "10px",
                    backgroundColor: "orange",
                    color: "white",
                  }}
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => deleteTask(index)}
                  style={{
                    marginLeft: "10px",
                    backgroundColor: "red",
                    color: "white",
                  }}
                >
                  <FaTrash />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
