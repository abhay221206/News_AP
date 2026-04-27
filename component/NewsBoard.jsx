import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({category}) => {

  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=a0fabf2e79b24cddbec4d35500f04146`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        console.log(data); // 👈 debug
        setArticles(data.articles || []);
      })
      .catch(err => console.error("Error:", err));

  }, [category]);

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {articles.length === 0 ? (
        <p className="text-center">Loading...</p>
      ) : (
        articles.map((news, index) => (
          <NewsItem
            key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        ))
      )}
    </div>
  );
};

export default NewsBoard;