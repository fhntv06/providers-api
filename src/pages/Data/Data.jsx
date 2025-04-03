import { useEffect } from 'react'
import classNames from 'classnames/bind'
import { getChannels, getProviders } from '../../app/api'
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table
} from '../../components'

import styles from './Data.module.scss'

const cx = classNames.bind(styles)

const dataTable = [
    { id: 0, rule: 'Сообщение содержит “ %зима” И Кол-во символов < 10', chanel: 'SMS', },
    { id: 1, rule: 'Сообщение содержит “ %зима%холода%” И Кол-во символов > 10', chanel: 'Whatsapp', }
]

export const Data = () => {

    // демонстрация получения данных
    useEffect(() => {
        getChannels()
          .then((data) => {
              console.log('Data providers: ', data)
          })
          .catch((err) => {
              console.log('Error in get providers: ', err)
          })

        getProviders()
          .then((data) => {
              console.log('Data channels: ', data)
          })
          .catch((err) => {
              console.log('Error in get providers: ', err)
          })
    }, [])

    return (
        <div className={cx('wrapper')}>
            <header className={cx('header')}>
                <ChangeConnection />
                <FormKeyAuth />
                <ChanelConnection />
            </header>
            <hr/>
            <footer className={cx('footer')}>
                <Table data={dataTable} />
            </footer>

        </div>
)
}
