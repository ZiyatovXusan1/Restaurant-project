import React from "react";
import {
  Container,
  Overlay,
  Content,
  Title,
  Desc,
  MenuBtn,
  CardText,
  CardTitle,
  CardBody,
  More,
  Card,
  CardTop,
  CardOverlay,
  Cards,
  Heading,
  Sub,
  Services,
  FooterBtn,
  FooterText,
  FooterTitle,
  FooterContent,
  FooterSection,
} from "./Home.Styled";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Container>
        <Overlay />

        <Content>
          <Title>Xush kelibsiz!</Title>

          <Desc>Eng mazali va sifatli taomlarni tanlang</Desc>

          <MenuBtn onClick={() => navigate("/menu")}>Menyuni ko'rish →</MenuBtn>
        </Content>
      </Container>

      <Services>
        <Heading>Xizmatlarimiz</Heading>

        <Sub>Sizga qulay bo'lgan xizmatni tanlang</Sub>

        <Cards>
          <Card onClick={() => navigate("/dastafka")}>
            <CardTop bg="delivery">
              <CardOverlay color="#0090d9" />
            </CardTop>

            <CardBody>
              <CardTitle>Yetkazib berish</CardTitle>

              <CardText>Tez va ishonchli yetkazib berish xizmati</CardText>

              <More>Batafsil →</More>
            </CardBody>
          </Card>

          <Card onClick={() => navigate("/zakaz")}>
            <CardTop bg="booking">
              <CardOverlay color="#b44acc" />
            </CardTop>

            <CardBody>
              <CardTitle>Joy band qilish</CardTitle>

              <CardText>Stol band qilish va ovqat buyurtma qilish</CardText>

              <More>Batafsil →</More>
            </CardBody>
          </Card>

          <Card onClick={() => navigate("/menu")}>
            <CardTop bg="menu">
              <CardOverlay color="#f26700" />

            </CardTop>

            <CardBody>
              <CardTitle>Ovqat buyurtirish</CardTitle>

              <CardText>Menyudan tanlang va buyurtma bering</CardText>

              <More>Batafsil →</More>
            </CardBody>
          </Card>
        </Cards>
      </Services>
      <FooterSection>
        <FooterContent>
          <FooterTitle>Buyurtmangizni hoziroq bering!</FooterTitle>

          <FooterText>Tez va sifatli xizmat, eng yangi taomlar</FooterText>

          <FooterBtn onClick={() => navigate("/menu")}>Boshlash →</FooterBtn>
        </FooterContent>
      </FooterSection>
    </div>
  );
}

export default Home;
