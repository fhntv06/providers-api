import { ChangeConnection } from '../../components'

import styles from './Data.module.scss'

import classNames from 'classnames/bind'

const cx = classNames.bind(styles)

export const Data = () => {
    return (
        <div className={cx('wrapper')}>
            <ChangeConnection />
        </div>
    )
}
