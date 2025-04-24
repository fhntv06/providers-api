import React, { useEffect, useState } from 'react'
import { UpdateDataContext } from '../contexts'
import { useUpdateDataApp } from '../../hooks'

export const UpdateDataProvider = ({ children }) => {
  const { updateAllHandler } = useUpdateDataApp()
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdate, setIsUpdate] = useState(false)

  const initUpdate = () => {
    console.log('UpdateDataProvider initUpdate')
    setIsUpdate(true)
  }
  
  useEffect(() => {
    if (isUpdate) {
      setIsLoading(true)
      
      updateAllHandler()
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
    <UpdateDataContext.Provider value={{ isUpdate, isLoading, initUpdate }}>
      {children}
    </UpdateDataContext.Provider>
  )
}
