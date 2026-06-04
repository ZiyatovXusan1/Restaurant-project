import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  background: #f7f7f7;
  padding: 80px 20px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

export const Title = styled.h1`
  font-size: clamp(24px, 4vw, 40px);
  font-weight: 700;
  color: #111;
`;

export const Subtitle = styled.p`
  margin-top: 10px;
  color: #666;
  font-size: 15px;
`;

export const Card = styled.form`
  width: 100%;
  max-width: 760px;
  margin: auto;
  background: white;
  padding: 32px;
  border-radius: 24px;
  border: 1px solid #ececec;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);

  h2 {
    margin-bottom: 25px;
    font-size: 24px;
    color: #111;
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 15px;
    font-weight: 600;
    color: #222;
  }

  input,
  select {
    height: 54px;
    border: 1px solid #ddd;
    border-radius: 14px;
    padding: 0 16px;
    background: #fafafa;
    font-size: 15px;
    transition: 0.3s;
  }

  input:focus,
  select:focus {
    outline: none;
    border-color: #ff4d00;
    background: white;
    box-shadow: 0 0 0 3px rgba(255, 77, 0, 0.15);
  }
`;

export const FullWidth = styled(InputGroup)`
  grid-column: span 2;

  @media (max-width: 700px) {
    grid-column: span 1;
  }
`;

export const ButtonWrap = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 30px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const AddFoodBtn = styled.button`
  height: 56px;
  border-radius: 14px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const ReserveBtn = styled.button`
  height: 56px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(90deg, #ff6600, #ff0000);
  color: white;
  cursor: pointer;
  font-size: 15px;
  font-weight: 700;
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }
`;