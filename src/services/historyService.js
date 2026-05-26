import axios from "axios"

import { AUTH_API_URL } from "./apiConfig"

export const addWatchHistory = async (
    movieData
) => {

    const token =
        localStorage.getItem("token")

    const response = await axios.post(

        `${AUTH_API_URL}/history/add/`,

        movieData,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    )

    return response.data

}

export const getWatchHistory = async () => {

    const token =
        localStorage.getItem("token")

    const response = await axios.get(

        `${AUTH_API_URL}/history/`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    )

    return response.data

}
