import axios from "axios"

import { AUTH_API_URL } from "./apiConfig"

export const addFavorite = async (
  movieData
) => {

  const token =
    localStorage.getItem("token")

  const response = await axios.post(

    `${AUTH_API_URL}/favorites/add/`,

    movieData,

    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }

  )

  return response.data

}

export const getFavorites = async () => {

  const token =
    localStorage.getItem("token")

  const response = await axios.get(

    `${AUTH_API_URL}/favorites/`,

    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }

  )

  return response.data

}
export const removeFavorite = async (
  movieId
) => {

  const token =
    localStorage.getItem("token")

  const response = await axios.delete(

    `${AUTH_API_URL}/favorites/remove/${movieId}/`,

    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }

  )

  return response.data

}
