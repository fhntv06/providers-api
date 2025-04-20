import axios from 'axios'

const url = `${process.env.REACT_APP_HOST}`

export const get = (handle, options) => (
  axios.get(`${url}/${handle}`, options)
)
export const post = (handle, data = {}, options) => (
  axios.post(`${url}/${handle}`, data, options)
)
export const put = (handle, data = {}, options) => (
  axios.put(`${url}/${handle}`, data, options)
)
export const patch = (handle, data = {}, options) => (
  axios.patch(`${url}/${handle}`, data, options)
)
export const deleteMethod = (handle, data = {}, options) => (
  axios.delete(`${url}/${handle}`, { data, ...options })
)
