import { useState } from "react"
import classNames from 'classnames/bind'

import styles from './Select.module.scss'

import { Icon } from '../Icon'

const cx = classNames.bind(styles)

export const Select = ({ data = [], activeOption = [], disabled = false, className = '', setData = undefined }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedOption, setSelectedOption] = useState(activeOption[0] || data[0])

    const handleDropdownToggle = () => {
        console.log('Handle dropdown toggle!')

        if (data.length > 1 && !disabled) {
            setIsOpen((prevState) => !prevState)
        }
    }

    const handleOptionSelect = (option) => {
        setSelectedOption(option)
        handleDropdownToggle()

        if (setData) {
            setData(option?.name || option?.channel_type)
        }
    }

    return (
        <div className={cx('select', className)}>
            <button className={cx('select__header')} onClick={handleDropdownToggle} disabled={disabled}>
                <p>{selectedOption?.name || selectedOption?.channel_type}</p>
                {data.length > 1 && <Icon name={'arrow-down'} className={cx('arrow-icon', isOpen && 'down')} />}
            </button>
            {data.length > 1 &&
                <ul className={cx('select__list', isOpen && 'opened')}>
                {data.map((item) => (
                    item.id !== selectedOption.id && (
                        <li
                            key={item.id}
                            className={cx('select__item')}
                            onClick={() => handleOptionSelect(item)}
                        >
                            <p>{item?.name || item?.channel_type}</p>
                        </li>
                    )
                ))}
                </ul>
            }
        </div>
    )
}
