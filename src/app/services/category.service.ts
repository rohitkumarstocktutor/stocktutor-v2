import { url } from './url'
import axios from 'axios'

const server_url = `${url}/category`

export const getCategory = (obj: { pageIndex: number, pageSize: number } = { pageIndex: 0, pageSize: 1000 }, match: any = {}, signal: any = undefined) => {
    let query = new URLSearchParams({ ...obj, ...match } as any);
    return axios.get(`${server_url}/getCategory?${query.toString()}`, { signal });
};

export const getCategoryById = (id: string) => {
    return axios.get(`${server_url}/getById/${id}`)
};
  