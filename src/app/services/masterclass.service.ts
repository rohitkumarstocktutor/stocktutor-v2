import axios from 'axios'
import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/session`;

export const getMasterClass = async (auth:any) => {

    if(auth === "AUTHORIZED"){
        return await axiosAuth.get(`${server_url}/active/foruser`);
    }else{
        return await axios.get(`${server_url}/active/foruser`);
    }
};
// export async function getMasterClass() {
//     const response = await axios.get(`${server_url}/active/foruser`);
//     return [];
// }
// export const getMasterClass = async () => {
//     try {
//         const response = await axios.get(`${server_url}/active/foruser`);
//         if (!response) {
//             throw new Error('Network response was not ok');
//         }
//         const data = await response.data;
//         return data;
//     } catch (error) {
//         console.error('Error fetching courses:', error);
//         return [];
//     }
// };

export const enrollMasterClass = async (obj: any) => {
    return await axiosAuth.post(`${server_url}/enroll`, obj);
};

export const checkEnrollementStatus = async (Id: any, session: any) => {
    if (session.status == "authenticated"){
        return await axiosAuth.get(`${server_url}/check/enrollmentstatus?masterclassId=${Id}`);
    }else{
        return {
            data: {
                enrolledStatus: false
            }
        }
    }
};

export const getUserMasterClass = async () => {
    return await axiosAuth.get(`${server_url}/enrolled/masterclass`)
}