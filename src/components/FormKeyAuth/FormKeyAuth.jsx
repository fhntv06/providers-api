import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import styles from './FormKeyAuth.module.scss'

import { Notifi, Input, Select, Button } from '../'
import { postNewIntegration } from '../../app/api'
import { setAccountData } from '../../app/store/slices'

const cx = classNames.bind(styles)

export const FormKeyAuth = () => {
    const [keyAuth, setKeyAuth] = useState('')
    const [nameSender, setNameSender] = useState('')
    const [channel, setChannel] = useState('')

    const { id, provider } = useSelector((state) => state.accountData)
    const { data: providersData } = useSelector((state) => state.providersData)
    const { data: channelsData } = useSelector((state) => state.channelsData)
    const [nameActiveBtn, setNameActiveBtn] = useState(provider)
    const dispatch = useDispatch()

    const saveFormHandler = () => {
			console.log('Save form')

			const data = {
				is_active: true,
				json_settings: {
						Authorization: keyAuth,
				},
				account: id,
				provider,
				default_channel: { provider, channel }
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
			console.log(`choose ${providerName}`)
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
					<Input className={cx('form__content')} value={keyAuth} onChange={(e) => setKeyAuth(e.currentTarget.value)} placeholder='Введите ключ доступа:' type='password'/>
					<Notifi text='Ключ авторизации'>
						<h3>Ключ авторизации</h3>
					</Notifi>
				</div>
				<div className={cx('container')}>
					<Input className={cx('form__content')} value={nameSender} onChange={(e) => setNameSender(e.currentTarget.value)} placeholder='Введите ключ доступа:' type='password'/>
					<Notifi text='Имена отправителей'>
						<h3>Имена отправителей</h3>
					</Notifi>
				</div>
				<div className={cx('container')}>
					<Select className={cx('form__content')} data={channelsData} setData={setChannel}/>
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