
import styles from './Data.module.scss'

import classNames from 'classnames/bind'
import {
    FormKeyAuth,
    ChanelConnection,
    ChangeConnection,
    Table
} from "../../components"

const cx = classNames.bind(styles)

const dataTable = [
    { id: 0, rule: 'Сообщение содержит “ %зима” И Кол-во символов < 10', chanel: 'SMS', },
    { id: 1, rule: 'Сообщение содержит “ %зима%холода%” И Кол-во символов > 10', chanel: 'Whatsapp', }
]

export const Data = () => {
    return (
        <div className={cx('wrapper')}>
            <header className={cx('header')}>
                <ChangeConnection />
                <FormKeyAuth />
                <ChanelConnection />
            </header>
            <hr/>
            <footer className={cx('footer')}>
                <Table data={dataTable} />
            </footer>

        </div>
)
}
