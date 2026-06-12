import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Category() {
  const { name } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(
      `https://newsapi.org/v2/everything?q=${name}&apiKey=14b300c1592547118965b687900f6f54`
    )
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [name]);

  if (loading) return <h2 className="loading">Loading news...</h2>;

  return (
    <div className="container">

      <h1>
        {name.charAt(0).toUpperCase() + name.slice(1)}
      </h1>

      {articles.length === 0 ? (
        <p className="empty">No articles found</p>
      ) : (
        articles.map((a, i) => (
          <div className="card" key={i}>

            {a.urlToImage && (
              <img src={a.urlToImage} alt="news" />
            )}

            <h3>{a.title}</h3>
            <p>{a.description}</p>

            <button onClick={() => window.open(a.url, "_blank")}>
              Read More
            </button>

          </div>
        ))
      )}

    </div>
  );
}