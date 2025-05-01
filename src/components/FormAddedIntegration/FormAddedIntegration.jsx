import { useContext, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { postNewIntegration, patchIntegration } from '../../app/api'
import { setAccountData } from '../../app/store/slices'
import { checkErrorEmptyFields } from '../../app/utils'
import { UpdateDataContext } from '../../app/contexts'

import { Notify, Input, Select, Button, ErrorField, StackInputs } from '../'

import styles from './FormAddedIntegration.module.scss'

const cx = classNames.bind(styles)

export const FormAddedIntegration = () => {
	const { data: providersData } = useSelector((state) => state.providersData)
	const { data: channelsData } = useSelector((state) => state.channelsData)
	const { data: integrationData } = useSelector((state) => state.integrationData)
	const { data: accountData } = useSelector((state) => state.accountData)

	const { initUpdate } = useContext(UpdateDataContext)
	const [formData, setFormData] = useState({
		json_settings: {
			Authorization: accountData.json_settings.Authorization,
			Names: accountData.json_settings.Names
		},
		default_channel: {
			channel_type: channelsData[0]?.channel_type || '',
			provider: accountData.provider
		},
	})
	const [formErrors, setFormErrors] = useState({
		Authorization: accountData.json_settings.Authorization,
		Names: accountData.json_settings.Names
	})

	const [disabledFields, setDisabledFields] = useState(Boolean(accountData.provider))
	const dispatch = useDispatch()

	const saveFormHandler = () => {
		const isError = checkErrorEmptyFields(formErrors)
		if (isError) return
		
		setDisabledFields(true)

		const data = { ...accountData, ...formData }

		// если среди интеграций пользователя есть выбранная интеграция
		const definitiveIntegration = integrationData.some((integration) => (integration.provider === accountData.provider))

		if (definitiveIntegration) {
			// добавить patch запрос
			patchIntegration(accountData.account, accountData.provider, data)
				.then(({ data }) => {
					console.log('Patch integration: ', data)
					initUpdate()
				})
				.catch((err) => {
					new Error('Error update integration: ' + err)
				})
		} else {
			postNewIntegration(data)
				.then(({ data }) => {
					console.log('Post new integration: ', data)
					initUpdate()
				})
				.catch((err) => {
					new Error('Error creating new integration: ' + err)
				})
		}
	}
	const editFormHandler = () => {
		setDisabledFields(false)
	}
	const chooseProviderHandler = (provider) => {
		const definitiveIntegration = integrationData.some((integration) => (integration.provider === provider))

		const data = definitiveIntegration
			? { ...accountData, provider }
			: {
				id: 1,
				account: accountData.account,
				provider,
				is_active: true,
				json_settings: {
					Names: {},
					'Content-Type': '',
					Authorization: ''
				},
				default_channel: {
					id: 1,
					provider: '',
					channel_type: ''
				}
			}

		dispatch(setAccountData({ data }))

		initUpdate()
	}
	const inputChangeAuthorizationHandler = (e) => {
		setFormData((prev) => {
			const data = {
				...prev,
				json_settings: {
					...prev.json_settings,
					Authorization: e.target.value
				},
			}

			setFormErrors((prev) => ({
				...prev,
				Authorization: e.target.value
			}))

			return data
		})
	}
	const selectChangeHandler = (channel_type) => {
		setFormData((prev) => ({
			...prev,
			default_channel: {
				...prev.default_channel,
				channel_type
			}
		}))
	}
	const createInputs = () => {
		setFormData((prev) => (
			{
				...prev,
				json_settings: {
					...prev.json_settings,
					Names: {
						...prev.json_settings.Names,
						'': { sender: '' },
					}
				}
			}
		))
	}
	const changeValuesHandler = ({e, index, isSender = false}) => {
		setFormData((prev) => {
			const count = Number(isSender)
			let data = Object.entries(prev.json_settings.Names)
			
			data[index][count] = isSender
				? { sender: e.target.value }
				: e.target.value
			
			const newNames = Object.fromEntries(data)

			data = {
				...prev,
				json_settings: {
					...prev.json_settings,
					Names: newNames
				}
			}

			setFormErrors((prev) => ({
				...prev,
				Names: newNames
			}))

			return data
		})
	}

	return (
		<div className={cx('form')}>
			<div className={cx('container')}>
				<div className={cx('form__content')}>
				{providersData.map((item) => (
					<Button
						key={item.id}
						text={item.provider_name}
						onClick={() => chooseProviderHandler(item.provider_name)}
						img={item.provider_logo}
						active={formData.default_channel.provider === item.provider_name}
						disabled={disabledFields}
					/>
				))}
				</div>
				<div className={cx('form__notify')}>
					<Notify text='Подключения'>
						<h3>Подключения</h3>
					</Notify>
				</div>
			</div>
			<div className={cx('container')}>
				<ErrorField
					className={cx('form__content')}
					condition={!Boolean(formErrors.Authorization)}
				>
					<Input
						className={cx('form__content')}
						value={formData.json_settings.Authorization}
						onChange={inputChangeAuthorizationHandler}
						placeholder='Введите ключ доступа:'
						type='password'
						disabled={disabledFields}
					/>
				</ErrorField>
				<div className={cx('form__notify')}>
					<Notify text='Ключ авторизации'>
						<h3>Ключ авторизации</h3>
					</Notify>
				</div>
			</div>
			<div className={cx('container')}>
				<ErrorField
					className={cx('form__content')}
					condition={
						Boolean(Object.keys(formErrors.Names).length === 1) &&
						Boolean(formErrors.Names.hasOwnProperty(''))
					}
				>
					<StackInputs
						data={formData.json_settings.Names}
						setData={changeValuesHandler}
						createInputs={createInputs}
						disabled={disabledFields}
					/>
				</ErrorField>
				<div className={cx('form__notify')}>
					<Notify text='Имена отправителей'>
						<h3>Имена отправителей</h3>
					</Notify>
				</div>
			</div>
			<div className={cx('container')}>
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.channel_type)}>
					<Select
						className={cx('form__content')}
						data={channelsData}
						activeOption={{ channel_type: formData.default_channel.channel_type }}
						setData={(value) => selectChangeHandler(value)}
						disabled={disabledFields}
					/>
				</ErrorField>
				<div className={cx('form__notify')}>
					<Notify text='Канал связи по умолчанию'>
						<h3>Канал связи по умолчанию</h3>
					</Notify>
				</div>
			</div>
			<div className={cx('container')}>
				<div className={cx('form__content')}>
						<div className={cx('form__buttons')}>
							<button className={cx('form__buttons__button')} onClick={saveFormHandler} disabled={disabledFields}>Сохранить</button>
							<button className={cx('form__buttons__button')} onClick={editFormHandler} disabled={!disabledFields}>Изменить</button>
						</div>
					</div>
			</div>
		</div>
	)
}
