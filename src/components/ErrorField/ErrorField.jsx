import { useState, useEffect } from 'react'
import classNames from 'classnames/bind'

import styles from './ErrorField.module.scss'

const cx = classNames.bind(styles)

export const ErrorField = ({ condition = false, message = 'Обязательное поле!', children, className }) => {
  const [isError, setIsError] = useState(condition)

  useEffect(() => {
    console.log({condition})

    if (isError !== condition) {
      setIsError(condition)
    }
  }, [condition])

  return (
    <div className={cx(className)}>
      <div className={cx('error')}>
        {children}
        <p className={cx('error-message', { 'active': isError })}>{message}</p>
      </div>
    </div>
  )
}