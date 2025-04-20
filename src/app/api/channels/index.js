import { get } from '../core'
import { fetchWithAuth } from '../token'

export const getChannels = () => (
  fetchWithAuth(
    (options) => (get('models/channels/', options))
  )
)
export const getChannelsByProvider = (provider) => (
  fetchWithAuth(
    (options) => (get(`models/channels-by-provider/${provider}/`, options))
  )
)
