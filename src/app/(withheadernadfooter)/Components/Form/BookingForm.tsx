"use client";
import { toastError, toastSuccess } from "@/app/utils/utils";
import axios from "axios";
import React, { useState } from "react";
import styled from "styled-components";
import { MasterClassFormLeads } from "@/app/services/masterclassForm.service";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
const Container = styled.div`
  background-color: #0d1b2a;
  padding: 40px 80px;
  border-radius: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  color: whitesmoke;
  font-family: "Arial", sans-serif;
  max-width: 100%;
  height: auto;
  margin: auto;
  marginy: 60px;
  box-shadow: 0 0 0 5px transparent; /* Adjust based on border width */

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    padding: 20px 10px;
  }
`;

const LeftSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column; /* Ensure elements stack vertically */
  gap: 8px; /* Adjust the gap size as needed */
  max-width: 45%;

  @media (max-width: 768px) {
    padding: 10px;
    max-width: 100%;
  }
`;

const RightSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: left;
  justify-items: center;
  max-width: 45%;

  @media (max-width: 768px) {
    padding: 10px;
    max-width: 100%;
    gap: 12px;
  }
`;

const Title = styled.h2`
  font-family: "Alfa Slab One", cursive;
  font-size: 3em;
  color: #c7c5c537;

  @media (min-width: 769px) and (max-width: 1059px) {
    font-size: 1.5em;
  }

  @media (max-width: 768px) {
    font-size: 2em;
    text-align: center;
  }
`;

const Subtitle = styled.h3`
  font-family: "Alfa Slab One", cursive;
  font-size: 1.5em;
  color: white;

  @media (max-width: 768px) {
    font-size: 1.2em;
    text-align: center;
  }
`;

const Text = styled.p`
  font-size: 1em;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 0.9em;
    text-align: center;
    width: 100%;
    margin-bottom: 4px;
  }
`;

const Highlight = styled.span`
  font-family: "Alfa Slab One", cursive;
  font-size: 3em;
  font-weight: 400;
  color: #ffcb42;

  @media (min-width: 1060px) and (max-width: 1286px) {
    font-size: 2em;
  }

  @media (min-width: 769px) and (max-width: 1059px) {
    font-size: 1.8em;
  }

  @media (max-width: 768px) {
    font-size: 1.2em;
  }
`;

const Strong = styled.span`
  font-family: "Alfa Slab One", cursive;
  font-weight: 200;
  font-size: 16px;
  color: whitesmoke;
`;

const Form = styled.form`
  border: "2px solid red";
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;

  @media (min-width: 769px) and (max-width: 1059px) {
    gap: 28px;
  }

  @media (max-width: 768px) {
    width: 100%;
    align-items: center;
    gap: 20px;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  background-color: rgb(52, 67, 77);

  @media (min-width: 769px) and (max-width: 1059px) {
    padding: 6px;
  }

  @media (max-width: 768px) {
    padding: 8px;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #ffcb42;
  border: none;
  border-radius: 8px;
  font-size: 1em;
  cursor: pointer;
  font-weight: bold;
  color: rgb(1, 35, 60);

  @media (min-width: 769px) and (max-width: 1059px) {
    padding: 6px;
    font-size: 0.8em;
  }

  @media (max-width: 768px) {
    padding: 8px;
    font-size: 0.9em;
  }
`;

const PaymentMethods = styled.div`
  margin-top: 2px;
  display: flex;
  justify-content: space-between;
  width: 100%;

  @media (max-width: 768px) {
    margin-top: 2px;
  }
`;

const PaymentLogo = styled.img`
  width: 50px;
  height: auto;
  margin: 0 10px;
`;

const BookingForm: React.FC = () => {
  const navigate = useRouter();
  const [UserName, setUserName] = useState("");
  const [UserPhone, setUserPhone] = useState("");

  const handelSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (!UserName || !UserPhone) {
        return Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Please Enter Required Details",
        });
      }

      if (UserPhone.length !== 10) {
        return Swal.fire({
          icon: "error",
          title: "Invalid Phone Number",
          text: "Please Enter a Valid 10-digit Phone Number",
        });
      }

      const payload = {
        name: UserName,
        phone: UserPhone,
      };

      const response = await MasterClassFormLeads(payload);

      if (response.data.status === false) {
        return Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: response.data.message,
        });
      }

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Your data has been submitted successfully! Our Sales team will contact you shortly",
      });

      setUserName("");
      setUserPhone("");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Please try again later",
      });
    }
  };

  const handlePhoneChange = (e: any) => {
    const value = e;
    if (/^\d*$/.test(value)) {
      setUserPhone(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
     
      if (e.key === "Enter") {
        e.preventDefault();
        handelSubmit(e); 
      }
    };

  return (
    <div style={{ padding: "80px 0px", maxWidth: "100%" }}>
      <div
        style={{
          background:
            "linear-gradient(to right, rgb(71,211,202), rgb(103,105,4))",
          padding: "5px ",
          width: "90%",
          borderRadius: "20px",
          margin: "auto",
        }}
      >
        <Container>
          <LeftSection>
            <Title style={{ color: "#FFCB42" }}>BOOK YOUR PROFIT</Title>
            <Text
              style={{ margin: "auto" }}
              className="lg:text-left sm:text-justify sm:w-full text-[12px] sm:text-[12px] md:text-[3.4vh] lg:text-[3.4vh]"
            >
              Join StockTutor&apos;s Live Masterclass to elevate your financial
              knowledge with expert-led sessions on stock market fundamentals
              and advanced strategies. Learn real-time market analysis, risk
              management techniques, and investment planning from industry
              professionals
            </Text>

            <div>
              <Text>
                <Strong>DATE -</Strong> <Highlight> 25 OCT</Highlight>
              </Text>
              <Text>
                <Strong>PERIOD -</Strong> <Highlight> 3 MONTHS</Highlight>
              </Text>
              <Text>
                <Strong>MODE -</Strong> <Highlight> HYBRID</Highlight>
              </Text>
            </div>
          </LeftSection>
          <RightSection>
            <div>
              <Subtitle>
                <span style={{ color: "#ffcb42" }}>BSE CERTIFIED</span> LIVE
              </Subtitle>
              <Subtitle>MASTER CLASS PROGRAM</Subtitle>
            </div>
            <Form style={{ width: "100%" }} onSubmit={handelSubmit} onKeyDown={handleKeyDown}  >
              <div style={{ width: "100%" }}>
                <label>Name</label>
                <Input
                  type="text"
                  placeholder=" Enter your name"
                  value={UserName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div style={{ width: "100%" }}>
                <label>Phone Number</label>
                <Input
                  type="tel"
                  value={UserPhone}
                  placeholder="Enter your mobile number"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit phone number"
                  onChange={(e) => handlePhoneChange(e.target.value)}
                />
              </div>
              <Button type="submit">Enroll Now</Button>
            </Form>

            <PaymentMethods>
              <PaymentLogo
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
                alt="Visa"
              />
              <PaymentLogo
                src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg"
                alt="Mastercard"
              />
            </PaymentMethods>
          </RightSection>
        </Container>
      </div>
    </div>
  );
};

export default BookingForm;
