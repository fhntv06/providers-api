import { useContext } from 'react'
import classNames from 'classnames/bind'

import { Icon, Notifi } from '../'
import { ModalContext } from '../../app/contexts'

import styles from './Table.module.scss'

const cx = classNames.bind(styles)

export const Table = ({ data }) => {
    const { openHandler: openModalHandler } = useContext(ModalContext)

    const addRuleHandler = () => {
        console.log('add Handler')
        openModalHandler()
    }
    const editHandler = () => {
        console.log('edit Handler')
        openModalHandler('edit')
    }
    const deleteHandler = () => {
        console.log('delete Handler')
        openModalHandler('access', { title: 'Вы хотите удалить эти данные?' })
    }

    return (
        <>
            <div className={cx('table__funcs')}>
                <Notifi text='Правила рассылок'>
                    <h4>Правила рассылок</h4>
                </Notifi>
                <button className={cx('table__add-func')} onClick={addRuleHandler}>
                    <span className='h4'>Добавить правило</span>
                    <Icon name='add'/>
                </button>
            </div>
            <div className={cx('table')}>
                <div className={cx('table__header')}>
                    <div className={cx('table__row')}>
                        <p className={cx('rule')}>Правило</p>
                        <p className={cx('chanel')}>Канал связи</p>
                        <p className={cx('funcs')}>Действие</p>
                    </div>
                </div>
                <div className={cx('table__body')}>
                    {data.map((item) => (
                        <div key={item.id} className={cx('table__row')}>
                            <p className={cx('rule')}>{item.rule}</p>
                            <p className={cx('chanel')}>{item.chanel}</p>
                            <div className={cx('funcs')}>
                                <button onClick={editHandler}>
                                    <Icon name='edit'/>
                                </button>
                                <button onClick={deleteHandler}>
                                    <Icon name='delete'/>
                                </button>
                            </div>
                        </div>
                        ))}
                </div>
            </div>
        </>
    )
}
