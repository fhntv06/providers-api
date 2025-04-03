import { post } from '../core'

export const postAddRuleByAccount = (account, provider, data) => {
    console.log(account, provider, data)

    return post(`models/${account}/${provider}/rules/`, data)
}
