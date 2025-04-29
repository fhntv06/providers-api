import { get, post, patch } from '../core'
import { fetchWithAuth } from '../token'

export const getDataIntegration = (account, provider) => (
    fetchWithAuth(
        (options) => get(`models/${account}/${provider}/`, options)
    )
)
export const postNewIntegration = (data) => (
    fetchWithAuth(
      (options) => post('models/account/provider/', data, options)
    )
)
export const patchIntegration = (account, provider, data) => (
  fetchWithAuth(
  (options) => patch(`models/${account}/${provider}/`, data, options)
  )
)
export const getAllActiveIntegrations = (account) => (
  fetchWithAuth(
    (options) => get(`models/${account}/integrations-by-account/`, options)
  )
)
