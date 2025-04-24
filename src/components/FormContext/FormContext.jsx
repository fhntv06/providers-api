import { useContext, useEffect } from 'react'
import classNames from 'classnames/bind'

import { UpdateFormContext } from '../../app/contexts'

import { Form } from './Form'
import { LoaderSpinner } from '../'

import styles from './FormContext.module.scss'

const cx = classNames.bind(styles)

export const FormContext = () => {
	const { isLoading, initUpdate } = useContext(UpdateFormContext)
	
	useEffect(() => { initUpdate() }, [])
	
	return (
		<div className={cx('form')}>
			{isLoading ? <LoaderSpinner /> : <Form />}
		</div>
	)
}
