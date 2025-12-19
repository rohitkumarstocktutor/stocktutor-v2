import axios from 'axios'
import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/api/v1/masterclassLead`;

export const MasterClassLeadsLanding = async (obj: any) => {

    try{
        return axios.post(`${server_url}/create`,{
            name: obj.name,
            phone: obj.phone,
            email: obj.email,
        })
    } catch (error) {
        throw new Error
    }
};