import { getSessionStorage, setSessionStorage } from '../../utils'
import { post } from '../core'

export const postToken = (data) => post('token/', data)
export const postRefreshToken = (data) => post('token/refresh/', data)

export const fetchWithAuth = async (callback = () => {}) => {
  const
    //loginUrl = '/',
    {
      access,
      refresh,
      // expires
    } = JSON.parse(getSessionStorage('tokenData')),
    options = {
      headers: {
        'Content-Type': 'application/json',
      }
    }

  if (!access) {
    // return window.location.replace(loginUrl)
  }

  if (access) {
    options.headers.Authorization = `Bearer ${access}`

    // if (Date.now() >= expires * 1000) {
      // await postRefreshToken({ refresh })
      //   .then(({ data }) => {
      //     console.log('REFRESH TOKEN', data)
      //     setSessionStorage('token', data)
      //   })
      //   .catch((e) => {
      //     new Error('Error to post refresh token ' + e)
      //   })
    // }
  }

  return callback(options)
}