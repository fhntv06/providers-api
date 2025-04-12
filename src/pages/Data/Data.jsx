import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'

import { useSelector } from 'react-redux'

import { postToken } from '../../app/api'
import { setStorage } from "../../app/utils/localStorage"
import {
	FormAddedIntegration,
	Table,
	LoaderSpinner
} from '../../components'
import { useUpdateDataApp } from '../../hooks'


import styles from './Data.module.scss'

const cx = classNames.bind(styles)

export const Data = () => {
  const { updateHandler } = useUpdateDataApp()

  const { data: channelsData } = useSelector((state) => state.channelsData)
  const { data: rulesData } = useSelector((state) => state.rulesData)
  const { data: { account, provider } } = useSelector((state) => state.accountData)

  const [isLoading, setIsLoading] = useState(true)

  // username, password это временные данные, нужные для получения токена,
  // изменить позже на query параметры с главной страницы,
  // которые будут записаны в store аккаунта
  const initGetData = () => postToken({ username: 'student', password: 'ytrewq123' })
    .then(({ data }) => {
      setStorage('token', data.access)
      setStorage('refresh', data.refresh)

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
    if (account && provider) {
      initGetData()
    }
  }, [account, provider])

  return (
    isLoading
      ? <LoaderSpinner />
      : (
        <div className={cx('wrapper')}>
          <header className={cx('header')}>
            <FormAddedIntegration />
          </header>
          <hr/>
          <footer className={cx('footer')}>
            <Table data={rulesData} channels={channelsData} />
          </footer>
        </div>
      )
  )
}
