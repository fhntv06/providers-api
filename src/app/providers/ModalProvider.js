import React from 'react'
import { useModal } from '../../hooks'
import { ModalContext } from '../contexts'
import { Modal } from '../../components'

import { AccessModal, RuleModal } from '../../components/Modal/variants'

export const ModalProvider = ({ children }) => {
  const { typeModal, isOpen, openHandler, closeHandler, toggleHandler } = useModal()

  return (
    <ModalContext.Provider value={{ isOpen, openHandler, closeHandler, toggleHandler }}>
      {children}
      <Modal isOpen={isOpen} typeModal={typeModal} closeHandler={closeHandler}>
        {typeModal === 'rule' && <RuleModal closeModalHandler={closeHandler} />}
        {typeModal === 'access' && <AccessModal closeModalHandler={closeHandler} />}
      </Modal>
    </ModalContext.Provider>
  )
}
