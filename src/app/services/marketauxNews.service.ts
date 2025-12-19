import { url } from './url'
import axios from 'axios'

const server_url = `${url}/marketaux`

export const getMainBlogNews = async () => {
    return await axios.get(`${server_url}/mainNews`);
}

export const refreshBlogsNews = async () => {
    return await axios.get(`${server_url}/refresh`)
}

