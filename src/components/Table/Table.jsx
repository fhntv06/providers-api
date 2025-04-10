import { useContext } from 'react'
import classNames from 'classnames/bind'
import { ModalContext } from '../../app/contexts'

import { DraggableContainer, Icon, Notifi} from '../'

import styles from './Table.module.scss'

const cx = classNames.bind(styles)

export const Table = ({ data, channels }) => {
    const { openHandler: openModalHandler } = useContext(ModalContext)
    const addRuleHandler = () => {
        console.log('add Handler')
        openModalHandler()
    }
    const editHandler = (id) => {
        console.log('edit Handler')
        openModalHandler('edit', { id, title: 'Изменить правило рассылки' })
    }
    const deleteHandler = (id) => {
        console.log('delete Handler')
        openModalHandler('access', { id, title: 'Вы хотите удалить эти данные?' })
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
                {data.length &&
                    <div className={cx('table__body')}>
                        <DraggableContainer>
                        {data.map((item, index) => (
                            <div key={item.id} className={cx('table__row', {'background-light': index % 2 === 0})}>
                                <p className={cx('rule')}>{item.keyword}</p>
                                {channels.map((channel) => (
                                    (item.provider_channel === channel.id) && (
                                        <p className={cx('chanel')}>{channel.channel_type}</p>
                                    )
                                ))}
                                <div className={cx('funcs')}>
                                    <button onClick={() => editHandler(item.id)}>
                                        <Icon name='edit'/>
                                    </button>
                                    <button onClick={() => deleteHandler(item.id)}>
                                        <Icon name='delete'/>
                                    </button>
                                </div>
                            </div>
                        ))}
                        </DraggableContainer>
                    </div>
                }
            </div>
        </>
    )
}
