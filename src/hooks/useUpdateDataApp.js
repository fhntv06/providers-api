import { useDispatch, useSelector } from "react-redux"
import { getChannels, getProviders, getRulesByAccount } from "../app/api"
import { setChannelsData, setProvidersData, setRulesData } from "../app/store/slices"

export const useUpdateDataApp = () => {
    const { id, provider } = useSelector((state) => state.accountData)
    const dispatch = useDispatch()

    const updateHandler = async () => {
        getChannels()
            .then(({ data }) => {
                console.log('Data channels: ', data)

                dispatch(setChannelsData({ data }))
            })
            .catch((err) => {
                new Error('Error in get channels: ' + err)
            })

        getProviders()
            .then(({ data }) => {
                console.log('Data providers: ', data)

                dispatch(setProvidersData({ data }))
            })
            .catch((err) => {
                new Error('Error in get providers: ' + err)
            })

        getRulesByAccount(id, provider)
            .then(({ data }) => {
                console.log('Data RulesByAccount: ', data)

                dispatch(setRulesData({ data }))
            })
            .catch((err) => {
                new Error('Error in rules by account: ' + err)
            })
    }

    return { updateHandler }
}