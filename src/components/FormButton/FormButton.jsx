import classNames from 'classnames/bind'

import styles from './FormButton.module.scss'

const cx = classNames.bind(styles)

export const FormButton = ({ text, type, onClick }) => {
    return (
        <button
            className={cx('button', type)}
            onClick={onClick}
            tabIndex='-1'
        >
            {text}
        </button>
    )
}