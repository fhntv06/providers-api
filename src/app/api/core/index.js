import axios from 'axios'

const url = `${process.env.REACT_APP_HOST}`

export const get = async (handle, options) => (
  axios.get(`${url}/${handle}`, options)
)
export const post = async (handle, data = {}, options) => (
  axios.post(`${url}/${handle}`, data, options)
)
export const put = async (handle, data = {}, options) => (
  axios.put(`${url}/${handle}`, data, options)
)
export const patch = async (handle, data = {}, options) => (
  axios.patch(`${url}/${handle}`, data, options)
)
export const deleteMethod = async (handle, data = {}, options) => (
  axios.delete(`${url}/${handle}`, { data, ...options })
)
