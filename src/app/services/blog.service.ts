import { url } from './url'
import axios from 'axios'

const server_url = `${url}/blog`

export const getBlogs = (obj: { pageIndex: number, pageSize: number } = { pageIndex: 0, pageSize: 1000 }, match: any = {}, signal: any = undefined) => {
    // console.trace("GET CATEGORY")
    let query = new URLSearchParams({ ...obj, ...match } as any);
    return axios.get(`${server_url}?${query.toString()}`, { signal });
};

export const getBlogById = (id: string) => {
    return axios.get(`${server_url}/getById/${id}`)
};

export const getBlogBySlug = (slug: string) => {
    return axios.get(`${server_url}/getBySlug/${slug}`)
};


export const addViewCountBySlug = (slug: string) => {
    return axios.post(`${server_url}/addViewCountBySlug/${slug}`)
};
