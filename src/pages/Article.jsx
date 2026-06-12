import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Article() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Safety check (VERY IMPORTANT)
  if (!state || !state.article) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No article selected</h2>

        <button onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    );
  }

  const article = state.article;

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h1>{article.title}</h1>

      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt="news"
          style={{
            width: "100%",
            borderRadius: "10px",
            margin: "15px 0"
          }}
        />
      )}

      <p style={{ fontSize: "18px", color: "#444" }}>
        {article.description}
      </p>

      <p>{article.content}</p>

      <a href={article.url} target="_blank" rel="noreferrer">
        Read Original Source →
      </a>

      <br /><br />

      <button onClick={() => navigate(-1)}>
        ← Back
      </button>
    </div>
  );
}