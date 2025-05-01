import { useContext, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import classNames from 'classnames/bind'
import { useLocation } from 'react-router-dom'

import { getAllActiveIntegrations, postGetToken } from '../../app/api'
import { setSessionStorage } from '../../app/utils'
import { UpdateDataContext } from '../../app/contexts'
import {setAccountData, setIntegrationData} from '../../app/store/slices'

import { FormAddedIntegration, Table, LoaderSpinner } from '../../components'

import styles from './Data.module.scss'

const cx = classNames.bind(styles)

export const Data = () => {
  const location = useLocation()
  const dispatch = useDispatch()

  const { data: rulesData } = useSelector((state) => state.rulesData)
  const { data: accountData } = useSelector((state) => state.accountData)
  const { isLoading, initUpdate } = useContext(UpdateDataContext)
  
  const queryParams = new URLSearchParams(location.search)
  const account = queryParams.get('account')

  useEffect(() => {
    const app_id = queryParams.get('app_id')
    const secret = queryParams.get('secret')
    
    postGetToken({ app_id, secret })
      .then(({ data }) => {
        setSessionStorage('tokenData', data)

        return getAllActiveIntegrations(account)
          .then(({ data }) => {
            dispatch(setAccountData({ data: { ...accountData, account, provider: data[0].provider } }))
            dispatch(setIntegrationData({ data, definitiveIntegration: true }))
          })
          .catch((err) => {
            new Error('Error in get channels: ' + err)
          })
      })
      .then(() => {
        initUpdate()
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
          <div>
            <p>Добро пожаловать</p>
            <h2>{account || 'No name'}</h2>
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
