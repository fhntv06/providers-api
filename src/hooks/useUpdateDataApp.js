import { useDispatch, useSelector } from 'react-redux'
import {
	// getChannels,
	getProviders, getRulesByAccount, getDataIntegration, getChannelsByProvider } from '../app/api'
import { setAccountData, setChannelsData, setProvidersData, setRulesData } from '../app/store/slices'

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

		// await getChannels()
		// 	.then(({ data }) => {
		// 		dispatch(setChannelsData({ data }))
		// 	})
		// 	.catch((err) => {
		// 		new Error('Error in get channels: ' + err)
		// 	})

		await getChannelsByProvider(provider)
			.then(({ data }) => {
				dispatch(setChannelsData({ data }))
			})
			.catch((err) => {
				new Error('Error in get channels: ' + err)
			})

		// await getProviders()
		// 	.then(({ data }) => {
		// 		dispatch(setProvidersData({ data }))

		// 		// if (!accountData.id) dispatch(setAccountData( { ...accountData, id: 'w626034' }))
		// 		// if (!accountData.provider) dispatch(setAccountData( { ...accountData, provider: data[0].provider_name }))
		// 	})
		// 	.catch((err) => {
		// 		new Error('Error in get providers: ' + err)
		// 	})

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