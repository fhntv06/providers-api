import classNames from "classnames/bind"

import { Notifi, Input, Select, Checkbox, Button } from "../../../";

import styles from './Rule.module.scss'
import { useState } from "react";

const cx = classNames.bind(styles)

const dataSelectNumbers = [
  { id: 0, name: 'Меньше' },
  { id: 1, name: 'Больше' },
]

const dataSelectChanel = [
  { id: 0, name: 'SMS' },
  { id: 1, name: 'Watsapp' },
]

export const RuleModal = ({ settings }) => {
  const [valuePhrase, setValuePhrase] = useState()
  const [valueNumber, setValueNumber] = useState()

  const submitHandler = () => {
    console.log('submit handler')
  }

  return (
    <div className={cx('modal-rule')}>
      <div className={cx('modal-rule__header')}>
        <Notifi text='Новое правило рассылки'>
          <h4>{settings.title}</h4>
        </Notifi>
      </div>
      <hr/>
      <div className={cx('modal-rule__content')}>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Сообщение содержит:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Input value={valuePhrase} onChange={setValuePhrase} placeholder='Введите фразу рассылки:' />
            <p>И</p>
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Количество символов:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select className={cx('modal-rule__select')} data={dataSelectNumbers}/>
            <Input value={valueNumber} onChange={setValueNumber} placeholder='Введите число:'/>
            <p>ТО</p>
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Канал связи:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select className={cx('modal-rule__select')} data={dataSelectChanel}/>
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <Checkbox/>
          <p>Учитывать регистр фразы</p>
        </div>
        <Button className={cx('modal-rule__button')} text='Сохранить' onClick={submitHandler} type='blue' />
      </div>
    </div>
  )
}
