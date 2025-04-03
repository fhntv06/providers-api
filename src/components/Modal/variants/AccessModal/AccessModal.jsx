import classNames from "classnames/bind"

import styles from './Access.module.scss'
import { Button } from "../../../Button";

const cx = classNames.bind(styles)

export const AccessModal = ({ settings, closeModalHandler }) => {
  const deleteData = () => {
    console.log('delete data')
    closeModalHandler()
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
