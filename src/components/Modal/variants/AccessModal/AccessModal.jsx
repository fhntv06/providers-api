import { useContext } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { deleteRuleById } from '../../../../app/api'
import { UpdateDataContext } from '../../../../app/contexts'

import { Button } from '../../../'

import styles from './Access.module.scss'

const cx = classNames.bind(styles)

export const AccessModal = ({ settings, closeModalHandler }) => {
  const { data: { account, provider } } = useSelector((state) => state.accountData)
  const { initUpdate } = useContext(UpdateDataContext)
  
  const deleteData = () => {
    closeModalHandler()

    deleteRuleById(account, provider, settings.id)
      .then(() => {
        initUpdate()
      })
      .catch((err) => {
        new Error('Error delete Rule By Id: ' + err)
      })
  }

  return (
    <div className={cx('modal-wrapper')}>
      <div className={cx('modal-wrapper__header')}>
        <h2>{settings.title}</h2>
      </div>
      <hr/>
      <div className={cx('modal-wrapper__content')}>
        <Button className={cx('modal-wrapper__button')} text='Да' onClick={deleteData} type='blue' />
        <Button className={cx('modal-wrapper__button')} text='Нет' onClick={closeModalHandler} type='blue' />
      </div>
    </div>
  )
}
