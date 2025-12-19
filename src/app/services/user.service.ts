import axiosAuth from "@/services/axios.service";
import { url } from "./url";
import axios from "axios";

const server_url = `${url}/users`;

export const registerUser = async (obj: any) => {
  return axios.post(`${server_url}/register`, obj);
};
export const loginUser = async (obj: any) => {
  return axios.post(`${server_url}/web-login`, obj);
};

export const getSingleUserData = async () => {
  return axiosAuth.get(`${server_url}/getProfile`);
};

export const updateProfile = async (obj: any) => {
  return axiosAuth.patch(`${server_url}/updateProfile`, obj);
};

export const updateProfilePicture = async (obj: any) => {
  return axiosAuth.patch(`${server_url}/update/profileimage`, obj);
};

export const deleteUserAccount = async (password: any) => {
  return axiosAuth.delete(`${server_url}/account?pass=${password}`);
};

export const sendOTPemail = async (obj: any) => {
  return axiosAuth.post(`${server_url}/send/otp`, obj);
};

export const verifyOTPemail = async (obj: any) => {
  return axiosAuth.post(`${server_url}/verify/otp`, obj);
};

export const changePassword = async (obj: any) => {
  return axiosAuth.patch(`${server_url}/update/password`, obj);
};

export const leadsRegistration = async (UserName: any, UserPhone: any) => {
  return axios.post(`${url}/leads/newleads`, {
    Name: UserName,
    Phone: UserPhone,
  });
};

export const updateUserVideoProgress = async (
  videoId: any,
  courseId: any,
  progress: any,
  lastPosition: any
) => {
  return axiosAuth.patch(`${url}/update-course-progress`, {videoId, courseId,progress, lastPosition});
};
