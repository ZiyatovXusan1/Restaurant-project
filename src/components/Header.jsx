import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Container,
  Wrapper,
  Logo,
  Circle,
  Nav,
  StyledLink,
  Cart,
  MenuBtn,
} from "./Header.Styled";

function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()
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
        <Cart onClick={() => navigate("/savat")}>🛒</Cart>
      </Wrapper>
    </Container>
  );
}

export default Header;
