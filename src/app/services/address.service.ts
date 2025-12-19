import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/address`


export const saveAddress = async (obj: any) => {
    return axiosAuth.post(`${server_url}`, obj);    
}

export const getAddress = async () => {
    return axiosAuth.get(`${server_url}`);    
}