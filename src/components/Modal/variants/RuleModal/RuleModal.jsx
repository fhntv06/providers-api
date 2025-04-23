import { useState } from 'react'
import classNames from 'classnames/bind'
import { useSelector } from 'react-redux'

import { postAddRuleByAccount } from '../../../../app/api'
import { dataSelectConditions } from '../../../../app/utils'

import { useUpdateDataApp } from '../../../../hooks'

import { Notify, Input, Select, Checkbox, Button } from '../../../'

import styles from './Rule.module.scss'

const cx = classNames.bind(styles)

export const RuleModal = ({ settings }) => {
	const { data: { account, provider } } = useSelector((state) => state.accountData)
  const { data: channelsData } = useSelector((state) => state.channelsData)
  const { data: rulesData } = useSelector((state) => state.rulesData)

  const [valuePhrase, setValuePhrase] = useState('')
  const [valueNumber, setValueNumber] = useState(0)
  const [valueSelectNumbers, setValueSelectNumbers] = useState(dataSelectConditions[0].channel_type)
  const [valueChannel, setValueSelectChannel] = useState(channelsData[0].channel_type)
  const [valueRegisterPhrase, setRegisterPhrase] = useState(false)
  const { updateHandler } = useUpdateDataApp()

  const submitHandler = () => {
    const data = {
      account_provider: {
        account,
        provider
      },
      provider_channel: {
        provider,
        channel_type: valueChannel
      },
      rank: rulesData.length + 1,
      keyword: valuePhrase,
      message_len: valueNumber,
      condition: valueSelectNumbers,
      is_keyword_register_sensitive: valueRegisterPhrase
    }

    postAddRuleByAccount(account, provider, data)
      .then(({ data }) => {
        console.log('Data post Add Rule By Account:' , data)
        updateHandler()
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
            <Select
              className={cx('modal-wrapper__select')}
              data={dataSelectConditions}
              setData={setValueSelectNumbers}
            />
            <Input value={valueNumber} onChange={(e) => setValueNumber(Number(e.currentTarget.value))} placeholder='Введите число:'/>
            <p>ТО</p>
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Канал связи:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select
              className={cx('modal-rule__select')}
              data={channelsData}
              setData={setValueSelectChannel}
            />
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <div className={cx('modal-wrapper__content__container__checkbox')}>
            <Checkbox checked={valueRegisterPhrase} onChange={setRegisterPhrase} />
            <p>Учитывать регистр фразы</p>
          </div>
        </div>
        <Button className={cx('modal-wrapper__button')} text='Сохранить' onClick={submitHandler} type='blue' />
      </div>
    </div>
  )
}
