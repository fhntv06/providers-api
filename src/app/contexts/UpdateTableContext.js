import { createContext } from 'react'

export const UpdateTableContext = createContext({
  isLoading: true,
  initUpdate: () => {},
})
