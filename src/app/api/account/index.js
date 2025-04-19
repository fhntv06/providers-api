import { post, patch } from '../core'

export const postAddRuleByAccount = (account, provider, data) => (
    post(`models/${account}/${provider}/rules/`, data)
)
export const patchEditRuleByAccount = (account, provider, id, data) => (
    patch(`models/${account}/${provider}/rules/${id}/`, data)
)
