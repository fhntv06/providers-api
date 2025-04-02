import classNames from "classnames/bind"

import styles from './Rule.module.scss'

const cx = classNames.bind(styles)

export const RuleModal = ({ closeHandler, children }) => {
  return (
    <div className={cx('modal')}>
      <h1>RuleModal</h1>
      {children}
      <div className={cx('blur')} onClick={closeHandler}></div>
    </div>
  )
}
