import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'

import { useSelector, useDispatch } from 'react-redux'

import { setRulesData, setProvidersData, setChannelsData } from '../../app/store/slices'
import { getChannels, getProviders, postToken, getRulesByAccount } from '../../app/api'
import { setStorage } from "../../app/utils/localStorage"
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table,
    LoaderSpinner
} from '../../components'


import styles from './Data.module.scss'
import {useUpdateDataApp} from "../../hooks";
import {DraggableList} from "../../components/DraggableList";

const cx = classNames.bind(styles)

export const Data = () => {
    const { updateHandler } = useUpdateDataApp()

	const { data: providersData } = useSelector((state) => state.providersData)
	const { data: channelsData } = useSelector((state) => state.channelsData)
	const { data: rulesData } = useSelector((state) => state.rulesData)

    const [isLoading, setIsLoading] = useState(true)

    // демонстрация получения данных
    useEffect(() => {
        // username, password это временные данные, нужные для получения токена,
        // изменить позже на query параметры с главной страницы,
        // которые будут записаны в store аккаунта
        // postToken({ username: 'student', password: 'ytrewq123' })
        //     .then(({ data }) => {
        //         console.log('Data token: ', data)
        //
        //         setStorage('token', data.access)
        //
        //         updateHandler()
        //             .then(() => {
        //                 setIsLoading(false)
        //             })
        //             .catch((err) => {
        //                 new Error('Error in get data handler: ' + err)
        //             })
        //     })
        //     .catch((err) => {
        //         console.log('Error in get token: ', err)
        //     })
        setIsLoading(false)
    }, [])

    return (
        isLoading
            ? <LoaderSpinner />
            : (
                <div className={cx('wrapper')}>
                    <header className={cx('header')}>
                        <ChangeConnection data={providersData} />
                        <FormKeyAuth/>
                        <ChanelConnection data={channelsData} />
                    </header>
                    <hr/>
                    <footer className={cx('footer')}>
                        <Table data={rulesData} channels={channelsData} />
                        <DraggableList />
                    </footer>
                </div>
            )
    )
}
