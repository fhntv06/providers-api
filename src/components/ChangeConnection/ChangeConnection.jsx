import classNames from 'classnames/bind'

import { Button } from '../Button'

import styles from './ChangeConnection.module.scss'
import { Notifi } from '../Notifi'
import {useState} from "react";

const cx = classNames.bind(styles)

export const ChangeConnection = () => {
    const [state, setActiveButton] = useState({ id: 'sigma' })

    const sigmaSmsHandler = () => {
        console.log('click sigma sms button')
        setActiveButton({ id: 'sigma' })

    }
    const smsAgentHandler = () => {
        console.log('click sms agent button')
        setActiveButton({ id: 'sms agent' })
    }

    return (
        <div className={cx('connections')}>
            <Notifi text='Мои подключения'>
                <h2>Мои подключения</h2>
            </Notifi>
            <div className={cx('connections__buttons')}>
                <Button text='Sigma SMS' onClick={sigmaSmsHandler} icon='sigma' active={state.id === 'sigma'} />
                <Button text='SMS Agent' onClick={smsAgentHandler} icon='sms-agent' active={state.id === 'sms agent'} />
            </div>
        </div>
    )
}
