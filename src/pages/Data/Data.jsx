import { useContext, useEffect } from 'react'
import classNames from 'classnames/bind'
import { useLocation } from 'react-router-dom'

import { postGetToken } from '../../app/api'
import { setSessionStorage } from '../../app/utils'
import { UpdateDataContext } from '../../app/contexts'
import { UpdateFormProvider, UpdateTableProvider } from '../../app/providers'

import { FormAddedIntegration, Table, LoaderSpinner } from '../../components'

import styles from './Data.module.scss'

const cx = classNames.bind(styles)

export const Data = () => {
  const location = useLocation()
  
  const { isLoading, initUpdate } = useContext(UpdateDataContext)
  
  const queryParams = new URLSearchParams(location.search)
  const yourAccount = queryParams.get('account')

  useEffect(() => {
    const app_id = queryParams.get('app_id')
    const secret = queryParams.get('secret')
    
    postGetToken({ app_id, secret })
      .then(({ data }) => {
        setSessionStorage('tokenData', data)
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
            <h2>{yourAccount || 'No name'}</h2>
          </div>
          <header className={cx('header')}>
            <UpdateFormProvider>
              <FormAddedIntegration/>
            </UpdateFormProvider>
          </header>
          <hr/>
          <footer className={cx('footer')}>
            <UpdateTableProvider>
              <Table />
            </UpdateTableProvider>
          </footer>
        </div>
      )
  )
}
