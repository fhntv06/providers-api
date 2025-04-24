import { useContext, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { patchEditRuleByAccount, getRuleById } from '../../../../app/api'
import { checkMutationFields, dataSelectConditions } from '../../../../app/utils'
import { UpdateDataContext } from '../../../../app/contexts'

import { Notify, Input, Select, Checkbox, Button, LoaderSpinner } from '../../../'

import styles from './EditModal.module.scss'

const cx = classNames.bind(styles)

export const EditModal = ({ closeModalHandler, settings }) => {
  const { initUpdate } = useContext(UpdateDataContext)
  
  const { data: { account, provider } } = useSelector((state) => state.accountData)
	const { data: channelsData } = useSelector((state) => state.channelsData)

  const [formDefaultData, setFormDefaultData] = useState({})
  const [formNewData, setFormNewData] = useState({})
  const [loading, setLoading] = useState(true)

  const submitHandler = () => {
    const data = checkMutationFields(formDefaultData, formNewData)

    // required field provider in provider_channel
    if (data?.provider_channel) {
        data.provider_channel.provider = provider
    }

    patchEditRuleByAccount(account, provider, settings.id, data)
      .then(({ data }) => {
        console.log('Data post patch Edit Rule By Account:' , data)
        closeModalHandler()
        initUpdate()
      })
      .catch((err) => {
        new Error('Error in post Add Rule By Account: ' + err)
      })
  }

  useEffect(() => {
    getRuleById(account, provider, settings.id)
      .then(({ data }) => {
        setFormNewData(data)
        setFormDefaultData(data)

        setLoading(false)
      })
      .catch((err) => {
        new Error(err)
      })
  }, [])

  const changeValueKeywordHandle = (keyword) => {
    setFormNewData((prev) => ({ ...prev, keyword }))
  }
  const changeValueMessageLenHandle = (message_len) => {
    setFormNewData((prev) => ({ ...prev, message_len }))
  }
  const changeValueConditionHandle = (condition) => {
    setFormNewData((prev) => ({ ...prev, condition }))
  }
  const setValueChannelHandle = (channel_type) => {
    setFormNewData((prev) => ({ ...prev, provider_channel: { channel_type } }))
  }
  const setValueRegisterSensitiveHandle = (is_keyword_register_sensitive) => {
    setFormNewData((prev) => ({ ...prev, is_keyword_register_sensitive }))
  }
  
  return (
    <div className={cx('modal-wrapper')}>
      <div className={cx('modal-wrapper__header')}>
        <Notify text={settings.title}>
          <h4>{settings.title}</h4>
        </Notify>
      </div>
      <hr/>
      <div className={cx('modal-wrapper__content')}>
        {loading
          ? (<LoaderSpinner />)
          : (
            <>
              <div className={cx('modal-wrapper__content__container')}>
                <h4 className={cx('modal-edit__content__heading')}>Сообщение содержит:</h4>
                <div className={cx('modal-wrapper__content__inner')}>
                  <Input
                    value={formNewData.keyword}
                    onChange={(e) => changeValueKeywordHandle(e.currentTarget.value)}
                    placeholder='Введите фразу рассылки:'
                  />
                  <p>И</p>
                </div>
              </div>
              <div className={cx('modal-wrapper__content__container')}>
                <h4 className={cx('modal-edit__content__heading')}>Количество символов:</h4>
                <div className={cx('modal-wrapper__content__inner')}>
                  <Select
                    className={cx('modal-wrapper__select')}
                    data={dataSelectConditions}
                    activeOption={{ channel_type: formNewData.condition }}
                    setData={changeValueConditionHandle}
                  />
                  <Input
                    value={formNewData.message_len}
                    onChange={(e) => changeValueMessageLenHandle(Number(e.currentTarget.value))}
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
                    activeOption={{ channel_type: formNewData.provider_channel.channel_type }}
                    setData={setValueChannelHandle}
                  />
                </div>
              </div>
              <div className={cx('modal-wrapper__content__container')}>
                <Checkbox checked={formNewData.is_keyword_register_sensitive} onChange={setValueRegisterSensitiveHandle} />
                <p>Учитывать регистр фразы</p>
              </div>
              <Button
                className={cx('modal-wrapper__button')}
                text='Сохранить'
                onClick={submitHandler}
                type='blue'
              />
            </>
          )
        }
      </div>
    </div>
  )
}
