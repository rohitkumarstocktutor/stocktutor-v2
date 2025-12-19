import React from "react";
import "@fontsource/alfa-slab-one";
import { Metadata } from "next";
export default function RefundPolicy() {
  return (
    <>
      <title>Refund Policy - StockTutor</title>
      <link
        rel="canonical"
        href="https://stocktutor.com/refund-policy"
        key="canonical"
      />
      <div className="lg:max-w-[80%] md:max-w-[90%] max-w-[95%] mx-auto py-16">
        <meta
          name="description"
          content="Read StockTutor's Refund Policy to understand our process for returns and refunds. Learn about your options for a hassle-free return and refund experience."
        />

        <div className="text-white p-4">
          <h1
            style={{ fontFamily: "alfa slab one" }}
            className="text-[#FFCB42] lg:text-3xl md:text-2xl text-xl text-center pt-20 "
          >
            Cancellation & Refund Policy
          </h1>
          <p className="pt-4 text-xs md:text-lg lg:text-lg text-justify">
            <strong>
              <span className="text-gray"> VARAH EDUCOM PRIVATE LIMITED</span>{" "}
              believes in helping its customers as far as possible and has
              therefore a liberal cancellation policy. Under this policy:
            </strong>
          </p>
          <br />
          <ul className="list-disc list-inside space-y-2 text-justify text-xs md:text-lg lg:text-lg">
            <li>
              Cancellations will be considered only if the request is made
              immediately within one hour of placing the order. However, the
              cancellation request may not be entertained if the orders have
              been communicated to the vendors/merchants and they have initiated
              the process of shipping them.
            </li>
            <li>
              VARAH EDUCOM PRIVATE LIMITED does not accept cancellation requests
              for perishable items like flowers, eatables, etc. However, a
              refund/replacement can be made if the customer establishes that
              the quality of the product delivered is not good.
            </li>
            <li>
              In case of receipt of damaged or defective items, please report
              the same to our Customer Service team. The request will, however,
              be entertained once the merchant has checked and determined the
              same on their end. This should be reported within 7 days of
              receipt of the products.
            </li>
            <li>
              If you feel that the product received is not as shown on the site
              or does not meet your expectations, you must bring it to the
              notice of our customer service within 7 days of receiving the
              product. The Customer Service Team will take an appropriate
              decision after reviewing your complaint.
            </li>
            <li>
              For complaints regarding products that come with a warranty from
              manufacturers, please refer the issue to them.
            </li>
            <li>
              For any refunds approved by VARAH EDUCOM PRIVATE LIMITED, it will
              take 3-5 days for the refund to be processed to the end customer.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
