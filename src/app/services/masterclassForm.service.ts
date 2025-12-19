import axios from 'axios'
import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/masterclass-form-lead`;

export const MasterClassFormLeads = async (obj: any) => {

    try{
        return axios.post(`${server_url}/masterclassFormLead`,{
            name: obj.name,
            phone: obj.phone,
        })
    } catch (error) {
        throw new Error
    }
};