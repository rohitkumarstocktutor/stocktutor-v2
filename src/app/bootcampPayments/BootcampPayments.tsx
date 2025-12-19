"use client";
import Image from "next/image";
import "./page.css";
import { useState } from "react";
import { toastError, toastSuccess } from "../utils/utils";
import axiosAuth from "@/services/axios.service";
import { createBootcamp } from "../services/order.service";
import { url } from "../services/url";
import Loader from "../loading";

export default function PaymentPage({ data }: any) {
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const display_amount = `₹${data.price}.00`

  console.log("Props Data", data)

    const viewFunction = async() => {
      setShowPaymentForm(true);
    }

  function loadScript(src: any) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  const validation = (studentPhone: string, studentEmail: string) => {
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(studentEmail)) {
        return 1;
      }
      if (studentPhone.length !== 10) {
        return 2;
      }
      return 0;
    } catch (error: any) {
      throw new Error(error.message);
    }
  };

  const handlePayment = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const checkValidation = validation(studentPhone, studentEmail);
      if (checkValidation === 2) {
        toastError("Phone Number Must be 10 digit.");
        return;
      }
      if (checkValidation === 1) {
        toastError("Invalid Email Address.");
        return;
      }
      const res = await loadScript(process.env.NEXT_PUBLIC_RAZORPAYSDK);
      if (!res) {
        toastError("Something went wrong, try again later.");
        return;
      }

      const response = await createBootcamp(
        studentPhone,
        studentEmail,
        studentName,
        data._id
      );
      const orderDetails = response?.data;

      if (!orderDetails) {
        toastError("Payment failed, try again.");
        return;
      }

      const { amount, order_id, currency, phone } = orderDetails;
      bootcampRzrpay({ amount, id: order_id, currency, phone });
    } catch (error: any) {
      toastError(error.response?.data?.message || error.message);
    }
  };

  const bootcampRzrpay = async ({
    amount,
    id: order_id,
    currency,
    phone,
  }: any) => {
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      amount: amount.toString(),
      currency: currency,
      prefill: {
        contact: `+91${phone}`,
        Name: studentName,
        Email: studentEmail,
      },
      name: "Stock Tutor",
      description: "courses",
      order_id: order_id,
      handler: async function (response: any) {
        const data = {
          orderCreationId: order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
        };

        try {
          const result = await axiosAuth.post(
            `${url}/bootcamp/verification`,
            data
          );
          if (result.data.status === false) {
            toastError("Payment failed, try again.");
            return;
          }
          if (result.data.status === true) {
            toastSuccess("Payment confirmation success");
            setTimeout(() => {
              window.location.href = "https://stocktutor.com";
            }, 3000);
          }
        } catch (error: any) {
          toastError(error.response?.data?.message || error.message);
        }
      },
      notes: {
        address: "Gurugram Stock Tutor",
      },
      theme: {
        color: "#0000FF",
      },
    };

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.open();
  };

  if (!data) {
    return (
      <Loader/>
    );
  }

  return (
    <div className="container">
      <div className="column1">
        <div className="logo-container">
          <Image
            style={{
              padding: "4px",
              borderRadius: "2px",
              border: "1px solid transparent",
              boxShadow: "0 0 4px rgba(0, 0, 0, 0.2)",
            }}
            src="https://res.cloudinary.com/dtjsipwvp/image/upload/v1721514793/NRbEEsMUriKyMo_large_sdb0w7.png"
            alt="logo"
            priority
            width={70}
            height={70}
          />
          <span style={{ fontSize: "20px", fontWeight: "700", color: "#000080" }}>Stock Tutor</span>
        </div>
        <h1>{data.title}</h1>
        <h4>
          <span>Offer: </span>
          <span style={{ color: "black" }}>50% off only for the first 10 enrollments</span>
        </h4>
        <p className="original-price">Original Fees: ₹{data.mrp}</p>
        <p className="offer-price">Enroll Now for: ₹{data.price}.00 only</p>
        <p className="description">
          {data.description}
        </p>

        <Image alt="sir" src={data} priority height={350} width={250} />
        <div>
          <hr style={{ height: "3px", color: "gray" }} />
          <div style={{ paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontSize: "14px", fontWeight: "600" }}>Secured by</p>
            <Image alt="razorpaylog" src="https://cdn.razorpay.com/logo.svg" priority width={100} height={20} />
          </div>
        </div>
        <button className="next-button" onClick={viewFunction}>Next</button>
      </div>
      <div className="column2"></div>
      <div className={`payment-form ${showPaymentForm ? "show-payment-form" : ""}`} id="main-view">
        <h4 style={{ paddingLeft: "2rem" }}>Payment Details</h4>
        <form>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input type="text" id="amount" value={display_amount} readOnly />
          </div>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="text"
              id="phone"
              value={studentPhone}
              onChange={(e) => setStudentPhone(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={studentEmail}
              onChange={(e) => setStudentEmail(e.target.value)}
            />
          </div>
        </form>
        <div className="form-actions">
          <Image className="VISA" style={{ marginLeft: "3rem" }} src="https://res.cloudinary.com/dtjsipwvp/image/upload/v1721526027/pay_methods_branding_yt4vva.png" alt="Razorpay" width={250} height={10} />
          <button type="button" className="pay-button" onClick={handlePayment}>
            Pay now ₹{data.price}.00
          </button>
        </div>
      </div>
    </div>
  );
}
