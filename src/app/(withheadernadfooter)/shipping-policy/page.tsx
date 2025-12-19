import React from "react";
import "@fontsource/alfa-slab-one";
import { Metadata } from "next";

export default function ShippingPolicy() {
  return (
    <>
      <title>Shipping Policy - StockTutor</title>
      <link
        rel="canonical"
        href="https://stocktutor.com/Shippingpolicy"
        key="canonical"
      />
      <meta
        name="description"
        content="StockTutor: Read our comprehensive shipping policy to understand delivery times, shipping costs, and order tracking. Ensure a seamless purchase experience with StockTutor!"
      ></meta>
      <div className="pb-10 lg:max-w-[80%] md:max-w-[85%] max-w-[95%] mx-auto min-h-screen">
        <title>Shipping Policy - StockTutor</title>
        <link
          rel="canonical"
          href="https://stocktutor.com/shipping-policy"
          key="canonical"
        />
        <meta
          name="description"
          content="StockTutor: Read our comprehensive shipping policy to understand delivery times, shipping costs, and order tracking. Ensure a seamless purchase experience with StockTutor!"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 pb-20">
          <div className="text-center">
            <h1
              style={{ fontFamily: "alfa slab one" }}
              className="text-[#FFCB42] lg:text-3xl md:text-2xl text-xl text-center pt-60 pb-6"
            >
              Shipping & Delivery Policy
            </h1>
            <h2 className="text-gray-400 mt-2">
              Shipping is not applicable for business.
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}
