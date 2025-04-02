import classNames from "classnames/bind"

import styles from './Access.module.scss'

const cx = classNames.bind(styles)

export const AccessModal = ({ closeHandler, children }) => {
  return (
    <div className={cx('modal')}>
      <h1>AccessModal</h1>
      {children}
      <div className={cx('blur')} onClick={closeHandler}></div>
    </div>
  )
}
