import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import styles from './FormAddedIntegration.module.scss'

import { Notifi, Input, Select, Button, ErrorField } from '../'
import { postNewIntegration } from '../../app/api'
import { setAccountData } from '../../app/store/slices'

const cx = classNames.bind(styles)

export const FormAddedIntegration = () => {
	const [formData, setFormData] = useState({keyAuth: '', nameSender: '', channel: ''})


	// если provider при загрузке приложения нет
	// то это значит что интеграций ранее не было
	const { id, provider } = useSelector((state) => state.accountData)
	const { data: providersData } = useSelector((state) => state.providersData)
	const { data: channelsData } = useSelector((state) => state.channelsData)
	const [nameActiveBtn, setNameActiveBtn] = useState(provider)
	const dispatch = useDispatch()

	// при создании интеграции все поля («Ключ авторизации»,
	// «Имена отправителей» и «Канал связи по умолчанию») должны быть заполнены
	const isRequiredFields = !provider;

	const saveFormHandler = () => {
		if (isRequiredFields && (!formData.keyAuth || !formData.nameSender || !formData.channel)) {
			
			return
		}

		const data = {
			is_active: true,
			json_settings: {
				Authorization: formData.keyAuth,
			},
			account: id,
			provider,
			default_channel: { provider, channel: formData.channel }
		}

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
	const chooseProviderHandler = (providerName) => {
		setNameActiveBtn(providerName)

		dispatch(setAccountData({ id, provider: providerName }))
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
				<ErrorField className={cx('form__content')} condition={isRequiredFields}>
					<Input
						className={cx('form__content')}
						value={formData.keyAuth}
						onChange={(e) => setFormData((prev) => ({ ...prev, keyAuth: e.currentTarget.value}))}
						placeholder='Введите ключ доступа:'
						type='password'
					/>
				</ErrorField>
				<Notifi text='Ключ авторизации'>
					<h3>Ключ авторизации</h3>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<Input
					className={cx('form__content')}
					value={formData.nameSender}
					onChange={(e) => setFormData((prev) => ({ ...prev, nameSender: e.currentTarget.value}))}
					placeholder='Имена отправителе:'
					required={isRequiredFields}
				/>
				<Notifi text='Имена отправителей'>
					<h3>Имена отправителей</h3>
				</Notifi>
			</div>
			<div className={cx('container')}>
				<Select
					className={cx('form__content')}
					data={channelsData}
					setData={(channel) => setFormData((prev) => ({ ...prev, channel }) )}
					required={isRequiredFields}
				/>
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