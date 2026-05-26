import axios from "axios"

import { AUTH_API_URL } from "./apiConfig"

export const registerUser = async (userData) => {

    const response = await axios.post(
        `${AUTH_API_URL}/register/`,
        userData
    )

    return response.data
}

export const loginUser = async (userData) => {

    const response = await axios.post(
        `${AUTH_API_URL}/login/`,
        userData
    )

    return response.data
}
