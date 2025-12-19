import axios from 'axios'
import { url } from './url'
import axiosAuth from '@/services/axios.service'

const server_url = `${url}/email`;

// Subscribe function to call the API
export const subscribe = async (email: string) => {
  try {
    const response = await axios.post(`${server_url}/subscribe`, {
      email: email,
    });

    // Check if the response is successful
    if (response.status === 201) {
      return {
        success: true,
        message: "Successfully subscribed!",
      };
    } else {
      return {
        success: false,
        message: response.data.message || "Subscription failed.",
      };
    }
  } catch (error: any) {
    // Handle the error
    return {
      success: false,
      message: error.response?.data?.message || "An error occurred. Please try again later.",
    };
  }
};
