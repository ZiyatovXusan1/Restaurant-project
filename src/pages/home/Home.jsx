import React from "react";
import {
  Container,
  Overlay,
  Content,
  Title,
  Desc,
  MenuBtn
} from "./Home.Styled";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate()

  return (
    <Container>
      <Overlay />

      <Content>
        <Title>Xush kelibsiz!</Title>

        <Desc>
          Eng mazali va sifatli taomlarni tanlang
        </Desc>

        <MenuBtn onClick={() => navigate('/menu')}>
          Menyuni ko'rish →
        </MenuBtn>
      </Content>
    </Container>
  );
}

export default Home;