import classNames from "classnames/bind"

import styles from './Access.module.scss'
import { Button } from "../../../Button";
import { deleteRuleById } from "../../../../app/api"
import { useUpdateDataApp } from '../../../../hooks'
import {useSelector} from "react-redux";

const cx = classNames.bind(styles)

export const AccessModal = ({ settings, closeModalHandler }) => {
    const { id, provider } = useSelector((state) => state.accountData)
    const { updateHandler } = useUpdateDataApp()

  const deleteData = () => {
    console.log('delete data')
    closeModalHandler()

    deleteRuleById(id, provider, settings.id)
      .then(() => {
          updateHandler()
      })
      .catch((err) => {
        new Error('Error delete Rule By Id: ' + err)
      })
  }
  const closeModal = () => {
    console.log('close modal')
    closeModalHandler()
  }

  return (
    <div className={cx('modal-access')}>
      <div className={cx('modal-access__header')}>
        <h2>{settings.title}</h2>
      </div>
      <hr/>
      <div className={cx('modal-access__content')}>
        <Button className={cx('modal-access__button')} text='Да' onClick={deleteData} type='blue' />
        <Button className={cx('modal-access__button')} text='Нет' onClick={closeModal} type='blue' />
      </div>
    </div>
  )
}
