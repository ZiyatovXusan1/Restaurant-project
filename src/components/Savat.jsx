import React from "react";

import {
  Overlay,
  Sidebar,
  Header,
  Items,
  Item,
  Img,
  Info,
  Qty,
  Footer,
  Checkout,
  ClearBtn,
} from "./Savat.Styled";

function Savat({ cart, setCart, isCartOpen, setIsCartOpen }) {
  const addQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            qty: item.qty + 1,
          }
        : item,
    );

    setCart(updated);
  };

  const minusQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              qty: item.qty - 1,
            }
          : item,
      )
      .filter((item) => item.qty > 0);

    setCart(updated);
  };

  const removeItem = (id) => {
    const filtered = cart.filter((item) => item.id !== id);

    setCart(filtered);
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!isCartOpen) return null;

  return (
    <Overlay onClick={() => setIsCartOpen(false)}>
      <Sidebar onClick={(e) => e.stopPropagation()}>
        <Header>
          <h2>Savatingiz</h2>

          <button onClick={() => setIsCartOpen(false)}>✕</button>
        </Header>

        <Items>
          {cart.map((item) => (
            <Item key={item.id}>
              <Img src={item.img} />

              <Info>
                <h3>{item.title}</h3>

                <p>{item.price.toLocaleString()} so'm</p>

                <Qty>
                  <button onClick={() => minusQty(item.id)}>-</button>

                  <span>{item.qty}</span>

                  <button onClick={() => addQty(item.id)}>+</button>
                </Qty>
              </Info>

              <button onClick={() => removeItem(item.id)}>🗑</button>
            </Item>
          ))}
        </Items>

        <Footer>
          <h1>{total.toLocaleString()} so'm</h1>

          <Checkout>Buyurtmani rasmiylashtirish</Checkout>

          <ClearBtn onClick={clearCart}>Savatni tozalash</ClearBtn>
        </Footer>
      </Sidebar>
    </Overlay>
  );
}

export default Savat;
