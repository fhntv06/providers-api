import classNames from 'classnames/bind'

import styles from './Button.module.scss'

import { Icon } from '../Icon'

const cx = classNames.bind(styles)

export const Button = ({ text, onClick, icon, active }) => {
    const disabled = false

    return (
        <button
            className={cx('button', active && 'actived')}
            onClick={onClick}
            disabled={disabled}
        >
            {icon && <Icon name={icon} />}
            <p className={cx('text')}>{text}</p>
        </button>
    )
}
