import { url } from './url'
import axiosAuth from '@/services/axios.service'


const server_url = `${url}/wallet`;

export const getUserWallet = async () => {
    return await axiosAuth.get(`${server_url}`);
}