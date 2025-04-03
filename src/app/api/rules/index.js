import { get } from '../core'

export const getRulesByAccount = (account, provider) => get(`models/${account}/${provider}/rules/`)
