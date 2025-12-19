import axiosAuth from '@/services/axios.service'
import { url } from './url'


const server_url = `${url}/zoom`

export const joinMeeting = async (obj: any) => {
    return axiosAuth.post(`${server_url}/join`,obj)
}

export const getMeetingList = async ({batch,shift,masterClassId}: any) => {
    return axiosAuth.get(`${server_url}?batch=${batch}&shift=${shift}&masterClassId=${masterClassId}`)
}

export const getMeetingDetails = async (meetId: any) => {
    return axiosAuth.get(`${server_url}/${meetId}`)
}
