import { useContext, useState, useRef } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { Icon, Notify } from '../'
import { ModalContext } from '../../app/contexts'

import { formingRuleTitle } from '../../app/utils'

import styles from './Table.module.scss'
// import { DraggableList } from "../DraggableList"

const cx = classNames.bind(styles)

export const Table = ({ data }) => {
	const { data: { provider } } = useSelector((state) => state.accountData)
	const [items, setItems] = useState(data)
	const { openHandler: openModalHandler } = useContext(ModalContext)
	
	const draggedItem = useRef(null)
	const dragOverItem = useRef(null)
	
	const [dragStartItemIndex, setDragStartItemIndex] = useState(-1)
	const [dragEnterItemIndex, setDragEnterItemIndex] = useState(-1)
	
	const addRuleHandler = () => {
		openModalHandler()
	}
	const editHandler = (id) => {
		openModalHandler('edit', {id, title: 'Изменить правило рассылки'})
	}
	const deleteHandler = (id) => {
		openModalHandler('access', {id, title: 'Вы хотите удалить эти данные?'})
	}
	
	const dragStartHandle = (index) => {
		document.body.style.overflow = 'hidden'
		
		draggedItem.current = index
		setDragStartItemIndex(index)
	}
	const dragEnterHandle = (index) => {
		dragOverItem.current = index

		if (dragStartItemIndex !== index) setDragEnterItemIndex(index)
	}
	const dragOverHandle = (event) => {
		event.preventDefault()
	}
	const dragEndHandle = () => {
		draggedItem.current = -1
		dragOverItem.current = -1
		
		setDragStartItemIndex(-1)
		setDragEnterItemIndex(-1)
		
		document.body.style.overflow = ''
	}
	const touchMoveHandle = (e, index) => {
		dragOverItem.current = index
	}
	const dragDropHandle = () => {
		const
			{ current: from } = draggedItem,
			{ current: to } = dragOverItem
		
		if (from === to) return
		
		setItems((prev) => {
			const updated = [...prev]
			const movedItem = updated.splice(from, 1)[0]
			
			updated.splice(to, 0, movedItem)
			
			return updated
		})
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
							onDragStart={() => dragStartHandle(index)}
							onDragEnter={() => dragEnterHandle(index)}
							onDragEnd={dragEndHandle}
							onDragOver={dragOverHandle}
							onDrop={dragDropHandle}
							onTouchStart={() => dragStartHandle(index)}
							onTouchMove={(e) => touchMoveHandle(e, index)}
							onTouchEnd={dragEndHandle}
							className={cx(
								'table__row-wrapper',
								{
									'start-drag': dragStartItemIndex === index,
									'enter-drag': dragEnterItemIndex === index,
								}
							)}
						>
							<div
								className={cx('table__row')}
							>
								<p className={cx('rule')}>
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
