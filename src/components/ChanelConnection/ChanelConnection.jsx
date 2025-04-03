import classNames from 'classnames/bind'

import styles from './ChanelConnection.module.scss'

import { Notifi, Select } from '../'

const cx = classNames.bind(styles)

const dataSelect = [
    { id: 0, name: 'SMS-сообщения 1' },
    { id: 1, name: 'SMS-сообщения 2' },
    { id: 3, name: 'SMS-сообщения 3' },
]

export const ChanelConnection = () => {
    return (
        <div className={cx('chanel-connection')}>
            <Notifi text='Канал связи по умолчанию'>
                <h3>Канал связи по умолчанию</h3>
            </Notifi>
            <Select className={cx('chanel-connection__select')} data={dataSelect} />
        </div>
    )
}
