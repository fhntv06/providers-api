import { useState } from "react"
import classNames from "classnames/bind"
import { useSelector } from "react-redux"

import { Notify, Input, Select, Checkbox, Button } from "../../../"

import styles from './Rule.module.scss'
import { postAddRuleByAccount } from "../../../../app/api/account"

const cx = classNames.bind(styles)

const
  dataSelectNumbers = [
    { id: 0, name: 'Меньше или равно' },
    { id: 1, name: 'Больше или равно' },
    { id: 3, name: 'Строго больше' },
    { id: 4, name: 'Строго меньше' },
  ],
  dataSelectChanel = [{ id: 0, name: 'SMS' },{ id: 1, name: 'Watsapp' },]

export const RuleModal = ({ settings }) => {
	const { data: { account, provider } } = useSelector((state) => state.accountData)

  const [valuePhrase, setValuePhrase] = useState('')
  const [valueNumber, setValueNumber] = useState('')
  const [valueSelectNumbers, setValueSelectNumbers] = useState('Меньше или равно')
  const [valueChannel, setValueSelectChannel] = useState()
  const [valueRegisterPhrase, setRegisterPhrase] = useState(false)

  const submitHandler = () => {
    const data = {
      account_provider: 1,
      provider_channel: 1,
      rank: 24,
      keyword: valuePhrase,
      condition: valueSelectNumbers,
      is_keyword_register_sensitive: valueRegisterPhrase,
      message_len: 15
    }

    postAddRuleByAccount(account, provider, data)
      .then(({ data }) => {
        console.log('Data post Add Rule By Account:' , data)
      })
      .catch((err) => {
        new Error('Error in post Add Rule By Account: ' + err)
      })
  }

  return (
    <div className={cx('modal-wrapper')}>
      <div className={cx('modal-wrapper__header')}>
        <Notify text='Новое правило рассылки'>
          <h4>{settings.title}</h4>
        </Notify>
      </div>
      <hr/>
      <div className={cx('modal-wrapper__content')}>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Сообщение содержит:</h4>
          <div className={cx('modal-wrapper__content__inner')}>
            <Input value={valuePhrase} onChange={(e) => setValuePhrase(e.currentTarget.value)} placeholder='Введите фразу рассылки:' />
            <p>И</p>
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Количество символов:</h4>
          <div className={cx('modal-wrapper__content__inner')}>
            <Select className={cx('modal-wrapper__select')} data={dataSelectNumbers} setData={setValueSelectNumbers} />
            <Input value={valueNumber} onChange={(e) => setValueNumber(e.currentTarget.value)} placeholder='Введите число:'/>
            <p>ТО</p>
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Канал связи:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select className={cx('modal-rule__select')} data={dataSelectChanel} setData={setValueSelectChannel} />
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <div className={cx('modal-wrapper__content__container__checkbox')}>
            <Checkbox onChange={setRegisterPhrase} />
            <p>Учитывать регистр фразы</p>
          </div>
        </div>
        <Button className={cx('modal-wrapper__button')} text='Сохранить' onClick={submitHandler} type='blue' />
      </div>
    </div>
  )
}
