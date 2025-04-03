import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { getChannels, getProviders, getToken } from '../../app/api'
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table,
    LoaderSpinner
} from '../../components'

import styles from './Data.module.scss'
import { setStorage } from "../../app/utils/localStorage";

const cx = classNames.bind(styles)

const dataTable = [
    { id: 0, rule: 'Сообщение содержит “ %зима” И Кол-во символов < 10', chanel: 'SMS', },
    { id: 1, rule: 'Сообщение содержит “ %зима%холода%” И Кол-во символов > 10', chanel: 'Whatsapp', }
]

export const Data = () => {
    const [isLoading, setIsLoading] = useState(true)

    const getDataHandler = () => {
        getChannels()
            .then((data) => {
                console.log('Data channels: ', data)
            })
            .catch((err) => {
                new Error('Error in get channels: ' + err)
            })

        getProviders()
            .then((data) => {
                console.log('Data channels: ', data)
            })
            .catch((err) => {
                new Error('Error in get providers: ' + err)
            })
    }

    // демонстрация получения данных
    useEffect(() => {
        getToken()
            .then(async (data) => {
                console.log('Data token: ', data)

                setStorage(data)

                await getDataHandler()

                setIsLoading(false)
            })
            .catch((err) => {
                console.log('Error in get token: ', err)
            })
    }, [])

    return (
        isLoading
            ? <LoaderSpinner />
            : (
                <div className={cx('wrapper')}>
                    <header className={cx('header')}>
                        <ChangeConnection/>
                        <FormKeyAuth/>
                        <ChanelConnection/>
                    </header>
                    <hr/>
                    <footer className={cx('footer')}>
                        <Table data={dataTable}/>
                    </footer>
                </div>
            )
    )
}
