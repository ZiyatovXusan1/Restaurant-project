import React, { useState } from "react";
import { toast } from "react-toastify";

import {
  Page,
  Header,
  Title,
  Subtitle,
  Card,
  FormGrid,
  InputGroup,
  FullWidth,
  ButtonWrap,
  AddFoodBtn,
  ReserveBtn,
} from "./Zakaz.Styled";

const Zakaz = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
  });

  const times = [
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("✅ Stolingiz band qilindi!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });

    console.log(form);

    setForm({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
    });
  };

  return (
    <Page>
      <Header>
        <Title>Joy band qilish</Title>
        <Subtitle>
          Stolni band qiling va ovqat buyurtma qiling
        </Subtitle>
      </Header>

      <Card onSubmit={handleSubmit}>
        <h2>Stol bandi ma'lumotlari</h2>

        <FormGrid>
          <InputGroup>
            <label>Ismingiz</label>
            <input
              type="text"
              name="name"
              placeholder="Ismingizni kiriting"
              value={form.name}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <InputGroup>
            <label>Telefon</label>
            <input
              type="tel"
              name="phone"
              placeholder="+998 90 123 45 67"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <InputGroup>
            <label>Sana</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <InputGroup>
            <label>Vaqt</label>
            <select
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            >
              <option value="">Vaqtni tanlang</option>

              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </InputGroup>

          <FullWidth>
            <label>Mehmonlar soni</label>
            <input
              type="number"
              name="guests"
              placeholder="Mehmonlar soni"
              value={form.guests}
              onChange={handleChange}
              min="1"
              required
            />
          </FullWidth>
        </FormGrid>

        <ButtonWrap>
          <AddFoodBtn type="button">
            Ovqat qo'shish
          </AddFoodBtn>

          <ReserveBtn type="submit">
            Band qilish
          </ReserveBtn>
        </ButtonWrap>
      </Card>
    </Page>
  );
};

export default Zakaz;