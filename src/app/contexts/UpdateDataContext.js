import { createContext } from 'react'

export const UpdateDataContext = createContext({
  isUpdate: false,
  isLoading: false,
  initUpdate: () => {},
})
