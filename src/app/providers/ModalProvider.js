import React from 'react'
import { useModal } from '../../hooks'
import { ModalContext } from '../contexts'
import { Modal } from '../../components'

import { AccessModal, RuleModal, EditModal } from '../../components/Modal/variants'

export const ModalProvider = ({ children }) => {
  const { settings, typeModal, isOpen, openHandler, closeHandler, toggleHandler } = useModal()

  return (
    <ModalContext.Provider value={{ isOpen, openHandler, closeHandler, toggleHandler }}>
      {children}
      <Modal isOpen={isOpen} typeModal={typeModal} closeHandler={closeHandler}>
        {typeModal === 'rule' && <RuleModal settings={settings} closeModalHandler={closeHandler} />}
        {typeModal === 'access' && <AccessModal settings={settings} closeModalHandler={closeHandler} />}
        {typeModal === 'edit' && <EditModal settings={settings} closeModalHandler={closeHandler} />}
      </Modal>
    </ModalContext.Provider>
  )
}
