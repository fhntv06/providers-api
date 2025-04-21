import {useEffect, useState} from 'react'
import classNames from 'classnames/bind'
import { useSelector } from 'react-redux'
import { patchEditRuleByAccount, getRuleById } from '../../../../app/api'
import { Notify, Input, Select, Checkbox, Button, LoaderSpinner } from '../../../'

import styles from './EditModal.module.scss'
import { useUpdateDataApp } from '../../../../hooks'

const cx = classNames.bind(styles)

const dataSelectNumbers = [
  { id: 1, name: 'Меньше или равно' },
  { id: 2, name: 'Больше или равно' },
  { id: 3, name: 'Строго больше' },
  { id: 4, name: 'Строго меньше' },
]

export const EditModal = ({ closeModalHandler, settings }) => {
  const { data: { account, provider } } = useSelector((state) => state.accountData)
	const { data: channelsData } = useSelector((state) => state.channelsData)

  const [valuePhrase, setValuePhrase] = useState('')
  const [valueNumber, setValueNumber] = useState('')
  const [selectNumber, setValueSelectNumbers] = useState({})
  const [channel, setValueSelectChannel] = useState({})
  const [valueRegisterPhrase, setRegisterPhrase] = useState(false)

  const [loading, setLoading] = useState(true)
  const { updateHandler } = useUpdateDataApp()

  const submitHandler = () => {
    const data = {
      account_provider: {
        account,
        provider
      },
      provider_channel: {
        provider,
        channel_type: 'SMS'
      },
      rank: channelsData.length + 1,
      keyword: valuePhrase,
      message_len: valueNumber,
      condition: selectNumber,
      is_keyword_register_sensitive: valueRegisterPhrase
    }
    
    patchEditRuleByAccount(account, provider, settings.id, data)
      .then(({ data }) => {
        console.log('Data post patch Edit Rule By Account:' , data)
        closeModalHandler()
        updateHandler()
      })
      .catch((err) => {
        new Error('Error in post Add Rule By Account: ' + err)
      })
  }

  useEffect(() => {
    getRuleById(account, provider, settings.id)
      .then(({ data }) => {
        setValuePhrase(data.keyword)
        setValueNumber(data.message_len)
        setValueSelectNumbers({ name: data.condition })
        setValueSelectChannel({ channel: data.provider_channel.channel })
        setRegisterPhrase(data.is_keyword_register_sensitive)
        setLoading(false)
      })
      .catch((err) => {
        new Error(err)
      })
  }, [])

  return (
    <div className={cx('modal-wrapper')}>
      <div className={cx('modal-wrapper__header')}>
        <Notify text={settings.title}>
          <h4>{settings.title}</h4>
        </Notify>
      </div>
      <hr/>
      <div className={cx('modal-wrapper__content')}>
        {!loading ? (
          <>
            <div className={cx('modal-wrapper__content__container')}>
              <h4 className={cx('modal-edit__content__heading')}>Сообщение содержит:</h4>
              <div className={cx('modal-wrapper__content__inner')}>
                <Input
                  value={valuePhrase}
                  onChange={(e) => setValuePhrase(e.currentTarget.value)}
                  placeholder='Введите фразу рассылки:'
                />
                <p>И</p>
              </div>
            </div>
            <div className={cx('modal-wrapper__content__container')}>
              <h4 className={cx('modal-edit__content__heading')}>Количество символов:</h4>
              <div className={cx('modal-wrapper__content__inner')}>
                <Select
                  className={cx('modal-edit__select')}
                  data={dataSelectNumbers}
                  activeOption={selectNumber}
                  setData={setValueSelectNumbers}
                />
                <Input
                  value={valueNumber}
                  onChange={(e) => setValueNumber(e.currentTarget.value)}
                  placeholder='Введите число:'
                />
                <p>ТО</p>
              </div>
            </div>
            <div className={cx('modal-wrapper__content__container')}>
              <h4 className={cx('modal-edit__content__heading')}>Канал связи:</h4>
              <div className={cx('modal-wrapper__content__inner')}>
                <Select
                  className={cx('modal-wrapper__select')}
                  data={channelsData}
                  activeOption={channel}
                  setData={setValueSelectChannel}
                />
              </div>
            </div>
            <div className={cx('modal-wrapper__content__container')}>
              <Checkbox checked={valueRegisterPhrase} onChange={setRegisterPhrase} />
              <p>Учитывать регистр фразы</p>
            </div>
            <Button
              className={cx('modal-wrapper__button')}
              text='Сохранить'
              onClick={submitHandler}
              type='blue'
            />
          </>
        ) : (
          <LoaderSpinner />
        )}
      </div>
    </div>
  )
}
