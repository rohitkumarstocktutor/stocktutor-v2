import { generateSignature } from '../lib/payloadSign'
import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/order`

export const createOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}/create`, obj)
}

export const createMasterClassOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}/createmasterclass`, obj)
}

export const getOrder = async () => {
    return axiosAuth.get(`${server_url}`)
}

export const initiatePayment = async (id: any) => {
    window.location.href = `${server_url}/initiatePayment?orderId=${id}`
}

export const validateCoupon = async (couponCode: any, courseId: any) => {
    return axiosAuth.post(`${url}/coupons/validateCoupons`, { couponCode, courseId });
};


export const createBootcamp = async (phoneNumber: any, email: any, name: any, bootcamp_id: any, isSpecial: boolean) => {
    const payloadSignature = generateSignature({Student_Phone: phoneNumber, Student_Email: email, Student_Name: name, bootcamp_id, isSpecial});
    const payload = {
        Student_Email: email,
        Student_Phone: phoneNumber,
        Student_Name: name,
        bootcamp_id,
        isSpecial
    };
    return axiosAuth.post(`${url}/bootcamp/payment`, {payload, payloadSignature})
}