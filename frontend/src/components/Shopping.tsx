import React, { useEffect, useState } from "react";
import { ICartItem } from "./ShoppingCartComponent";

const Shopping = () => {
  const [cart, setCart] = useState<ICartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    setCart(savedCart ? JSON.parse(savedCart) : []);
  }, []);

  const updateCart = (newCart: ICartItem[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increment = (id: string) => {
    updateCart(
      cart.map((item) =>
        item.id === id && item.quantity < item.stockQuantity
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrement = (id: string) => {
    updateCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    updateCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    updateCart([]);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Кошик</h2>

      {cart.length === 0 && <p>Кошик порожній 😢</p>}

      {cart.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>Ціна: {item.price}₴</p>

          <p>
            Кількість:
            <button onClick={() => decrement(item.id)}>-</button>
            {item.quantity}
            <button onClick={() => increment(item.id)}>+</button>
          </p>

          <p>Сума: {item.price * item.quantity}₴</p>

          <button onClick={() => removeItem(item.id)}>
            Видалити
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3>Загальна сума: {totalPrice}₴</h3>
          <button onClick={clearCart}>Очистити кошик</button>
        </>
      )}
    </div>
  );
};

export default Shopping;
