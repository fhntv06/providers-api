import { useDispatch, useSelector } from 'react-redux'
import {
	getProviders, getRulesByAccount,
	getDataIntegration, getChannelsByProvider
} from '../app/api'
import { setAccountData, setChannelsData, setProvidersData, setRulesData } from '../app/store/slices'

export const useUpdateDataApp = () => {
	const { data: { account, provider } } = useSelector((state) => state.accountData)
	const dispatch = useDispatch()
	
	const updateIntegration = () => (
		getDataIntegration(account, provider)
			.then(({ data }) => {
				dispatch(setAccountData({ data }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})
	)
	const updateChannelsByProvider = () => (
		getChannelsByProvider(provider)
			.then(({ data }) => {
				dispatch(setChannelsData({ data }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})
	)
	const updateProviders = () => (
		getProviders()
			.then(({ data }) => {
				dispatch(setProvidersData({ data }))
			})
			.catch((err) => {
				new Error('Error in get providers: ' + err)
			})
	)
	const updateRulesByAccount = () => (
		getRulesByAccount(account, provider)
			.then(({ data }) => {
				dispatch(setRulesData({ data }))
			})
			.catch((err) => {
				new Error('Error in rules by account: ' + err)
			})
	)
	
	const updateAllHandler = async () => {
		await updateIntegration()
		await updateChannelsByProvider()
		await updateProviders()
		await updateRulesByAccount()
	}

	return { updateAllHandler, updateIntegration, updateChannelsByProvider, updateProviders, updateRulesByAccount }
}
