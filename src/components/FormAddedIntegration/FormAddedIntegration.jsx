import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { postNewIntegration } from '../../app/api'
import { setAccountData } from '../../app/store/slices'
import { useUpdateDataApp } from '../../hooks'
import { Notify, Input, Select, Button, ErrorField, StackInputs } from '../'

import styles from './FormAddedIntegration.module.scss'

const cx = classNames.bind(styles)

const checkErrorEmptyFields = (formData, setFormErrors) => {
	const emptyFields = Object.entries(formData).filter((field) => !field[1].new)
	const fieldEmpty = emptyFields.reduce((result, [key, value]) => ({ ...result, [key]: value }), {})

	setFormErrors(fieldEmpty)
	
	return Boolean(fieldEmpty.length)
}
const checkMutationFields = (defaultData, currentData) => {
	const changedFields = {}
	
	for (const key in defaultData) {
		if (!Object.prototype.hasOwnProperty.call(defaultData, key)) continue
		
		const defaultValue = defaultData[key]
		const currentValue = currentData[key]
		
		const bothAreObjects =
			typeof defaultValue === 'object' &&
			typeof currentValue === 'object' &&
			defaultValue !== null &&
			currentValue !== null
		
		if (bothAreObjects) {
			const nestedChanges = checkMutationFields(defaultValue, currentValue)
			
			if (Object.keys(nestedChanges).length > 0) {
				changedFields[key] = nestedChanges
			}
		} else {
			if (defaultValue !== currentValue) {
				changedFields[key] = currentValue
			}
		}
	}
	
	return changedFields
}

export const FormAddedIntegration = () => {
	const { data: accountData } = useSelector((state) => state.accountData)
	const [formData, setFormData] = useState(accountData)
	const [formErrors, setFormErrors] = useState({keyAuth: '', nameSender: '', channel_type: ''})
	// если provider при загрузке приложения нет
	// то это значит что интеграций ранее не было
	const { data: providersData } = useSelector((state) => state.providersData)
	const { data: channelsData } = useSelector((state) => state.channelsData)
	const [nameActiveBtn, setNameActiveBtn] = useState(accountData.default_channel.provider)
	const [disabledFields, setDisabledFields] = useState(Boolean(accountData.provider))
	const dispatch = useDispatch()
	const { updateHandler } = useUpdateDataApp()

	// при создании интеграции все поля («Ключ авторизации»,
	// «Имена отправителей» и «Канал связи по умолчанию») должны быть заполнены

	console.log({ formData })
	
	const saveFormHandler = () => {
		const isError = checkErrorEmptyFields(formData, setFormErrors)
		if (isError) return
		
		setDisabledFields(true)
		// setFormData((prev) => ({...prev, json_settings: { Names: dataInputs }}))
		
		// сравнение старого и нового значения
		const data = checkMutationFields(accountData, formData)
		
		console.log({submitData: data, accountData, formData})
		
		// добавить patch запрос
		postNewIntegration(data)
			.then(({ data }) => {
				console.log('Post new integration: ', data)
				updateHandler()
			})
			.catch((err) => {
				new Error('Error creating new integration: ' + err)
			})
	}
	const editFormHandler = () => {
		setDisabledFields(false)
	}
	const chooseProviderHandler = (provider) => {
		setNameActiveBtn(provider)
		
		updateHandler()
		
		dispatch(setAccountData({ ...accountData, provider }))
	}
	const inputChangeHandler = (field = 'Authorization' | 'Names', value = '') => {
		setFormData((prev) => ({
			...prev,
			json_settings: {
				...prev.json_settings,
				[field]: value
				// [field]: field === 'Names' ? createSenderNamesObject(value, setFormErrors) : value
			},
		}))
	}
	const selectChangeHandler = (provider) => {
		setFormData((prev) => ({
			...prev,
			default_channel: { ...prev.default_channel, provider },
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
			const data = Object.entries(prev.json_settings.Names)
			
			data[index][count] = isSender
				? { sender: e.target.value }
				: e.target.value
			
			return {
				...prev,
				json_settings: {
					...prev.json_settings,
					Names: Object.fromEntries(data)
				}
			}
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
						active={nameActiveBtn === item.provider_name}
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
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.keyAuth)}>
					<Input
						className={cx('form__content')}
						value={formData.json_settings.Authorization}
						onChange={(e) => inputChangeHandler('Authorization', e.target.value)}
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
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.nameSender)}>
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
