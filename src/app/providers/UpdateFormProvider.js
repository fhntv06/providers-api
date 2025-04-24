import React, { useEffect, useState } from 'react'
import { UpdateFormContext } from '../contexts'
import { useUpdateDataApp } from '../../hooks'

export const UpdateFormProvider = ({ children }) => {
  const { updateIntegration, updateProviders, updateChannelsByProvider } = useUpdateDataApp()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdate, setIsUpdate] = useState(false)

  const initUpdate = () => {
    setIsUpdate(true)
  }
  
  useEffect(() => {
    if (isUpdate) {
      setIsLoading(true)
      
      updateIntegration()
        .then(updateProviders)
        .then(updateChannelsByProvider)
        .then(() => {
          setIsLoading(false)
          setIsUpdate(false)
        })
        .catch((err) => {
          new Error('Error in get data handler: ' + err)
        })
    }
  }, [isUpdate])
  
  return (
    <UpdateFormContext.Provider value={{ isUpdate, isLoading, initUpdate }}>
      {children}
    </UpdateFormContext.Provider>
  )
}
