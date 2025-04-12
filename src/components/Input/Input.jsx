import classNames from 'classnames/bind'

import styles from './Input.module.scss'

const cx = classNames.bind(styles)

export const Input = ({ className, value, placeholder, onChange, type = 'text' }) => {
    const disabled = false

    return (
        <input
            value={value}
            type={type}
            className={cx('input', className)}
            placeholder={placeholder}
            onChange={onChange}
            disabled={disabled}
        />
    )
}
