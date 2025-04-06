import { useState } from "react";
import classNames from 'classnames/bind'

import styles from './FormKeyAuth.module.scss'

import { Notifi, Input, FormButton  } from "../";

const cx = classNames.bind(styles)

export const FormKeyAuth = () => {
    const [value, setValue] = useState('')

    const saveFormHandler = () => {
        console.log('Save form')
    }
    const editFormHandler = () => {
        console.log('Edit form')
    }

    return (
        <div className={cx('form')}>
            <Notifi text='Ключ авторизации'>
                <h3>Ключ авторизации</h3>
            </Notifi>
            <div className={cx('form__content')}>
                <Input value={value} onChange={setValue} placeholder='Введите ключ доступа:' type='password' />
                <div className={cx('form__buttons')}>
                    <button className={cx('form__buttons__button')} onClick={saveFormHandler}>Сохранить</button>
                    <button className={cx('form__buttons__button')} onClick={editFormHandler}>Изменить</button>
                </div>
            </div>
        </div>
    )
}