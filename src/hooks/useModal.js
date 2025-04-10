import { useState } from 'react';

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typeModal, setTypeModal] = useState('rule');
  const [settings, setSettings] = useState({ title: 'Новое правило рассылки' })

  const openHandler = (type = 'rule', settings = { title: 'Новое правило рассылки' }) => {
    setIsOpen(true)
    setTypeModal(type)
    setSettings(settings)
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
    settings, typeModal, isOpen, openHandler, closeHandler, toggleHandler
  }
}
