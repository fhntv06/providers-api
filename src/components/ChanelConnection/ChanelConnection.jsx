import classNames from 'classnames/bind'

import styles from './ChanelConnection.module.scss'

import { Notifi, Select } from '../'

const cx = classNames.bind(styles)


export const ChanelConnection = ({ data }) => {
    console.log(data)

    return (
        <div className={cx('chanel-connection')}>
            <Notifi text='Канал связи по умолчанию'>
                <h3>Канал связи по умолчанию</h3>
            </Notifi>
            <Select className={cx('chanel-connection__select')} data={data} />
        </div>
    )
}
