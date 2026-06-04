import React, { useState } from "react";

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
  ButtonDel,
  FormWrapper,
} from "./Savat.Styled";
import { Button, Input, Modal } from "antd";
import { toast } from "react-toastify";

function Savat({ cart, setCart, isCartOpen, setIsCartOpen }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998");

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

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    if (!name.trim()) {
      toast.error("Ismingizni kiriting!");
      return;
    }

    if (phone.trim() === "+998") {
      toast.error("Telefon raqamingizni kiriting!");
      return;
    }

    toast.success("Buyurtmangiz muvaffaqiyatli qabul qilindi!");

    setName("");
    setPhone("+998");
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!isCartOpen) return null;

  return (
    <Overlay data-aos="fade-left" onClick={() => setIsCartOpen(false)}>
      <Sidebar data-aos="fade-left" onClick={(e) => e.stopPropagation()}>
        <Header data-aos="fade-left">
          <h2>Savatingiz</h2>

          <button data-aos="fade-left" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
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

              <ButtonDel onClick={() => removeItem(item.id)}>🗑</ButtonDel>
            </Item>
          ))}
        </Items>

        <Footer>
          <h1>{total.toLocaleString()} so'm</h1>

          <Checkout>
            <Checkout onClick={showModal}>Buyurtmani rasmiylashtirish</Checkout>
            <Modal
              title="Buyurtmani rasmiylashtirish"
              closable={{ "aria-label": "Custom Close Button" }}
              open={isModalOpen}
              onOk={handleOk}
              onCancel={handleCancel}
            >
              <FormWrapper>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ismingizni kiriting"
                />

                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    let value = e.target.value;

                    if (!value.startsWith("+998")) {
                      value = "+998";
                    }

                    setPhone(value);
                  }}
                />
              </FormWrapper>
            </Modal>
          </Checkout>

          <ClearBtn onClick={clearCart}>Savatni tozalash</ClearBtn>
        </Footer>
      </Sidebar>
    </Overlay>
  );
}

export default Savat;
