import styled from "styled-components";

import restoran from "../../assets/restoran.avif";
import delivery from "../../assets/dastafka.webp";
import booking from "../../assets/booking.webp";

export const Container = styled.section`
  width: 100%;
  min-height: calc(100vh - 80px);
  margin-top: 80px;
  background:
    linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url(${restoran});
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Overlay = styled.div``;

export const Content = styled.div`
  text-align: center;
  padding: 20px;
  max-width: 700px;
`;

export const Title = styled.h1`
  color: white;
  font-size: 78px;
  margin-bottom: 20px;
  @media (max-width: 768px) {
    font-size: 52px;
  }

  @media (max-width: 500px) {
    font-size: 38px;
  }
`;

export const Desc = styled.p`
  color: white;
  font-size: 22px;
  margin-bottom: 40px;
`;

export const MenuBtn = styled.button`
  border: none;
  padding: 18px 40px;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff5a00, #ff1e00);
  color: white;
  font-size: 22px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    transform: translateY(-5px);
  }
`;
export const Services = styled.section`
  width: 100%;

  background: #f5f5f5;

  padding: 120px 50px;

  @media (max-width: 768px) {
    padding: 90px 20px;
  }
`;

export const Heading = styled.h1`
  text-align: center;

  font-size: 45px;

  font-weight: 600;

  margin-bottom: 15px;
  color: red;

  @media (max-width: 768px) {
    font-size: 48px;
  }

  @media (max-width: 500px) {
    font-size: 36px;
  }
`;

export const Sub = styled.p`
  text-align: center;

  color: #606978;

  font-size: 18px;

  margin-bottom: 80px;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

export const Cards = styled.div`
  max-width: 1800px;

  margin: auto;

  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));

  gap: 40px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: white;

  border-radius: 24px;

  overflow: hidden;

  cursor: pointer;

  transition: 0.35s;

  box-shadow: rgba(0, 0, 0, 0.08) 0px 5px 20px;

  &:hover {
    transform: translateY(-10px);

    box-shadow: rgba(0, 0, 0, 0.15) 0px 14px 35px;
  }
`;

export const CardTop = styled.div`
  height: 240px;

  position: relative;

  background-image: ${({ bg }) =>
    `url(${
      bg === "delivery" ? delivery : bg === "booking" ? booking : restoran
    })`};

  background-size: cover;

  background-position: center;
`;

export const CardOverlay = styled.div`
  position: absolute;

  inset: 0;

  background: ${({ color }) => color};

  opacity: 0.6;
`;

export const IconBox = styled.div`
  width: 95px;

  height: 95px;

  border-radius: 50%;

  background: white;

  position: absolute;

  left: 50%;

  top: 50%;

  transform: translate(-50%, -50%);

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 42px;

  z-index: 2;
`;

export const CardBody = styled.div`
  padding: 50px 35px;
`;

export const CardTitle = styled.h2`
  text-align: center;

  font-size: 30px;

  font-weight: 600;

  margin-bottom: 20px;
  color: lightgreen;

  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

export const CardText = styled.p`
  text-align: center;

  color: #606978;

  font-size: 21px;

  line-height: 1.7;

  margin-bottom: 35px;

  @media (max-width: 768px) {
    font-size: 17px;
  }
`;

export const More = styled.div`
  text-align: center;

  font-size: 22px;

  font-weight: 700;

  transition: 0.3s;

  &:hover {
    letter-spacing: 1px;
  }
`;
export const FooterSection = styled.section`
  width: 100%;

  padding: 120px 20px;

  background:
    linear-gradient(
      90deg,
      #ff5a00,
      #ff0000
    );

  display: flex;

  justify-content: center;

  align-items: center;
`;

export const FooterContent = styled.div`
  width: 100%;

  max-width: 600px;

  text-align: center;
`;

export const FooterTitle = styled.h1`
  color: white;

  font-size: 45px;

  font-weight: 700;

  line-height: 1.3;

  margin-bottom: 25px;

  @media (max-width: 768px) {
    font-size: 42px;
  }

  @media (max-width: 500px) {
    font-size: 32px;
  }
`;

export const FooterText = styled.p`
  color: white;

  font-size: 18px;

  margin-bottom: 45px;

  line-height: 1.7;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

export const FooterBtn = styled.button`
  border: none;

  background: white;

  color: #111827;

  padding: 15px 22px;

  border-radius: 14px;

  font-size: 20px;

  font-weight: 500;

  cursor: pointer;

  transition: 0.35s;

  &:hover {
    transform: translateY(-5px);

    box-shadow:
      rgba(255,255,255,.35)
      0px 10px 25px;
  }

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 768px) {
    font-size: 18px;

    padding: 16px 28px;
  }
`;