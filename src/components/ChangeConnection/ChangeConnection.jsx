import {useState} from 'react'
import classNames from 'classnames/bind'

import { Button, Notifi } from '../'

import styles from './ChangeConnection.module.scss'

const cx = classNames.bind(styles)

export const ChangeConnection = ({ data }) => {
    const [nameActiveBtn, setNameActiveBtn] = useState(data[0].provider_name)

    const chooseProviderHandler = (providerName) => {
        console.log(`choose ${providerName}`)
        setNameActiveBtn(providerName)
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
