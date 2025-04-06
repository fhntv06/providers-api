import axios from 'axios'

import { getStorage } from '../../utils/localStorage'

const url = `${process.env.REACT_APP_HOST}`

const headers = {
  'Content-Type': 'application/json',
}

const getHeaders = () => {
  const token = getStorage('token')

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  return headers
}

export const get = async (handle) => (
  axios.get(`${url}/${handle}`,{ headers: { ...getHeaders() }})
)
export const post = async (handle, data = {}) => {
  console.log(handle, data)

  return axios.post(`${url}/${handle}`, data, {headers: {...getHeaders()}})
}
export const put = async (handle, data = {}) => (
  axios.put(`${url}/${handle}`, data, { headers: { ...getHeaders()}})
)
export const patch = async (handle, data = {}) => (
    axios.patch(`${url}/${handle}`, data, { headers: { ...getHeaders()}})
)
export const deleteMethod = async (handle, data = {}) => (
  axios.delete(`${url}/${handle}`, { data, headers: { ...getHeaders()} })
)
