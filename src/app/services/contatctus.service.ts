import { url } from './url'
import axios from 'axios'

const server_url = `${url}/contactus`;

export const saveUserMessage = async (obj: any) => {
    return axios.post(`${server_url}`, obj)
}