import { useEffect, useState } from "react";
import "./Posts.scss";
import Card from "../components/Card";
import "../components/Card.scss";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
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
      {posts.map((post) => (
        <Card key={post.id}>
          <span className="badge">Post #{post.id}</span>
          <div className="card_title">
            {post.title.length > 55
              ? post.title.slice(0, 55) + ""
              : post.title}
          </div>
          <div className="card_row">{post.body.slice(100)}</div>
        </Card>
      ))}
    </div>
  );
}

export default Posts;
