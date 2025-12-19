"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import axiosAuth from "@/services/axios.service";
import { createMAsterclassPayment } from "../services/masterclassPayment.service";
import { url } from "@/app/services/url";
import Loader from "@/app/loading";
import { toastError, toastSuccess } from "@/app/utils/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useSpring, animated } from "react-spring";
import Script from "next/script";

export default function PaymentPage() {
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [mrp, setMrp] = useState(0);
  const [price, setPrice] = useState(0);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [courseId, setCourseId] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState<number>();
  const [seatOffer, setSeatOffer] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const name = searchParams.get("name") || "";
    const email = searchParams.get("email") || "";
    const phone = searchParams.get("phone") || "";

    setStudentName(name);
    setStudentEmail(email);
    setStudentPhone(phone);

    // Static course details
    setTitle("Masterclass Bootcamp Registration");
    setPrice(11);
    setMrp(999);
    setDiscountPercentage(99);
    setSeatOffer("10");
    setCourseId("your-static-course-id");
  }, []);

  function loadScript(src: any) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  const validation = (phone: string, email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 1;
    if (phone.length !== 10) return 2;
    return 0;
  };

  const handlePayment = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsPaying(true);

    const isValid = validation(studentPhone, studentEmail);
    if (isValid === 1) return toastError("Invalid Email Address.");
    if (isValid === 2) return toastError("Phone Number must be 10 digits.");

    const res = await loadScript(process.env.NEXT_PUBLIC_RAZORPAYSDK);
    if (!res) {
      toastError("Unable to load Razorpay SDK");
      return;
    }

    try {
      const response = await createMAsterclassPayment(
        studentPhone,
        studentEmail,
        studentName
      );

      const orderDetails = response?.data;
      if (!orderDetails) {
        toastError("Order creation failed");
        return;
      }

      const { amount, order_id, currency, phone } = orderDetails;
      bootcampRzrpay({ amount, id: order_id, currency, phone });
    } catch (error: any) {
      toastError(error.response?.data?.message || "Payment error");
    } finally {
      setIsPaying(false);
    }
  };

  const bootcampRzrpay = ({ amount, id: order_id, currency, phone }: any) => {
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
      amount: amount.toString(),
      currency,
      prefill: {
        contact: phone,
        name: studentName,
        email: studentEmail,
      },
      name: "Stock Tutor",
      description: "Course Payment",
      order_id,
      handler: async (response: any) => {
        // ✅ Skip verification and redirect to thank-you page
        toastSuccess("Payment successful!");
        setTimeout(() => {
          router.push("/thankyou");
        }, 2000);
      },
      notes: {
        address: "Stock Tutor Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    //@ts-ignore
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const headerAnimation = useSpring({
    opacity: 1,
    transform: "translateY(0)",
    from: { opacity: 0, transform: "translateY(-20px)" },
    config: { tension: 200, friction: 20 },
  });

  const formAnimation = useSpring({
    opacity: 1,
    transform: "translateY(0)",
    from: { opacity: 0, transform: "translateY(20px)" },
    config: { tension: 200, friction: 20 },
    delay: 200,
  });

  const buttonAnimation = useSpring({
    opacity: 1,
    transform: "translateY(0)",
    from: { opacity: 0, transform: "translateY(20px)" },
    config: { tension: 200, friction: 20 },
    delay: 400,
  });

  if (!title) return <Loader />;

  return (
    <>
      {/* Forex Paid */}

      <Script id="meta-pixel" strategy="afterInteractive">
        {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '708074235161705');
            fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=708074235161705&ev=PageView&noscript=1"

        />
      </noscript>

      {/* Vibhor Algo Paid */}

      <Script id="meta-pixel" strategy="afterInteractive">
        {`
                          !function(f,b,e,v,n,t,s)
                          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                          n.queue=[];t=b.createElement(e);t.async=!0;
                          t.src=v;s=b.getElementsByTagName(e)[0];
                          s.parentNode.insertBefore(t,s)}(window, document,'script',
                          'https://connect.facebook.net/en_US/fbevents.js');
                          fbq('init', '10063880773727526');
                          fbq('track', 'PageView');
              `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=10063880773727526&ev=PageView&noscript=1"
        />
      </noscript>

      <div className="bg-gray-100 h-screen py-0 md:py-8">
        <div className="max-w-md mx-auto bg-white shadow-lg overflow-hidden flex flex-col rounded-none md:rounded-3xl">
          {/* Header */}
          <animated.div style={headerAnimation} className="bg-[#01233c] p-6 flex flex-col justify-center items-center rounded-none md:rounded-t-3xl">
            <Image
              src="https://st-staticimg.s3.ap-south-1.amazonaws.com/assets/logo.png"
              alt="logo"
              priority
              width={1920}
              height={1080}
              className="h-10 w-auto"
            />
            <div className="w-full mt-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-col items-start space-y-2 !max-w-[70%]">
                <h2 className="text-xl font-semibold text-white ">{title}</h2>
                <p className="flex space-x-3 items-center text-gray-300">
                  <span className="text-xl text-green-400">₹{Number(price).toFixed(2)}</span>
                  <span className="line-through text-red-500 text-sm">₹{Number(mrp).toFixed(2)}</span>
                  <span className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {discountPercentage}% OFF
                  </span>
                </p>
              </div>
            </div>
          </animated.div>

          {/* Form Section */}
          <animated.div style={formAnimation} className="w-full p-6">
            <form className="flex flex-col space-y-6">
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="example@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="mobile" className="text-sm font-medium text-gray-700">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="Your Phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm"
                />
              </div>

              <animated.button
                style={buttonAnimation}
                onClick={handlePayment}
                disabled={isPaying}
                className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-md shadow-lg hover:bg-indigo-700"
              >
                {isPaying ? "Paying..." : `Pay ₹${Number(price).toFixed(2)}`}
              </animated.button>

              <div className="text-gray-500 text-sm text-center">
                By proceeding, you agree to our <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
              </div>
            </form>
          </animated.div>
        </div>
      </div>
    </>

  );
}
