import classNames from 'classnames/bind'

import { Icon } from '../Icon'

import styles from './Notify.module.scss'

const cx = classNames.bind(styles)

export const Notify = ({ text, children }) => {
    return (
        <div className={cx('notify')}>
            {children}
            <div className={cx('notify-icon')}>
                <Icon name='notify-rect' />
                <span className={cx('notify-icon__text')}>{text}</span>
            </div>
        </div>
    )
}
