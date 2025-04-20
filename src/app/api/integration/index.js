import { get, post, patch } from '../core'
import { fetchWithAuth } from '../token'

export const getDataIntegration = (account, provider) => (
    fetchWithAuth(
        (options) => get(`models/${account}/${provider}/`, options)
    )
)
export const postNewIntegration = (data) => (
    post('models/account/provider/', data)
)
export const patchIntegration = (account, provider, data) => (
    patch(`models/${account}/${provider}/`, data)
)

