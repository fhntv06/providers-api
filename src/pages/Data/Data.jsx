import { ChangeConnection } from '../../components'

import styles from './Data.module.scss'

import classNames from 'classnames/bind'
import {FormKeyAuth} from "../../components/FormKeyAuth";

const cx = classNames.bind(styles)

export const Data = () => {
    return (
        <div className={cx('wrapper')}>
            <ChangeConnection />
            <FormKeyAuth />
        </div>
    )
}
