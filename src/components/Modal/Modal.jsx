import classNames from "classnames/bind"

import styles from './Modal.module.scss'

const cx = classNames.bind(styles)

export const Modal = ({ isOpen = false, closeHandler, children }) => {
  return (
    isOpen && (
      <div className={cx('modal')}>
        <h1>Modal</h1>
        {children}
        <div className={cx('blur')} onClick={closeHandler}></div>
      </div>
    )
  )
}
