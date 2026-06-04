import styled from "styled-components";

export const Container = styled.section`
  max-width: 1300px;
  width: 100%;
  min-height: calc(100vh - 80px);
  margin: auto;
  padding: 100px 40px 120px;
`;

export const Title = styled.h1`
  text-align: center;

  font-size: 45px;

  margin-bottom: 15px;
`;

export const Desc = styled.p`
  text-align: center;

  color: #667085;

  margin-bottom: 60px;
`;

export const InfoCards = styled.div`
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));

  gap: 25px;

  margin-bottom: 40px;
`;

export const InfoCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 18px;
  &:hover {
    cursor: pointer;
  }
`;

export const IconBox = styled.div`
  width: 52px;

  height: 52px;

  border-radius: 50%;

  background: #fff1e7;

  display: flex;

  justify-content: center;

  align-items: center;

  font-size: 24px;
    &:hover {
    cursor: pointer;
  }
`;

export const InfoTexts = styled.div`
  h3 {
    font-size: 24px;

    margin-bottom: 8px;
  }

  p {
    color: #667085;
  }
`;

export const Categories = styled.div`
  display: flex;

  gap: 12px;

  flex-wrap: wrap;

  margin-bottom: 45px;
`;

export const CategoryBtn = styled.button`
  padding: 12px 22px;

  border-radius: 12px;

  border: ${({ active }) => (active ? "none" : "1px solid #d0d5dd")};

  background: ${({ active }) =>
    active ? "linear-gradient(90deg,#ff5a00,red)" : "white"};

  color: ${({ active }) => (active ? "white" : "#111")};

  cursor: pointer;

  font-weight: 600;
`;

export const Foods = styled.div`
  display: flex;

  flex-wrap: wrap;

  gap: 28px;
  justify-content: space-between;
`;

export const FoodCard = styled.div`
  width: 350px;

  background: white;

  border-radius: 18px;

  overflow: hidden;

  border: 1px solid #ececec;
  transition: 0.5s;
  &:hover {
    cursor: pointer;
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
export const FoodImg = styled.img`
  width: 100%;

  height: 240px;

  object-fit: cover;
`;

export const CategoryBadge = styled.div`
  position: absolute;
`;

export const FoodBody = styled.div`
  padding: 22px;
`;

export const FoodTitle = styled.h2`
  font-size: 22px;

  margin-bottom: 12px;
`;

export const FoodDesc = styled.p`
  color: #667085;

  line-height: 1.6;

  font-size: 15px;

  margin-bottom: 22px;
`;

export const Bottom = styled.div`
  display: flex;

  justify-content: space-between;

  align-items: center;
`;

export const Price = styled.h3`
  color: #ff4d00;

  font-size: 30px;
`;

export const AddBtn = styled.button`
  border: none;

  background: linear-gradient(90deg, #ff5a00, red);

  color: white;

  padding: 12px 18px;

  border-radius: 10px;

  cursor: pointer;

  font-weight: 700;
`;

export const FooterBar = styled.div`
  position: fixed;

  bottom: 0;

  left: 0;

  width: 100%;

  background: white;

  padding: 25px 40px;

  display: flex;

  justify-content: space-between;

  align-items: center;

  box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.08);
`;

export const Total = styled.h2`
  color: #ff4d00;

  font-size: 24px;
`;

export const Checkout = styled.button`
  border: none;

  background: linear-gradient(90deg, #ff5a00, red);

  color: white;

  padding: 18px 30px;

  border-radius: 14px;

  font-size: 18px;

  font-weight: 700;

  cursor: pointer;
`;

export const CartCount = styled.div`
  width: 22px;

  height: 22px;

  border-radius: 50%;

  background: red;

  color: white;

  display: flex;

  justify-content: center;

  align-items: center;
`;
