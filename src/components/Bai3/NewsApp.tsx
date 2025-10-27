import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  published_at: string;
  news_site: string;
}

export default function NewsApp() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => {
        setArticles(res.data.results);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải</p>;

  return (
    <div>
      <h2>Tin tức</h2>
      {articles.map((a) => (
        <div
          key={a.id}
          style={{
            marginBottom: "20px",
            paddingBottom: "20px",
            borderBottom: "1px solid ",
          }}
        >
          {a.image_url && (
            <img
              src={a.image_url}
              alt={a.title}
              width="300"
            />
          )}
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <a href={a.url} target="_blank" rel="noreferrer">
            Đọc thêm tại {a.news_site}
          </a>
          <p>
            <small>Ngày đăng: {new Date(a.published_at).toLocaleDateString()}</small>
          </p>
        </div>
      ))}
    </div>
  );
}
