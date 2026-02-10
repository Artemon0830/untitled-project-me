import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { articleService } from "../services/user.service.api";
import { IProductArticle} from "../models/IArticle-interface";
import { NavLink } from "react-router-dom";
import ShoppingCartComponent from "../components/ShoppingCartComponent";


const ArticlePage = () => {
  const {articleId} = useParams<{ articleId: string }>();
  const [article,setArticle] = useState<IProductArticle|null>(null);
 
  console.log(articleId)
  useEffect(() => {
    if (!articleId) return;

     articleService.getArticleById(articleId)

            .then(res => setArticle(res))
          
      
    
  }, [articleId]);


if (!article) return <p>Article not found</p>;
  
  

  return (
      <div className="article-page">
            <h1>{article.title}</h1>

            <p>{article.description}</p>

            <div className="meta">
                <span>💰 {article.price} {article.currency}</span>
                <span>📦 In stock: {article.stockQuantity}</span>
                <span>⭐ Rating: {article.rating}</span>
                <span>👁 Views: {article.views}</span>
            </div>
            <ShoppingCartComponent article={article}/>


            <hr />

            <article>
                {article.content}
            </article>

            <hr />

            {/* 🔗 ПЕРЕХІД НА АВТОРА */}
            <div className="author">
                <p>Author:</p>
                <NavLink to={`/users/${article._userId}`}>
                  user with create article
                </NavLink>
            </div>
        </div>
  );
};

export default ArticlePage;
