import { createContext } from 'react'

export const UpdateDataContext = createContext({
  isLoading: false,
  initUpdate: () => {},
})
