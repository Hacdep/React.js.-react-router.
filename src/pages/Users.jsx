import { useEffect, useState } from "react";
import Card from "../components/Card";
import "../components/Card.scss";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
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
      {users.map((user) => (
        <Card key={user.id}>
          <div className="card_title">Name: {user.name}</div>
          <div className="card_row">
            <span className="label">Cits: </span>
            {user.address.city}
          </div>
          <div className="card_row">
            <span className="label">Website: </span>
            {user.website}
          </div>
          <div className="card_row">
            <span className="label">Phone: </span>
            {user.phone}
          </div>
        </Card>
      ))}
    </div>
  );
}

export default Users;
