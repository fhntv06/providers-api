import { get, post, patch } from '../core'

export const getDataIntegration = (account, provider) => (
    get(`models/${account}/${provider}/`)
)
export const postNewIntegration = (data) => (
    post('models/account/provider/', data)
)
export const patchIntegration = (account, provider, data) => (
    patch(`models/${account}/${provider}/`, data)
)

