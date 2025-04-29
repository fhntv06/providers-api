import { useContext, useState } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { Icon, Notify } from '../'
import { ModalContext } from '../../app/contexts'

import { formingRuleTitle } from '../../app/utils'
import { useDaD } from '../../hooks'

import styles from './Table.module.scss'
import { patchRuleById } from "../../app/api";

const cx = classNames.bind(styles)

export const Table = ({ data }) => {
	const { data: { account, provider } } = useSelector((state) => state.accountData)
	const [items, setItems] = useState(data)
	const [idDragItem, setIdDragItem] = useState(null)
	const { openHandler: openModalHandler } = useContext(ModalContext)
	const {
		indexStartItem, indexEnterItem,
		dragStartHandle, dragEnterHandle, dragOverHandle, dragEndHandle, dragDropHandle, touchMoveHandle
	} = useDaD({ setItems })
	
	const addRuleHandler = () => {
		openModalHandler()
	}
	const editHandler = (id) => {
		openModalHandler('edit', { id, title: 'Изменить правило рассылки' })
	}
	const deleteHandler = (id) => {
		openModalHandler('access', { id, title: 'Вы хотите удалить эти данные?' })
	}
	const onDragStartHandler = (index, id) => {
		setIdDragItem(id)
		dragStartHandle(index)
	}
	const onDragDropHandle = (index) => {
		dragDropHandle()
		
		if (index !== indexStartItem) {
			patchRuleById(account, provider, idDragItem, { rank: indexEnterItem })
				.catch((er) => { new Error('Error in patchRuleById: ' + er) })
		}
	}
	
	return (
		<>
			<div className={cx('table__funcs')}>
				<Notify text='Правила рассылок'>
					<h4>Правила рассылок</h4>
				</Notify>
				<button className={cx('table__add-func')} onClick={addRuleHandler} disabled={Boolean(!provider)}>
					<h4>Добавить правило</h4>
					<Icon name='add' />
				</button>
			</div>
			<div className={cx('table')}>
				<div className={cx('table__header')}>
					<div className={cx('table__row')}>
						<p className={cx('rule')}>Правило</p>
						<p className={cx('channel_type')}>Канал связи</p>
						<p className={cx('funcs')}>Действие</p>
					</div>
				</div>
				<div className={cx('table__body')}>
					{items.map((item, index) => (
						<div
							key={index}
							draggable
							onDragStart={() => onDragStartHandler(index, item.id)}
							onDragEnter={() => dragEnterHandle(index)}
							onDragEnd={dragEndHandle}
							onDragOver={dragOverHandle}
							onDrop={() => onDragDropHandle(index)}
							onTouchStart={() => onDragStartHandler(index, item.id)}
							onTouchMove={(e) => touchMoveHandle(e, index)}
							onTouchEnd={dragEndHandle}
							className={cx(
								'table__row-wrapper',
								{
									'start-drag': indexStartItem === index,
									'enter-drag': indexEnterItem === index,
								}
							)}
							data-id={item.id}
						>
							<div
								className={cx('table__row')}
							>
								<p className={cx('rule')} draggable={false}>
									{
										formingRuleTitle(
											{
												keyword: item.keyword,
												condition: item.condition,
												message_len: item.message_len
											}
										)
									}
								</p>
								<p className={cx('channel_type')}>{item.provider_channel.channel_type}</p>
								<div className={cx('funcs')}>
									<button onClick={() => editHandler(item.id)}>
										<Icon name='edit'/>
									</button>
									<button onClick={() => deleteHandler(item.id)}>
										<Icon name='delete'/>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	)
}
