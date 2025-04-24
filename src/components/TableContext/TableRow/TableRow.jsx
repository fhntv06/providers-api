import { useContext } from 'react'
import classNames from 'classnames/bind'

import { ModalContext, UpdateTableContext } from '../../../app/contexts'
import { formingRuleTitle } from '../../../app/utils'

import { Icon } from '../../'

import styles from './TableRow.module.scss'

const cx = classNames.bind(styles)

export const TableRowHeader = () => (
	<div className={cx('table__row')}>
		<p className={cx('rule')}>Правило</p>
		<p className={cx('channel_type')}>Канал связи</p>
		<p className={cx('funcs')}>Действие</p>
	</div>
)
export const TableRow = ({ data }) => {
	const {openHandler: openModalHandler} = useContext(ModalContext)
	const {initUpdate} = useContext(UpdateTableContext)
	
	const editHandler = (id) => {
		openModalHandler('edit', { id, title: 'Изменить правило рассылки', initUpdate })
	}
	const deleteHandler = (id) => {
		openModalHandler('access', { id, title: 'Вы хотите удалить эти данные?', initUpdate })
	}
	
	return (
		<div className={cx('table__row')}>
			<p className={cx('rule')}>
				{
					formingRuleTitle(
						{
							keyword: data.keyword,
							condition: data.condition,
							message_len: data.message_len
						}
					)
				}
			</p>
			<p className={cx('channel_type')}>{data.provider_channel.channel_type}</p>
			<div className={cx('funcs')}>
				<button onClick={() => editHandler(data.id)}>
					<Icon name='edit'/>
				</button>
				<button onClick={() => deleteHandler(data.id)}>
					<Icon name='delete'/>
				</button>
			</div>
		</div>
	)
}
