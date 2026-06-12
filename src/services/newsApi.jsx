const API_KEY = "14b300c1592547118965b687900f6f54";

export const fetchTopHeadlines = async () => {
  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
  );

  const data = await res.json();
  return data.articles;
};