import classNames from 'classnames/bind'

import { Icon } from '../Icon'

import styles from './Notifi.module.scss'

const cx = classNames.bind(styles)

export const Notifi = ({ text, children }) => {
    return (
        <div className={cx('notifi')}>
            {children}
            <div className={cx('notifi-icon')}>
                <Icon name='notifi-rect' />
                <span className={cx('notifi-icon__text')}>{text}</span>
            </div>
        </div>
    )
}
