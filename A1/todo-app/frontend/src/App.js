import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const API = "http://localhost:5000";

  const fetchTodos = async () => {

    const response = await axios.get(`${API}/todos`);

    setTodos(response.data);

  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {

    await axios.post(`${API}/todos`, {
      text
    });

    setText("");

    fetchTodos();

  };

  const deleteTodo = async (id) => {

    await axios.delete(`${API}/todos/${id}`);

    fetchTodos();

  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Todo App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={addTodo}>
        Add
      </button>

      <ul>

        {todos.map(todo => (

          <li key={todo.id}>

            {todo.text}

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>

          </li>

        ))}

      </ul>

    </div>
  );
}

export default App;