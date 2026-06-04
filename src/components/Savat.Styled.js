import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.45);
  z-index: 999;
`;

export const Sidebar = styled.div`
  width: 420px;
  height: 100vh;
  background: white;
  margin-left: auto;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  padding: 25px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  button{
    border:none;
    background:none;
    font-size:24px;
    cursor:pointer;
  }
`;

export const Items = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
`;

export const Item = styled.div`
  display: flex;
  gap: 14px;
  margin-bottom: 20px;
  align-items: center;
`;

export const Img = styled.img`
  width: 90px;
  height: 90px;
  border-radius: 12px;
  object-fit: cover;
`;

export const Info = styled.div`
  flex: 1;
  h3{
    font-size:16px;
    margin-bottom:6px;
  }

  p{
    color:#ff5a00;
    font-weight:700;
    margin-bottom:10px;
  }
`;

export const Qty = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  button{
    width:28px;
    height:28px;
    border:none;
    border-radius:6px;
    cursor:pointer;
  }
`;

export const Footer = styled.div`
  padding: 25px;
  border-top: 1px solid #eee;

  h1{
    color:#ff5a00;
    margin-bottom:20px;
  }
`;

export const Checkout = styled.button`
  width: 100%;
  border:none;
  padding:8px;
  border-radius:12px;
  background:
  linear-gradient(
    90deg,
    #ff5a00,
    red
  );
  color:white;
  font-weight:700;
  margin-bottom:12px;
  cursor:pointer;
`;

export const FormWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 10px 0;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 10px;
  font-size: 16px;
  outline: none;
  transition: 0.3s;

  &:focus {
    border-color: #1677ff;
    box-shadow: 0 0 0 2px rgba(22, 119, 255, 0.15);
  }

  &::placeholder {
    color: #999;
  }
`;

export const ClearBtn = styled.button`
  width:100%;
  padding:14px;
  border-radius:12px;
  border:1px solid #ddd;
  background:white;
  cursor:pointer;
`;
export const ButtonDel = styled.button `
  padding: 5px 10px;
  border-radius: 10px;
  border: none;
  background-color: red;
  color: white;

  &:hover {
    cursor: pointer;
  }

`