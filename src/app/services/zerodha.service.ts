import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/zerodha`;


export const getInstruments = async (obj: { page: number, limit: number } = { page: 0, limit: 1000 }, match: any = {}) => {
    let query = new URLSearchParams({ ...obj, ...match } as any);
    return await axiosAuth.get(`${server_url}/instrument?${query.toString()}`)
}


export const getHistoricalInstrumentData = async (obj: any) => {
    return await axiosAuth.post(`${server_url}/historical`, obj)
}

