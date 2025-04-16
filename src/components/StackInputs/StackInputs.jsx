import classNames from 'classnames/bind'

import { Input, Icon } from '../'

import styles from './StackInputs.module.scss'

const cx = classNames.bind(styles)

export const StackInputs = ({
  data = [],
  setData = () => {},
  createInputs = () => {},
  disabled = false
}) => {
  return (
    <div className={cx('stack-inputs')}>
      <div className={cx('stack-inputs__content')}>
      {Object.entries(data).map(([key, { sender }], index) => (
        <div key={index} className={cx('stack-inputs__items')}>
          <Input
            value={key}
            onChange={(e) => setData({e, index})}
            disabled={disabled}
          />
          <Input
            value={sender}
            onChange={(e) => setData({e, index, isSender: true})}
            disabled={disabled}
          />
        </div>
      ))}
      </div>
      <button className={cx('stack-inputs__add-func')} onClick={createInputs} disabled={disabled}>
        <h4>Добавить имя</h4>
        <Icon name='add'/>
      </button>
    </div>
  )
}
