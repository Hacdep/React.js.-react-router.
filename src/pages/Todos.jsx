import { useEffect, useState } from "react";
import Card from "../components/Card";
import "../components/Card.scss";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Danniylarni olishda xatolikga duch kelding bolajon");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="grid">
        <div className="loading">Yuklanish davom etmoqda bolajon</div>
      </div>
    );
  if (error)
    return (
      <div className="grid">
        <div className="error">{error}</div>
      </div>
    );

  return (
    <div className="grid">
      {todos.map((todo) => (
        <Card key={todo.id}>
          <span className="badge">Todo #{todo.id}</span>
          <div className="card_title">
            {todo.title.length > 50
              ? todo.title.slice(0, 100) + ""
              : todo.title}
          </div>
        </Card>
      ))}
    </div>
  );
}

export default Todos;
