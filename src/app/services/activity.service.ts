import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/activity`

export const addActivity = async (obj: any, session: any) => {
    if(session.status === 'authenticated'){
        return axiosAuth.post(`${server_url}`, obj)
    }else{
        return;
    }
}

export const getActivities = async () => {
    return axiosAuth.get(`${server_url}`);  
}