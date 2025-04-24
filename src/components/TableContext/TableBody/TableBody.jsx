import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { useDaD } from '../../../hooks'
import { TableRow } from '../TableRow'

import styles from './TableBody.module.scss'

const cx = classNames.bind(styles)

export const TableBody = () => {
	const { data: rulesData } = useSelector((state) => state.rulesData)
	
	const [items, setItems] = useState({})
	
	const {
		indexStartItem, indexEnterItem,
		dragStartHandle, dragEnterHandle, dragOverHandle, dragEndHandle, dragDropHandle, touchMoveHandle
	} = useDaD({ setItems })
	
	useEffect(() => { setItems(rulesData) }, [rulesData])
	
	return (
		items.length ? (
			items.map((item, index) => (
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
							'start-drag': indexStartItem === index,
							'enter-drag': indexEnterItem === index,
						}
					)}
				>
					<TableRow data={item} />
				</div>
			))
		) : (
			<div className={cx('table__row-wrapper', 'table__row--empty')}>
				<h2>Правил не найдено!</h2>
			</div>
		)
	)
}
