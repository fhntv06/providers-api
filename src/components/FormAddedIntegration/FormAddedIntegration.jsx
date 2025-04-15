import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import styles from './FormAddedIntegration.module.scss'

import { Notifi, Input, Select, Button, ErrorField } from '../'
import { postNewIntegration } from '../../app/api'
import { setAccountData } from '../../app/store/slices'

const cx = classNames.bind(styles)

const checkErrorFields = (formData, setFormErrors) => {
	const emptyFields = Object.entries(formData).filter((field) => !field[1].new)
	const fieldEmpty = emptyFields.reduce((result, [key, value]) => ({ ...result, [key]: value }), {})

	setFormErrors(fieldEmpty)
}
const checkMutationFields = (formDataMutation, data) => {
	console.log({ formDataMutation, data })

	const convert = (obj1, obj2) => (
		Object.entries(obj1).reduce((acc, [key, value]) => {
			if (value instanceof Object) {
				return { ...acc, [key]: convert(value, obj2[key]) };
			} else if (value !== obj2[key]) {
				return { ...acc, [key]: { prev: value, curr: obj2[key] } };
			} else return { ...acc };
		}, {})
	);
	
	console.log('convert ', convert(formDataMutation, data));

	return (
		{
			json_settings: {
				Authorization: "newtoken"
			},
			default_channel: {
				provider: "SigmaSMS",
				channel_type: "SMS"
			}
		}
	)
}
const createSenderNamesString = (Names) => {
	const tempStr = ''
	return Object.entries(Names).map(([key, value]) => (
		tempStr + key + ':' + '"' + value.sender + '"'
	))
}

export const FormAddedIntegration = () => {
	const { data: accountData } = useSelector((state) => state.accountData)
	const { account, provider, default_channel, json_settings: { Names, Authorization }} = accountData

	const [formData, setFormData] = useState({
		keyAuth: { old: Authorization, new: Authorization },
		nameSender: { old: createSenderNamesString(Names), new: createSenderNamesString(Names) },
		channel_type: { old: default_channel.channel_type, new: default_channel.channel_type }
	})
	const [formErrors, setFormErrors] = useState({keyAuth: '', nameSender: '', channel_type: ''})

	// если provider при загрузке приложения нет
	// то это значит что интеграций ранее не было
	const { data: providersData } = useSelector((state) => state.providersData)
	const { data: channelsData } = useSelector((state) => state.channelsData)
	const [nameActiveBtn, setNameActiveBtn] = useState(default_channel.provider)
	const dispatch = useDispatch()

	// при создании интеграции все поля («Ключ авторизации»,
	// «Имена отправителей» и «Канал связи по умолчанию») должны быть заполнены

	const saveFormHandler = () => {
		console.log('Save form')

		let data = {
			is_active: true,
			json_settings: {
				Authorization: formData.keyAuth.old,
			},
			account,
			provider,
			default_channel: { provider, channel_type: formData.channel_type }
		}

		// test когда нет интеграци = !!provider
		if (!!provider) {
			checkErrorFields(formData, setFormErrors)
		} else {
			data = checkMutationFields(formData, data) // загуглить!
		}
		
		console.log({ data, formErrors })
return
		// добавить patch запрос
		postNewIntegration(data)
			.then(({ data }) => {
				console.log('Post new integration: ', data)

			})
			.catch((err) => {
				new Error('Error creating new integration: ' + err)
			})
	}
	const editFormHandler = () => {
		console.log('Edit form')
	}
	const chooseProviderHandler = (provider) => {
		setNameActiveBtn(provider)

		dispatch(setAccountData({ ...accountData, provider }))
	}
	const changeHandler = (e, field) => {
		setFormData((prev) => ({ ...prev, [field]: { old: prev[field].old, new: e.target.value }}))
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
						/>
					))}
				</div>
				<Notifi text='Подключения'>
					<h2>Подключения</h2>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.keyAuth)}>
					<Input
						className={cx('form__content')}
						value={formData.keyAuth.new}
						onChange={(e) => changeHandler(e, 'keyAuth')}
						placeholder='Введите ключ доступа:'
						type='password'
					/>
				</ErrorField>
				<Notifi text='Ключ авторизации'>
					<h3>Ключ авторизации</h3>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.nameSender)}>
					<Input
						className={cx('form__content')}
						value={formData.nameSender.new}
						onChange={(e) => changeHandler(e, 'nameSender')}
						placeholder='Имена отправителе:'
					/>
				</ErrorField>
				<Notifi text='Имена отправителей'>
					<h3>Имена отправителей</h3>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<ErrorField className={cx('form__content')} condition={Boolean(formErrors.channel_type)}>
					<Select
						className={cx('form__content')}
						data={channelsData}
						activeOption={{ channel_type: formData.channel_type.new }}
						onChange={(e) => changeHandler(e, 'channel_type')}
					/>
				</ErrorField>
				<Notifi text='Канал связи по умолчанию'>
					<h3>Канал связи по умолчанию</h3>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<div className={cx('form__content')}>
						<div className={cx('form__buttons')}>
							<button className={cx('form__buttons__button')} onClick={saveFormHandler}>Сохранить</button>
							<button className={cx('form__buttons__button')} onClick={editFormHandler}>Изменить</button>
						</div>
					</div>
			</div>
		</div>
	)
}
