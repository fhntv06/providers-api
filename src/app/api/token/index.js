import { getSessionStorage, setSessionStorage } from '../../utils'
import { post } from '../core'

export const postToken = (data) => post('token/', data)
export const postRefreshToken = (data) => post('token/refresh/', data)
export const postGetToken = (data) => post('get-token/', data)
export const postGetRefreshToken = (data) => post('get-token/refresh-token/', data)

export const fetchWithAuth = async (callback = () => {}) => {
  const { access, refresh, refresh_expires_at } = JSON.parse(getSessionStorage('tokenData'))
  const options = {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`
    }
  }
  
  if (Date.now() >= Date.parse(refresh_expires_at)) {
    await postRefreshToken({ refresh })
      .then(({ data }) => {
        console.log('REFRESH TOKEN', data)
        setSessionStorage('token', data)
        
        options.headers.Authorization = `Bearer ${data.access}`
      })
      .catch((e) => {
        new Error('Error to post refresh token ' + e)
      })
  }

  return callback(options)
}
