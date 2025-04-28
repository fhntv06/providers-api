import { get, deleteMethod, patch } from '../core'
import { fetchWithAuth } from '../token'

export const getRulesByAccount = (account, provider) => (
  fetchWithAuth(
    (options) => (get(`models/${account}/${provider}/rules/`, options))
  )
)
export const getRuleById = (account, provider, id) => (
  fetchWithAuth(
    (options) => (get(`models/${account}/${provider}/rules/${id}/`, options))
  )
)
export const deleteRuleById = (account, provider, id) => (
  fetchWithAuth(
    (options) => (deleteMethod(`models/${account}/${provider}/rules/${id}/`, options))
  )
)
export const patchRuleById = (account, provider, id, data) => (
  fetchWithAuth(
    (options) => (patch(`models/${account}/${provider}/rules/${id}/`, data, options))
  )
)
