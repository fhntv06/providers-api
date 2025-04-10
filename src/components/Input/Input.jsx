import classNames from 'classnames/bind'

import styles from './Input.module.scss'

const cx = classNames.bind(styles)

export const Input = ({ placeholder, onChange, type = 'text' }) => {
    const disabled = false

    return (
        <input
            type={type}
            className={cx('input')}
            placeholder={placeholder}
            onChange={onChange}
            disabled={disabled}
        />
    )
}