import { get } from '../core'
import { fetchWithAuth } from '../token'

export const getProviders = () => (
  fetchWithAuth(
    (options) => (get('models/providers/', options))
  )
)
