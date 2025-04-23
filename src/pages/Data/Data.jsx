import { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { useLocation } from 'react-router-dom'

import { useSelector } from 'react-redux'

import { postGetToken } from '../../app/api'
import { setSessionStorage } from '../../app/utils'
import {
	FormAddedIntegration,
	Table,
	LoaderSpinner
} from '../../components'
import { useUpdateDataApp } from '../../hooks'


import styles from './Data.module.scss'

const cx = classNames.bind(styles)

export const Data = () => {
  const location = useLocation()
  const { updateHandler } = useUpdateDataApp()
  
  const [isLoading, setIsLoading] = useState(true)
  const { data: rulesData } = useSelector((state) => state.rulesData)
  const { data: { account, provider } } = useSelector((state) => state.accountData)
  
  const queryParams = new URLSearchParams(location.search)
  const yourAccount = queryParams.get('account')
  
  // username, password это временные данные, нужные для получения токена,
  // изменить позже на query параметры с главной страницы,
  // которые будут записаны в store аккаунта
  const initGetData = () => {
    const app_id = queryParams.get('app_id')
    const secret = queryParams.get('secret')
    
    postGetToken({app_id, secret})
      .then(({data}) => {
        setSessionStorage('tokenData', data)
        // return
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
  }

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
          <div>
            <p>Добро пожаловать</p>
            <h2>{yourAccount || 'No name'}</h2>
          </div>
          <header className={cx('header')}>
            <FormAddedIntegration/>
          </header>
          <hr/>
          <footer className={cx('footer')}>
            <Table data={rulesData}/>
          </footer>
        </div>
      )
  )
}
