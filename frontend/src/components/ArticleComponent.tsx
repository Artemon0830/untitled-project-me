import { FC } from "react";
import { IProductArticle } from "../models/IArticle-interface";
import { NavLink } from "react-router-dom";


interface IProps {
    article: IProductArticle;
}

const ArticleComponent: FC<IProps> = ({ article }) => {
    return (
        <div className="article-card">
            <h3>{article.title}</h3>

            <p>{article.description}</p>

            <p>
                {article.price} {article.currency}
            </p>

            <NavLink to={`/articles/${article._id}`}>
                View details →
            </NavLink>
        </div>
    );
};

export default ArticleComponent;
