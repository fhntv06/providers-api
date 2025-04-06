import classNames from 'classnames/bind'

import styles from './Checkbox.module.scss'

const cx = classNames.bind(styles)

export const Checkbox = ({ checked = false, placeholder, onChange, disabled = false }) => {
    const changeHandler = (event) => {
        onChange(event.currentTarget.checked)
    }

    return (
        <input
            type='checkbox'
            className={cx('checkbox')}
            placeholder={placeholder}
            onChange={changeHandler}
            checked={checked}
            disabled={disabled}
        />
    )
}
