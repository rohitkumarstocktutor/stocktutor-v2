import axios from 'axios';
import { url } from './url';
url
const API_URL = `${url}/stocks/topgainerlooser`

export const fetchGrowwStocks = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data.exploreCompanies;
  } catch (error) {
    console.error('Error fetching stocks data:', error);
    throw error;
  }
};
