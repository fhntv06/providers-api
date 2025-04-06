import {useEffect, useState} from "react"
import classNames from "classnames/bind"
import { useSelector } from "react-redux"

import { Notifi, Input, Select, Checkbox, Button } from "../../../"

import styles from './EditModal.module.scss'
import {patchEditRuleByAccount, postAddRuleByAccount} from "../../../../app/api/account"
import {getRuleById} from "../../../../app/api";

const cx = classNames.bind(styles)

const
  dataSelectNumbers = [{ id: 0, name: "Строго больше" },{ id: 1, name: "Больше или равно" },
    { id: 2, name: "Равно" }, { id: 3, name: "Меньше или равно" }, { id: 4, name: "Строго меньше" },],
  dataSelectChanel = [{ id: 0, name: 'SMS' },{ id: 1, name: 'Watsapp' },]

export const EditModal = ({ settings }) => {
  const { id, provider } = useSelector((state) => state.accountData)

  const [valuePhrase, setValuePhrase] = useState('')
  const [valueNumber, setValueNumber] = useState('')
  const [valueSelectNumbers, setValueSelectNumbers] = useState('Меньше или равно')
  const [valueChannel, setValueSelectChannel] = useState()
  const [valueRegisterPhrase, setRegisterPhrase] = useState(false)

  const submitHandler = () => {
    console.log('submit handler')

    const data = {
      keyword: valuePhrase,
    }

    patchEditRuleByAccount(id, provider, settings.id, data)
      .then(({ data }) => {
        console.log('Data post patch Edit Rule By Account:' , data)
      })
      .catch((err) => {
        new Error('Error in post Add Rule By Account: ' + err)
      })
  }

  useEffect(() => {
    getRuleById(id, provider, settings.id)
      .then(({ data }) => {
        setValuePhrase(data.keyword)
        setValueNumber(data.message_len)
        setValueSelectNumbers(data.condition)
        setValueSelectChannel(data.provider_channel)
        setRegisterPhrase(data.is_keyword_register_sensitive)
      })
      .catch((err) => {
        new Error(err)
      })
  }, [])

  useEffect(() => {
    console.log({
      valuePhrase, valueNumber, valueSelectNumbers, valueChannel, valueRegisterPhrase
    })
  }, [valuePhrase, valueNumber, valueSelectNumbers, valueChannel, valueRegisterPhrase]);

  return (
    <div className={cx('modal-rule')}>
      <div className={cx('modal-rule__header')}>
        <Notifi text={settings.title}>
          <h4>{settings.title}</h4>
        </Notifi>
      </div>
      <hr/>
      <div className={cx('modal-rule__content')}>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Сообщение содержит:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Input value={valuePhrase} onChange={(e) => setValuePhrase(e.currentTarget.value)} placeholder='Введите фразу рассылки:' />
            <p>И</p>
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Количество символов:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select className={cx('modal-rule__select')} data={dataSelectNumbers} setData={setValueSelectNumbers} activeOption={valueSelectNumbers} />
            <Input value={valueNumber} onChange={(e) => setValueNumber(e.currentTarget.value)} placeholder='Введите число:' />
            <p>ТО</p>
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Канал связи:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select className={cx('modal-rule__select')} data={dataSelectChanel} setData={setValueSelectChannel} activeOption={valueChannel} />
          </div>
        </div>
        <div className={cx('modal-rule__content__container')}>
          <Checkbox checked={valueRegisterPhrase} onChange={setRegisterPhrase} />
          <p>Учитывать регистр фразы</p>
        </div>
        <Button className={cx('modal-rule__button')} text='Сохранить' onClick={submitHandler} type='blue' />
      </div>
    </div>
  )
}
