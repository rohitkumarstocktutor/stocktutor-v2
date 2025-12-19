import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/virtualtrade`


export const addVirtualOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}`, obj);
}



export const addVirtualInteraDayMarketOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}/Interaday/Market`, obj);
}

export const sellVirtualInteraDayMarketOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}/Interaday/Market/Sell`, obj);
}


export const addVirtualDeliveryLimitOrder = async (obj: any) => {
    return axiosAuth.post(`${server_url}/Delivery/Limit`, obj);
}



export const addOrderReason = async (obj: any) => {
    return axiosAuth.post(`${server_url}/addOrderReason`, obj);
}



export const addVirtualDeliveryStoplossMarket = async (obj: any) => {
    return axiosAuth.post(`${server_url}/Delivery/Stoplossmarket`, obj);
}

export const addVirtualOrderSell = async (obj: any) => {
    return axiosAuth.post(`${server_url}/sell`, obj);
}

export const getVirtualOrder = async () => {
    return axiosAuth.get(`${server_url}`);
}


export const getVirtualHoldingOrder = async () => {
    return axiosAuth.get(`${server_url}/getAllHoldings`);
}


export const getAllPositions = async () => {
    return axiosAuth.get(`${server_url}/getAllPositions`);
}


export const getPortfolioData = async () => {
    return axiosAuth.get(`${server_url}/portfoliodata`);
}