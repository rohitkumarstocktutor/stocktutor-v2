import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/watchlist`


export const addToWatchlist = async (obj: any) => {
    return axiosAuth.post(`${server_url}`, obj);
}

export const getWatchlist = async (obj: { page: number, limit: number } = { page: 0, limit: 1000 }, match: any = {}) => {
    let query = new URLSearchParams({ ...obj, ...match } as any);
    return axiosAuth.get(`${server_url}?${query.toString()}`);
}