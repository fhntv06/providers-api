import { ChangeConnection } from '../../components'

import styles from './Data.module.scss'

import classNames from 'classnames/bind'
import { FormKeyAuth, ChanelConnection } from "../../components";

const cx = classNames.bind(styles)

export const Data = () => {
    return (
        <div className={cx('wrapper')}>
            <ChangeConnection />
            <FormKeyAuth />
            <ChanelConnection />
        </div>
    )
}
