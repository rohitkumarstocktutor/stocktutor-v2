import { generateSignature } from '../lib/payloadSign'
import { url } from './url'
import axiosAuth from '@/services/axios.service'


export const createMAsterclassPayment = async (phoneNumber: any, email: any, name: any) => {
    const payloadSignature = generateSignature({Student_Phone: phoneNumber, Student_Email: email, Student_Name: name});
    const payload = {
        Student_Email: email,
        Student_Phone: phoneNumber,
        Student_Name: name,
    };
    return axiosAuth.post(`${url}/api/v1/masterclass-lead-payment/masterclass-payment`, {payload, payloadSignature})
}