import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const Container = styled.header`
  background: #f2f2f2;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  background: rgba(245, 245, 245, 0.96);
  backdrop-filter: blur(12px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

export const Wrapper = styled.div`
  max-width: 1300px;
  margin: auto;
  padding: 15px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Logo = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 14px;

  text-decoration: none;

  h1 {
    color: #ff5500;
    font-size: 26px;
  }
`;

export const Circle = styled.div`
  width: 50px;
  height: 50px;

  border-radius: 50%;

  background: #ff5b00;

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;
  font-size: 30px;
  font-weight: 700;
`;

export const Nav = styled.div`
  display: flex;
  align-items: center;
  gap: 45px;

  @media (max-width: 768px) {
    position: absolute;

    top: 90px;
    left: 0;

    width: 100%;

    background: white;

    flex-direction: column;

    padding: 20px;

    display: ${({ open }) => (open ? "flex" : "none")};
  }
`;

export const StyledLink = styled(NavLink)`
  text-decoration: none;

  color: #4b5563;

  font-size: 18px;

  transition: 0.3s;

  &.active {
    color: #ff5500;
    font-weight: 700;
  }

  &:hover {
    color: #ff5500;
  }
`;

export const Cart = styled.div`
  font-size: 24px;
  cursor: pointer;
`;

export const MenuBtn = styled.button`
  display: none;

  border: none;

  background: none;

  font-size: 28px;

  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;
export const CartWrapper = styled.div`
  position: relative;

  cursor: pointer;
`;

export const CartCount = styled.div`
  position: absolute;

  top: -8px;

  right: -10px;

  width: 22px;

  height: 22px;

  border-radius: 50%;

  background: #ff5a00;

  color: white;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 12px;

  font-weight: 700;
`;