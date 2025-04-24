import { useContext, useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { useSelector } from 'react-redux'

import { postAddRuleByAccount } from '../../../../app/api'
import { dataSelectConditions } from '../../../../app/utils'

import { Notify, Input, Select, Checkbox, Button } from '../../../'

import styles from './Rule.module.scss'
import { UpdateDataContext } from "../../../../app/contexts";

const cx = classNames.bind(styles)

export const RuleModal = ({ closeModalHandler, settings }) => {
  const { initUpdate } = useContext(UpdateDataContext)

  const { data: { account, provider } } = useSelector((state) => state.accountData)
  const { data: channelsData } = useSelector((state) => state.channelsData)
  const { data: rulesData } = useSelector((state) => state.rulesData)
  const [formData, setFormData] = useState({})

  const changeValueKeywordHandle = (keyword) => {
    setFormData((prev) => ({ ...prev, keyword }))
  }
  const changeValueMessageLenHandle = (message_len) => {
    setFormData((prev) => ({ ...prev, message_len }))
  }
  const changeValueConditionHandle = (condition) => {
    setFormData((prev) => ({ ...prev, condition }))
  }
  const setValueChannelHandle = (channel_type) => {
    setFormData((prev) => ({ ...prev, provider_channel: { channel_type } }))
  }
  const setValueRegisterSensitiveHandle = (is_keyword_register_sensitive) => {
    setFormData((prev) => ({ ...prev, is_keyword_register_sensitive }))
  }

  const submitHandler = () => {
    postAddRuleByAccount(account, provider, formData)
      .then(({ data }) => {
        console.log('Data post Add Rule By Account:' , data)
        initUpdate()
        closeModalHandler()
      })
      .catch((err) => {
        new Error('Error in post Add Rule By Account: ' + err)
      })
  }

  useEffect(() => {
    setFormData({
      account_provider: { account, provider },
      provider_channel: {
        provider,
        channel_type: channelsData[0].channel_type
      },
      rank: rulesData.length + 1,
      keyword: '',
      message_len: 10,
      condition: dataSelectConditions[0].channel_type,
      is_keyword_register_sensitive: false
    })
  }, [])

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
            <Input
              value={formData.keyword}
              onChange={(e) => changeValueKeywordHandle(e.currentTarget.value)}
              placeholder='Введите фразу рассылки:'
            />
            <p>И</p>
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Количество символов:</h4>
          <div className={cx('modal-wrapper__content__inner')}>
            <Select
              className={cx('modal-wrapper__select')}
              data={dataSelectConditions}
              setData={changeValueConditionHandle}
            />
            <Input
              value={formData.message_len}
              onChange={(e) => changeValueMessageLenHandle(Number(e.currentTarget.value))}
              placeholder='Введите число:'
            />
            <p>ТО</p>
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <h4 className={cx('modal-rule__content__heading')}>Канал связи:</h4>
          <div className={cx('modal-rule__content__inner')}>
            <Select
              className={cx('modal-rule__select')}
              data={channelsData}
              setData={setValueChannelHandle}
            />
          </div>
        </div>
        <div className={cx('modal-wrapper__content__container')}>
          <div className={cx('modal-wrapper__content__container__checkbox')}>
            <Checkbox checked={formData.is_keyword_register_sensitive} onChange={setValueRegisterSensitiveHandle} />
            <p>Учитывать регистр фразы</p>
          </div>
        </div>
        <Button className={cx('modal-wrapper__button')} text='Сохранить' onClick={submitHandler} type='blue' />
      </div>
    </div>
  )
}
