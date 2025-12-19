'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import '@fontsource/alfa-slab-one';
import { useParams, useRouter } from 'next/navigation';
import { getCourseById, getCourseBySlug } from '@/app/services/course.service';
import { validateCoupon, createOrder } from '@/app/services/order.service';
import { toastError, toastSuccess } from '@/app/utils/utils';
import { dispalyRzr } from "@/app/services/razorpay.service";
import { getSingleUserData, updateProfile } from '@/app/services/user.service';

const PaymentPage: React.FC = () => {
    const [fullName, setFullName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [title, setTitle] = useState("");
    const [summary, setSummary] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [tutorName, setTutorName] = useState("");
    const [courseId, setCourseId] = useState("");
    const [couponCode, setCouponCode] = useState<string>("");
    const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
    const [discount, setDiscount] = useState<number | undefined>(undefined);
    const [discountPercentage, setDiscountPercentage] = useState<number | undefined>(undefined);
    const [isCouponApplied, setIsCouponApplied] = useState<boolean>(false);
    const [showPopup, setShowPopup] = useState<boolean>(false);
    const [popupMessage, setPopupMessage] = useState<string>("");

    const params = useParams();
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getCourseBySlug(params.slug);

                const course = data.data.course;
                // console.log(course);
                setTitle(course.title);
                setSummary(course.summary);
                setPrice(course.price);
                setImage(course.tutor.image);
                setTutorName(course.tutor.name);
                setCourseId(course._id);
            } catch (error) {
                toastError('Error fetching course data');
                console.log(error);
            }
        };

        const fetchUserData = async () => {
            try {
                const userdetails = await getSingleUserData();
                setFullName(userdetails?.data?.data?.name);
                setEmail(userdetails?.data?.data?.email);

            } catch (error) {
                toastError('Error fetching user data');
                console.log(error);
            }
        };



        if (params?.checkout) fetchData();
        fetchUserData();
    }, [params.checkout]);

    function loadScript(src: any) {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }

    const validateForm = () => {
        const isValidName = fullName.trim() !== "";
        const isValidMobile = mobile.length === 10 && /^\d{10}$/.test(mobile);
        const isValidEmail = /^\S+@\S+\.\S+$/.test(email);

        if (!isValidName && !isValidMobile && !isValidEmail) {
            toastError("Please fill all the details.")
        } else if (!isValidName) {
            toastError("Please enter your full name.");
        } else if (!isValidMobile) {
            toastError("Please enter a valid 10-digit mobile number.");
        } else if (!isValidEmail) {
            toastError("Please enter a valid email address.");
        }

        return isValidName && isValidMobile && isValidEmail;
    };

    const handlePayNow = async () => {
       

        if (!validateForm()) {
            return;
        }

        await postUserData()

        const res = await loadScript(process.env.NEXT_PUBLIC_RAZORPAYSDK);
        if (!res) {
            toastError("Razorpay SDK failed to load, try again later.");
            return;
        }

        try {
            const orderData = await createOrder({
                phone: mobile,
                courseId,
                coupon: couponCode || null,
            });

            const orderDetails = orderData?.data;

            if (orderDetails.message === "Already enrolled for this course!") {
                toastError("Already enrolled for this course!");
                return;
            }

            const { amount, order_id, currency, phone } = orderDetails;
            dispalyRzr({ amount, id: order_id, currency, couponCode, phone });

            // Check if the discount percentage is 100%
            if (discountPercentage === 100) {
                setPopupMessage("Thank you for purchasing the course. You will be redirected shortly.");
                setShowPopup(true);
            }
        } catch (error) {
            console.log("Error during payment initiation:", error);
            toastError("An error occurred during payment. Try again.");
        }
    };


    const postUserData = async () => {
        try {
            const obj = {
                phone: mobile
            }
            const response = await updateProfile(obj);
            console.log(response.data, "This is mia khalifa")
        } catch (error) {
            console.log(error);
        }
    }

    const handleApplyCoupon = async () => {
        try {
            const response = await validateCoupon(couponCode, courseId);
            if (response.status === 200 && response.data.status) {
                setDiscount(response?.data?.data?.discountPrice);
                setPrice(response?.data?.data?.totalPrice);
                setDiscountPercentage(response?.data?.data?.discountPercent);
                setIsCouponApplied(true);
                setAppliedCoupon(couponCode);
                toastSuccess(response.data.message);
            } else {
                response.data.message ? toastError(response.data.message) : toastError(response.data.error.messgae);
            }
        } catch (error) {
            toastError("Error applying coupon.");
        }
    };

    const handleRemoveCoupon = async () => {
        try {
            const res = await getCourseById(courseId);
            const course = res.data.course;
            setPrice(course.price);
            setDiscount(undefined);
            setDiscountPercentage(undefined);
            setIsCouponApplied(false);
            setAppliedCoupon(null);
            setCouponCode("");
            toastSuccess("Coupon removed successfully.");
        } catch (error) {
            toastError("Error removing coupon.");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handlePayNow();
    };

    const handleClosePopup = () => {
        setShowPopup(false);
        router.push(`/all-courses/${params.slug}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
       
        if (e.key === "Enter") {
          e.preventDefault();
          handleSubmit(e); 
        }
      };

    return (
        <div className='min-h-screen pt-[120px] p-6 md:p-10 lg:p-20 bg-[#1F2A34]'>
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded-md shadow-lg text-center">
                        <h2 className="text-2xl font-semibold mb-4">Thank You!</h2>
                        <p className="text-lg mb-6">{popupMessage}</p>
                        <button
                            className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-md hover:bg-yellow-600 transition-colors duration-300"
                            onClick={handleClosePopup}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
            <div>
                <h3 className='text-center mb-8 text-4xl md:text-6xl lg:text-8xl text-white opacity-[20%]' style={{ fontFamily: 'alfa slab one' }}>
                    Checkout
                </h3>
            </div>
            <div className='flex flex-col lg:flex-row justify-center space-y-10 lg:space-y-0 lg:space-x-10'>
                <div className='flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-10 items-center bg-[#2C4559] p-6 rounded-xl shadow-lg'>
                    <Image src={image} alt='Tutor Image' height={200} width={200} className='object-contain' />
                    <div className='text-center md:text-left'>
                        <h3 className='text-2xl md:text-3xl lg:text-4xl text-[#FFCB42] mb-4' style={{ fontFamily: 'alfa slab one' }}>
                            {title}
                        </h3>
                        <p className='max-w-[300px] md:max-w-[400px] text-sm md:text-md mb-4 text-gray-300'>
                            {summary}
                        </p>
                        <p className='text-lg md:text-xl text-gray-300 mb-4'>
                            - by <span className='font-semibold'>{tutorName}</span>
                        </p>
                        
                        <p>
                            <span className='text-lg md:text-2xl text-[#FFCB42] mb-4' style={{ fontFamily: 'alfa slab one', fontWeight: '400' }}>
                                Price:
                            </span>
                            {isCouponApplied ? (
                                <>
                                    <span className='text-lg md:text-2xl text-gray-400 line-through ml-2'>
                                        ₹ {discount ? (Number(price) + Number(discount)).toFixed(2) : price}
                                    </span>
                                    <span className='text-lg md:text-2xl text-white ml-4'>
                                        ₹ {price}
                                    </span>
                                </>
                            ) : (
                                <span className='text-lg md:text-2xl text-white mb-4'> ₹ {price}</span>
                            )}
                        </p>
                    </div>
                </div>
                <div className="flex items-center justify-center w-full lg:w-auto">
                    <div className="rounded-lg bg-[#2C4559] p-6 md:p-8 lg:p-10 w-full max-w-lg space-y-6 shadow-lg">
                        <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} >
                            
                            <div className="grid grid-cols-1 gap-6 mt-4">
                                <div>
                                    <label className="block text-white text-md font-medium mb-2" htmlFor="fullName">
                                        Name
                                    </label>
                                    <input
                                        className="w-full px-4 py-2 placeholder-gray-400 text-white bg-[#01233C] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                        type="text"
                                        id="fullName"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white text-md font-medium mb-2" htmlFor="mobile">
                                        Mobile
                                    </label>
                                    <input
                                        className="w-full px-4 py-2 placeholder-gray-400 text-white bg-[#01233C] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                        type="tel"
                                        id="mobile"
                                        value={mobile}
                                        onChange={(e) => {
                                            const newValue = e.target.value.replace(/\D/g, '').slice(0, 10);
                                            setMobile(newValue);
                                        }}
                                        placeholder="Mobile"
                                        pattern="\d{10}"
                                        title="Please enter exactly 10 digits"
                                        maxLength={10}
                                    />
                                </div>
                                <div>
                                    <label className="block text-white text-md font-medium mb-2" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        className="w-full px-4 py-2 placeholder-gray-400 text-white bg-[#01233C] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Email"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white text-md font-medium mb-2" htmlFor="couponCode">
                                        Coupon
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        <input
                                            className="w-full px-4 py-2 placeholder-gray-400 text-white bg-[#01233C] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                                            type="text"
                                            id="couponCode"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder="Enter coupon code"
                                            disabled={isCouponApplied}
                                        />
                                        <button
                                            className={`px-6 py-2 ${isCouponApplied ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-yellow-500 hover:bg-yellow-600'} text-[#01233C] rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 ${isCouponApplied ? 'focus:ring-red-300' : 'focus:ring-yellow-300'}`}
                                            type="button"
                                            onClick={isCouponApplied ? handleRemoveCoupon : handleApplyCoupon}
                                        >
                                            {isCouponApplied ? 'Remove' : 'Apply'}
                                        </button>
                                    </div>
                                    {appliedCoupon && (
                                        <div className="mt-4 bg-[#00354B] p-4 rounded-md border border-gray-600">
                                            <p className="text-white text-md mb-2">
                                                <span className="font-semibold">Applied Coupon:</span> {appliedCoupon}
                                            </p>
                                            <p className="text-white text-md">
                                                <span className="font-semibold">Discount:</span> {discountPercentage}%
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-center mt-6">
                                <button
                                    className="w-full px-6 py-3 bg-yellow-500 text-black font-semibold rounded-md shadow-md hover:bg-yellow-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
                                    type="submit"
                                >
                                    Pay Now
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaymentPage;
