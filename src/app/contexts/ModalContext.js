import { createContext } from 'react'

export const ModalContext = createContext({
  isOpen: false,
  openHandler: () => {},
  closeHandler: () => {},
  toggleHandler: () => {},
});
