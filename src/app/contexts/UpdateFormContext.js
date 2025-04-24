import { createContext } from 'react'

export const UpdateFormContext = createContext({
  isLoading: true,
  initUpdate: () => {},
})
