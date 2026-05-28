import React, { useEffect, useState } from "react";

import {
  Container,
  Title,
  Desc,
  InfoCards,
  InfoCard,
  IconBox,
  InfoTexts,
  Categories,
  CategoryBtn,
  Foods,
  FoodCard,
  FoodImg,
  FoodBody,
  FoodTitle,
  FoodDesc,
  Bottom,
  Price,
  AddBtn,
  Checkout,
  Total,
  FooterBar,
} from "./Dastafka.Styled";

import { useNavigate } from "react-router-dom";

function Dastafka({ cart, setCart }) {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);

  const [categories, setCategories] = useState([]);

  const [activeCategory, setActiveCategory] = useState("Hammasi");

  useEffect(() => {
    fetch("http://localhost:3001/foods")
      .then((res) => res.json())
      .then((data) => setFoods(data));

    fetch("http://localhost:3001/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const filteredFoods =
    activeCategory === "Hammasi"
      ? foods
      : foods.filter((item) => item.category === activeCategory);

  const addToCart = (food) => {
    const exist = cart.find((item) => item.id === food.id);

    if (exist) {
      const updated = cart.map((item) =>
        item.id === food.id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item,
      );

      setCart(updated);
    } else {
      setCart([
        ...cart,
        {
          ...food,
          qty: 1,
        },
      ]);
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Container>
      <Title>Yetkazib berish</Title>

      <Desc>Buyurtmangizni uyingizga yetkazib beramiz</Desc>

      <InfoCards>
        <InfoCard>
          <IconBox>⏰</IconBox>

          <InfoTexts>
            <h3>Yetkazib berish vaqti</h3>

            <p>30-45 daqiqa</p>
          </InfoTexts>
        </InfoCard>

        <InfoCard>
          <IconBox>📍</IconBox>

          <InfoTexts>
            <h3>Yetkazib berish</h3>

            <p>15,000 so'm</p>
          </InfoTexts>
        </InfoCard>

        <InfoCard>
          <IconBox>📞</IconBox>

          <InfoTexts>
            <h3>Aloqa</h3>

            <p>+998 90 123 45 67</p>
          </InfoTexts>
        </InfoCard>
      </InfoCards>

      <Categories>
        {categories.map((item) => (
          <CategoryBtn
            key={item.id}
            active={activeCategory === item.name}
            onClick={() => setActiveCategory(item.name)}
          >
            {item.name}
          </CategoryBtn>
        ))}
      </Categories>

      <Foods>
        {filteredFoods.map((food) => (
          <FoodCard key={food.id}>
            <FoodImg src={food.img} />

            {/* <CategoryBadge>{food.category}</CategoryBadge> */}

            <FoodBody>
              <FoodTitle>{food.title}</FoodTitle>

              <FoodDesc>{food.desc}</FoodDesc>

              <Bottom>
                <Price>{food.price.toLocaleString()} so'm</Price>

                <AddBtn onClick={() => addToCart(food)}>+ Qo'shish</AddBtn>
              </Bottom>
            </FoodBody>
          </FoodCard>
        ))}
      </Foods>

      {cart.length > 0 && (
        <Container>
          <FooterBar>
            <Total>Jami: {totalPrice.toLocaleString()} so'm</Total>

            <Checkout onClick={() => navigate("/savat")}>
              Buyurtmani rasmiylashtirish
            </Checkout>
          </FooterBar>
        </Container>
      )}
    </Container>
  );
}

export default Dastafka;
