import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'

import { useSelector } from 'react-redux'

import { postToken } from '../../app/api'
import { setStorage } from "../../app/utils/localStorage"
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table,
    LoaderSpinner
} from '../../components'
import { useUpdateDataApp } from '../../hooks'


import styles from './Data.module.scss'

const cx = classNames.bind(styles)

export const Data = () => {
  const { updateHandler } = useUpdateDataApp()

  const { data: providersData } = useSelector((state) => state.providersData)
  const { data: channelsData } = useSelector((state) => state.channelsData)
  const { data: rulesData } = useSelector((state) => state.rulesData)
  const { id, provider } = useSelector((state) => state.accountData)

  const [isLoading, setIsLoading] = useState(true)

  // username, password это временные данные, нужные для получения токена,
  // изменить позже на query параметры с главной страницы,
  // которые будут записаны в store аккаунта
  const initGetData = () => postToken({ username: 'student', password: 'ytrewq123' })
    .then(({ data }) => {
      console.log('Data token: ', data)

      setStorage('token', data.access)

      updateHandler()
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

    // демонстрация получения данных
    useEffect(() => {
      initGetData()
    }, [])

  useEffect(() => {
    setIsLoading(true)
    initGetData()
  }, [id, provider])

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
                    </footer>
                </div>
            )
    )
}
