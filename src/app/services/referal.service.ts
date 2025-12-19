import { url } from './url'
import axios from 'axios'

const server_url = `${url}/referal`


export const redeemReferal = async (obj: any) => {
    return axios.post(`${server_url}`, obj);
}