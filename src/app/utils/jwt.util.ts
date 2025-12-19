import { jwtDecode } from 'jwt-decode'

export const decodeToken = (token: any) => {
    if (token) {
        const decoded_token = jwtDecode(token);
        return decoded_token
    }
    return null
}
