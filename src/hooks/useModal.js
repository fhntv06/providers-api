import { useState } from 'react';

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typeModal, setTypeModal] = useState('rule');

  const openHandler = (type = 'rule') => {
    setIsOpen(true)
    setTypeModal(type)
  }

  const closeHandler = () => {
    setIsOpen(false)
    setTypeModal('rule')
  }

  const toggleHandler = (type = 'rule') => {
    setIsOpen(!isOpen)
    setTypeModal(typeModal ? 'rule' : type)
  }

  return {
    typeModal, isOpen, openHandler, closeHandler, toggleHandler
  }
}
