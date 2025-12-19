import { toastError, toastSuccess } from '../utils/utils'
import axiosAuth from '@/services/axios.service'
import { url } from './url';

const server_url = `${url}/order`;

export const dispalyRzr = async ({ amount, id: order_id, currency, couponCode, phone }) => {
    const options = {
        key: process.env.NEXT_RZR_PAY,
        amount: amount,
        currency: currency,
        name: "Stock Tutor.",
        description: "courses",
        prefill: {
            "contact": `+91${phone}`
        },
        order_id: order_id,
        handler: async function (response) {
            const data = {
                orderCreationId: order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                coupon: couponCode
            };
            const result = await axiosAuth.post(`${server_url}/payment-success`, data);
            if (!result) {
                toastError(`payment faild try again`)
            }
            const { redirectUrl } = result?.data
            window.location.href = `https:/stocktutor.com/${redirectUrl}`;
        },
        notes: {
            address: "gurugram stock tuttor",
        },
        theme: {
            color: "##0000FF",
        },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
}


