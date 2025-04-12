import { get, post, patch } from '../core'

export const getDataIntegration = (account, provider) => (
    get(`models/${account}/${provider}/`)
)
export const postNewIntegration = (data) => (
    post('models/account/provider/', data)
)
export const postAddRuleByAccount = (account, provider, data) => (
    post(`models/${account}/${provider}/rules/`, data)
)
export const patchEditRuleByAccount = (account, provider, id, data) => (
    patch(`models/${account}/${provider}/rules/${id}/`, data)
)
