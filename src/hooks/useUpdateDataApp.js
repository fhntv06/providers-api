import { useDispatch, useSelector } from 'react-redux'
import {
	getProviders, getRulesByAccount,
	getDataIntegration, getChannelsByProvider, getAllActiveIntegrations
} from '../app/api'
import { setAccountData, setChannelsData, setProvidersData, setRulesData, setIntegrationData } from '../app/store/slices'

export const useUpdateDataApp = () => {
	const { data: { account, provider } } = useSelector((state) => state.accountData)
	const dispatch = useDispatch()
	
	const updateHandler = async () => {
		await getDataIntegration(account, provider)
			.then(({ data }) => {
				dispatch(setAccountData({ data }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})
		
		await getAllActiveIntegrations(account)
			.then(({ data }) => {
				const definitiveIntegration = data.some((integration) => (integration.provider === provider))
				
				dispatch(setIntegrationData({ data, definitiveIntegration }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})

		await getChannelsByProvider(provider)
			.then(({ data }) => {
				dispatch(setChannelsData({ data }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})

		await getProviders()
			.then(({ data }) => {
				dispatch(setProvidersData({ data }))
			})
			.catch((err) => {
				new Error('Error in get providers: ' + err)
			})

		await getRulesByAccount(account, provider)
			.then(({ data }) => {
				dispatch(setRulesData({ data }))
			})
			.catch((err) => {
				new Error('Error in rules by account: ' + err)
			})
	}

	return { updateHandler }
}
