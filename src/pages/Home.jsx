import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://newsapi.org/v2/top-headlines?country=us&apiKey=14b300c1592547118965b687900f6f54"
    )
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <h2 className="loading">Loading news...</h2>;

  return (
    <div className="container">   {/* ✅ FIXED HERE (removed inline style) */}

      <h1 style={{ textAlign: "center", padding:"10px" }}>📰 Top Headlines</h1>

      {articles.length === 0 ? (
        <p className="empty">No articles found</p>
      ) : (
        articles.map((a, i) => (
          <div
            className="card"
            key={i}
          >
            {a.urlToImage && (
              <img
                src={a.urlToImage}
                alt="news"
              />
            )}

            <h3>{a.title}</h3>
            <p>{a.description}</p>

            <button
              onClick={() =>
                navigate("/article", { state: { article: a } })
              }
            >
              Read Full Article →
            </button>
          </div>
        ))
      )}
    </div>
  );
}