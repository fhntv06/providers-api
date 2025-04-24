import { useContext, useEffect } from 'react'
import classNames from 'classnames/bind'

import { Icon, LoaderSpinner, Notify } from '../'
import { ModalContext, UpdateTableContext } from '../../app/contexts'
import { TableBody, TableRowHeader } from './'

import styles from './TableContext.module.scss'

const cx = classNames.bind(styles)

export const TableContext = () => {
	const { openHandler: openModalHandler } = useContext(ModalContext)
	const { isLoading, initUpdate } = useContext(UpdateTableContext)
	
	const addRuleHandler = () => {
		openModalHandler('rule', { title: 'Новое правило рассылки', initUpdate })
	}
	
	useEffect(() => { initUpdate() }, [])
	
	return (
		<>
			{!isLoading && (
				<div className={cx('table__funcs')}>
					<Notify text='Правила рассылок'>
						<h4>Правила рассылок</h4>
					</Notify>
					<button className={cx('table__add-func')} onClick={addRuleHandler}>
						<h4>Добавить правило</h4>
						<Icon name='add' />
					</button>
				</div>
			)}
			<div className={cx('table')}>
				<div className={cx('table__header')}>
					<TableRowHeader />
				</div>
				<div className={cx('table__body')}>
					{isLoading ? <LoaderSpinner/> : <TableBody />}
				</div>
			</div>
		</>
	)
}
