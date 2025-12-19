import { url } from './url'
import axios from 'axios'

const server_url = `${url}/stocks`

export const getTopGainerLooser = async () => {
    return await axios.get(`${server_url}/topgainerlooser`);
}

