import classNames from 'classnames/bind'

import { Button } from '../Button'

import styles from './ChangeConnection.module.scss'
import { Notifi } from '../Notifi'

const cx = classNames.bind(styles)

export const ChangeConnection = () => {
    const sigmaSmsHandler = () => {
        console.log('click sigma sms button')
    }
    const smsAgentHandler = () => {
        console.log('click sms agent button')
    }

    return (
        <div className={cx('connections')}>
            <Notifi text='Мои подключения'>
                <h2>Мои подключения</h2>
            </Notifi>
            <div className={cx('connections__buttons')}>
                <Button text='Sigma SMS' onClick={sigmaSmsHandler} icon='sigma' />
                <Button text='SMS Agent' onClick={smsAgentHandler} icon='sms-agent' />
            </div>
        </div>
    )
}
