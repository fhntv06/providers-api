import classNames from "classnames/bind"

import styles from './Modal.module.scss'

const cx = classNames.bind(styles)

export const Modal = ({ isOpen = false, closeHandler, children }) => {
  return (
    isOpen && (
      <div className={cx('wrapper')}>
        <div className={cx('container')}>
          {children}
        </div>
        <div className={cx('blur')} onClick={closeHandler}></div>
      </div>
    )
  )
}
