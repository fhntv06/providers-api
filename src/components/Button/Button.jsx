import classNames from 'classnames/bind'

import styles from './Button.module.scss'

import { Icon } from '../Icon'

const cx = classNames.bind(styles)

export const Button = ({ text, onClick, img, icon, type = '', active, className, disabled = false }) => {
    return (
        <button
            className={cx('button', type, { 'actived': active }, className)}
            onClick={onClick}
            disabled={disabled}
        >
            {img && <img className={cx('img')} src={img} alt='icon' />}
            {icon && <Icon name={icon} />}
            <p className={cx('text')}>{text}</p>
        </button>
    )
}
