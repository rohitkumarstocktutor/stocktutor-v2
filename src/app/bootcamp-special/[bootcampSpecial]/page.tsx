"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import axiosAuth from "@/services/axios.service";
import { createBootcamp } from "@/app/services/order.service";
import { url } from "@/app/services/url";
import Loader from "@/app/loading";
import { toastError, toastSuccess } from "@/app/utils/utils";
import { useParams, useRouter } from "next/navigation";
import { getCourseBySlug } from "@/app/services/course.service";
import { useSpring, animated } from 'react-spring';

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
    const params = useParams();
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getCourseBySlug(params?.bootcampSpecial);
                const course = response?.data?.course;
                if (course) {
                    setPrice(course.bootcampPrice || course.price);
                    setMrp(course.mrp);
                    setTitle(course.title);
                    setImage(course.tutor.image);
                    setCourseId(course._id);
                    setDiscountPercentage(Math.ceil(((Number(course.mrp) - Number(course.bootcampPrice)) / Number(course.mrp)) * 100));
                    setSeatOffer(course.seatOffer || 10)
                }
            } catch (error) {
                toastError("Error fetching course data");
                console.error(error);
            }
        };
        fetchData();
    }, [params.slug]);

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
            setIsPaying(true);
            const checkValidation = validation(studentPhone, studentEmail);
            if (checkValidation === 2) {
                toastError("Phone Number Must be 10 digits.");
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
                courseId,
                true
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
                const data = {
                    orderCreationId: order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_signature: response.razorpay_signature,
                };

                try {
                    const result = await axiosAuth.post(`${url}/bootcamp/verification`, data);
                    if (result.data.status === true) {
                        toastSuccess("Payment successful!");
                        setTimeout(() => {
                            router.push("/thank-you");
                        }, 3000);
                    } else {
                        toastError("Payment verification failed.");
                    }
                } catch (error) {
                    toastError("Payment verification error.");
                    console.error(error);
                }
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
        transform: 'translateY(0)',
        from: { opacity: 0, transform: 'translateY(-20px)' },
        config: { tension: 200, friction: 20 }
    });

    const formAnimation = useSpring({
        opacity: 1,
        transform: 'translateY(0)',
        from: { opacity: 0, transform: 'translateY(20px)' },
        config: { tension: 200, friction: 20 },
        delay: 200
    });

    const buttonAnimation = useSpring({
        opacity: 1,
        transform: 'translateY(0)',
        from: { opacity: 0, transform: 'translateY(20px)' },
        config: { tension: 200, friction: 20 },
        delay: 400
    });

    if (!title) return <Loader />;

    return (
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
                        <div className="flex justify-center items-center">
                            <Image
                                alt="tutor"
                                src={image}
                                priority
                                height={1080}
                                width={1920}
                                className="h-24 w-24 bg-white p-2 rounded-full shadow-lg"
                            />
                        </div>
                    </div>
                    <div className="mt-4 w-full bg-[#f3f4f6] py-2 px-4 text-center rounded-lg">
                        <span className="text-[#1a202c] text-sm md:text-base font-semibold">
                            Offer: {discountPercentage}% off only for the first {seatOffer} enrollments
                        </span>
                    </div>
                </animated.div>

                {/* Form Section */}
                <animated.div style={formAnimation} className="w-full p-6">
                    <form className="flex flex-col space-y-6">
                        {/* Full Name */}
                        <div className="flex flex-col space-y-2">
                            <label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                placeholder="Your Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            />
                        </div>

                        {/* Email Address */}
                        <div className="flex flex-col space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={studentEmail}
                                onChange={(e) => setStudentEmail(e.target.value)}
                                placeholder="example@example.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            />
                        </div>

                        {/* Mobile Number */}
                        <div className="flex flex-col space-y-2">
                            <label htmlFor="mobile" className="text-sm font-medium text-gray-700">
                                Mobile Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                id="mobile"
                                value={studentPhone}
                                onChange={(e) => setStudentPhone(e.target.value)}
                                placeholder="Your Phone"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            />
                        </div>

                        {/* Submit Button */}
                        <animated.button
                            style={buttonAnimation}
                            onClick={handlePayment}
                            disabled={isPaying}
                            className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-md shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200"
                        >
                            {isPaying ? "Paying...." : `Pay ₹${Number(price).toFixed(2)}`}
                        </animated.button>

                        {/* Disclaimer */}
                        <div className="text-gray-500 text-sm text-center">
                            By proceeding, you agree to our <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
                        </div>
                    </form>
                </animated.div>
            </div>
        </div>
    );
}
