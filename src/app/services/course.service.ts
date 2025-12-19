import axiosAuth from '@/services/axios.service'
import { url } from './url'
import axios from 'axios'

const server_url = `${url}/course`

export const getAllCourses = async () => {
    try {
        const response = await axios(`${server_url}/getAllcourses`);
        if (!response) {
            throw new Error('Network response was not ok');
        }
        const data = await response.data.courses;
        return data;
    } catch (error) {
        console.error('Error fetching courses:', error);
        return [];
    }
};


export const getCourseBySlug = async (slug: any) => {
    return axios.get(`${server_url}/getCourseBySlug/${slug}`)
}


export const getUserCourse = async () => {
    return axiosAuth.get(`${server_url}/enrolled/Courses`);
}

export const getCourseById = async (id: any) => {
    return axiosAuth.get(`${server_url}/getCourseById/${id}`)
};

export const getCourseProgress = async () => {
    return axiosAuth.get(`${server_url}/getCourse/progress`);
}

export const checkPurchase = async (courseId: any, session: any) => {
    if (session.status == "authenticated") {
        return axiosAuth.get(`${server_url}/accesscheck/${courseId}`)
    } else {
        return {
            data: {
                access: false
            }
        }
    }
}