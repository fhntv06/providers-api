import { useContext } from 'react'
import { useSelector } from 'react-redux'
import classNames from 'classnames/bind'

import { Icon, Notifi } from '../'
import { ModalContext } from '../../app/contexts'

import styles from './Table.module.scss'

const cx = classNames.bind(styles)

const formingRuleTitle = ({ keyword, condition, message_len }) => {
	let signCondition = ''
	
	switch (condition) {
		case 'Меньше или равно' :
			signCondition = '<='
			break
		case 'Больше или равно':
			signCondition = '>='
			break
		case 'Строго больше':
			signCondition = '>'
			break
		default:
			signCondition = '<'
			break
	}
	
	return (
		`Содержит сообщение "${keyword}" и Кол-во символов ${signCondition} ${message_len}`
	)
}

export const Table = ({ data, channels }) => {
	const { data: { json_settings: { Authorization } } } = useSelector((state) => state.accountData)
	const { openHandler: openModalHandler } = useContext(ModalContext)
	const addRuleHandler = () => {
		openModalHandler()
	}
	const editHandler = (id) => {
		openModalHandler('edit', { id, title: 'Изменить правило рассылки' })
	}
	const deleteHandler = (id) => {
		openModalHandler('access', { id, title: 'Вы хотите удалить эти данные?' })
	}

	return (
			<>
				<div className={cx('table__funcs')}>
					<Notifi text='Правила рассылок'>
						<h4>Правила рассылок</h4>
					</Notifi>
					<button className={cx('table__add-func')} onClick={addRuleHandler} disabled={Authorization}>
						<h4>Добавить правило</h4>
						<Icon name='add' />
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
						))}
					</div>
				</div>
			</>
	)
}
