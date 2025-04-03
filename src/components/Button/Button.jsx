import classNames from 'classnames/bind'

import styles from './Button.module.scss'

import { Icon } from '../Icon'

const cx = classNames.bind(styles)

export const Button = ({ text, onClick, icon, type = '', active, className }) => {
    const disabled = false

    return (
        <button
            className={cx('button', type, active && 'actived', className)}
            onClick={onClick}
            disabled={disabled}
        >
            {icon && <Icon name={icon} />}
            <p className={cx('text')}>{text}</p>
        </button>
    )
}
