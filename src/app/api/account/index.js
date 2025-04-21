import { post, patch } from '../core'
import { fetchWithAuth } from "../token";

export const postAddRuleByAccount = (account, provider, data) => (
  fetchWithAuth(
    (options) => post(`models/${account}/${provider}/rules/`, data, options)
  )
)
export const patchEditRuleByAccount = (account, provider, id, data) => (
  fetchWithAuth(
    (options) => patch(`models/${account}/${provider}/rules/${id}/`, data, options)
  )
)
