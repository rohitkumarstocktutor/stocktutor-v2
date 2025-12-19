import axios from 'axios';
import { url } from './url';

// const server_url = 'http://localhost:8001/api/lead';
const server_url = `${url}/api/lead`;


export const sebiralead = async (name: string, email: string, number: string) => {
  try {
    const response = await axios.post(`${server_url}`, {
      name: name,
      email: email,
      mobile: number,
    });

    if (response.status === 201 || response.status === 200) {
      return {
        success: true,
        message: "Lead information successfully submitted!",
      };
    } else {
      return {
        success: false,
        message: response.data.message || "Failed to submit lead information.",
      };
    }
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "An error occurred. Please try again later.",
    };
  }
};
