import React, { useEffect, useState } from 'react'
import { UpdateTableContext } from '../contexts'
import { useUpdateDataApp } from '../../hooks'
import { TableContext } from '../../components'

export const UpdateTableProvider = () => {
  const { updateRulesByAccount } = useUpdateDataApp()
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdate, setIsUpdate] = useState(false)

  const initUpdate = () => {
    setIsUpdate(true)
  }
  
  useEffect(() => {
    if (isUpdate) {
      setIsLoading(true)
      
      updateRulesByAccount()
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
    <UpdateTableContext.Provider value={{ isLoading, initUpdate }}>
      <TableContext />
    </UpdateTableContext.Provider>
  )
}
