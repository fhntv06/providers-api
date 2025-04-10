import { useDispatch, useSelector } from 'react-redux'
import { getChannels, getProviders, getRulesByAccount } from '../app/api'
import { setAccountData, setChannelsData, setProvidersData, setRulesData } from '../app/store/slices'

export const useUpdateDataApp = () => {
    const accountData = useSelector((state) => state.accountData)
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

              if (!accountData.id) dispatch(setAccountData( { ...accountData, id: 'w626034' }))
              if (!accountData.provider) dispatch(setAccountData( { ...accountData, provider: data[0].provider_name }))

            })
            .catch((err) => {
                new Error('Error in get providers: ' + err)
            })

        getRulesByAccount(accountData.id, accountData.provider)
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