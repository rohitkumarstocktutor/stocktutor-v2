import axios from "axios"
import { url } from "./url"

export const getStudentToolsBySlug = (slug: any) => {
    return axios.get(`${url}/studenttools/getBySlug?Studenttoolsslug=${slug}`)
    
}