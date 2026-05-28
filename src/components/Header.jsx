import React, { useState } from "react";

// import { useNavigate } from "react-router-dom";

import {
  Container,
  Wrapper,
  Logo,
  Circle,
  Nav,
  StyledLink,
  Cart,
  MenuBtn,
  CartWrapper,
  CartCount,
} from "./Header.Styled";

function Header({ cart, setIsCartOpen }) {
  const [open, setOpen] = useState(false);

  // const navigate = useNavigate();

  return (
    <Container>
      <Wrapper>
        <Logo to="/">
          <Circle>R</Circle>

          <h1>Restoran</h1>
        </Logo>

        <MenuBtn onClick={() => setOpen(!open)}>☰</MenuBtn>

        <Nav open={open}>
          <StyledLink to="/">Bosh sahifa</StyledLink>

          <StyledLink to="/dastafka">Yetkazib berish</StyledLink>

          <StyledLink to="/zakaz">Joy band qilish</StyledLink>

          <StyledLink to="/menu">Menyu</StyledLink>
        </Nav>

        <CartWrapper>
          <Cart onClick={() => setIsCartOpen(true)}>🛒</Cart>

          {cart.length > 0 && (
            <CartCount>
              {cart.reduce((sum, item) => sum + item.qty, 0)}
            </CartCount>
          )}
        </CartWrapper>
      </Wrapper>
    </Container>
  );
}

export default Header;
