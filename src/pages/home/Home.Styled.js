import styled from "styled-components";

import restoran from "../../assets/restoran.avif";
// import delivery from "../../assets/dastafka.webp";
// import booking from "../../assets/booking.webp";

export const Container = styled.section`
  width: 100%;
  min-height: calc(100vh - 80px);
  margin-top: 80px;
  background:
    linear-gradient(
      rgba(0, 0, 0, 0.55),
      rgba(0, 0, 0, 0.55)
    ),
    url(${restoran});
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
  background:
    linear-gradient(
      135deg,
      #ff5a00,
      #ff1e00
    );
  color: white;
  font-size: 22px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    transform: translateY(-5px);
  }
`;