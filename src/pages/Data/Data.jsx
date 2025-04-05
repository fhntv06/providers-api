import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { getChannels, getProviders, postToken } from '../../app/api'
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table,
    LoaderSpinner
} from '../../components'

import styles from './Data.module.scss'
import { setStorage } from "../../app/utils/localStorage";
import {getRulesByAccount} from "../../app/api/rules";

const cx = classNames.bind(styles)

export const Data = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [dataTable, setDataTable] = useState([])
    const [channels, setChannels] = useState([])

    const getDataHandler = async () => {
        await getChannels()
            .then(({ data }) => {
                console.log('Data channels: ', data)

                setChannels(data)
            })
            .catch((err) => {
                new Error('Error in get channels: ' + err)
            })

        await getProviders()
            .then(({ data }) => {
                console.log('Data providers: ', data)
            })
            .catch((err) => {
                new Error('Error in get providers: ' + err)
            })

        await getRulesByAccount('w626034', 'SigmaSMS')
            .then(({ data }) => {
                console.log('Data RulesByAccount: ', data)

                setDataTable(data)
            })
            .catch((err) => {
                new Error('Error in rules by account: ' + err)
            })
    }

    // демонстрация получения данных
    useEffect(() => {
        postToken({ username: 'student', password: 'ytrewq123' })
            .then(async ({ data }) => {
                console.log('Data token: ', data)

                setStorage('token', data.access)

                await getDataHandler()
                    .then(() => {
                        setIsLoading(false)
                    })
                    .catch((err) => {
                        new Error('Error in get data handler: ' + err)
                    })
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
                        <ChanelConnection channels={channels} />
                    </header>
                    <hr/>
                    <footer className={cx('footer')}>
                        <Table data={dataTable} channels={channels} />
                    </footer>
                </div>
            )
    )
}
