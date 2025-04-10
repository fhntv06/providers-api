import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import {useDispatch, useSelector} from 'react-redux'

import { Button, Notifi } from '../'

import { setAccountData } from '../../app/store/slices'

import styles from './ChangeConnection.module.scss'

const cx = classNames.bind(styles)

export const ChangeConnection = ({ data }) => {
    const { id, provider } = useSelector((state) => state.accountData)
    const [nameActiveBtn, setNameActiveBtn] = useState(provider)
    const dispatch = useDispatch()

    const chooseProviderHandler = (providerName) => {
        console.log(`choose ${providerName}`)
        setNameActiveBtn(providerName)

        dispatch(setAccountData({ id, provider: providerName }))
    }

    return (
        <div className={cx('connections')}>
            <Notifi text='Мои подключения'>
                <h2>Мои подключения</h2>
            </Notifi>
            <div className={cx('connections__buttons')}>
                {data.map((item) => (
                    <Button
                        key={item.id}
                        text={item.provider_name}
                        onClick={() => chooseProviderHandler(item.provider_name)}
                        img={item.provider_logo}
                        active={nameActiveBtn === item.provider_name}
                    />
                ))}
            </div>
        </div>
    )
}
