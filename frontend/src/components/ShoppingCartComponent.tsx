import React, { FC, useState } from "react";
import { IProductArticle } from "../models/IArticle-interface";

export interface ICartItem {
  id: string;
  title: string;
  price: number;
  stockQuantity: number;
  quantity: number;
}

interface IProps {
  article: IProductArticle;
}

const ShoppingCartComponent: FC<IProps> = ({ article }) => {


  const handleAddProductCart = () => {
    const cart: ICartItem[] = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = cart.find(
    (item) => item.id === article._id
  );

  if (existingProduct) {
    
    if (existingProduct.quantity < existingProduct.stockQuantity) {
      existingProduct.quantity += 1;
    }
  } else {
    cart.push({
      id: article._id,
      title: article.title,
      price: article.price,
      stockQuantity: article.stockQuantity,
      quantity: 1,
    });
  }

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  return (
    <div>


      <button onClick={handleAddProductCart}>
        Додати в кошик
      </button>
    </div>
  );
};

export default ShoppingCartComponent;
