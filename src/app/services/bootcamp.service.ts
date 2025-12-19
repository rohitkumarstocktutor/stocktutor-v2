import axiosAuth from '@/services/axios.service'
import { url } from './url'
import axios from 'axios'

const server_url = `${url}/bootcamp`

export const getBootcampDataBySlug = async(slug: string) => {
    return axios.get(`${server_url}/get-bootcamp-by-slug/${slug}`);
}