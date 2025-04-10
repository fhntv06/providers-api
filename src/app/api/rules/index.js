import { get, deleteMethod } from '../core'

export const getRulesByAccount = (account, provider) => get(`models/${account}/${provider}/rules/`)
export const getRuleById = (account, provider, id) => get(`models/${account}/${provider}/rules/${id}/`)
export const deleteRuleById = (account, provider, id) => deleteMethod(`models/${account}/${provider}/rules/${id}/`)
