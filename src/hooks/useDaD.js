import { useRef, useState } from 'react'

export const useDaD = ({ setItems }) => {
  const indexDraggedItem = useRef(null)
  const indexDragOverItem = useRef(null)
  const [indexStartItem, setDragStartItemIndex] = useState(-1)
  const [indexEnterItem, setDragEnterItemIndex] = useState(-1)
  
  const dragStartHandle = (index) => {
    document.body.style.overflow = 'hidden'
    
    indexDraggedItem.current = index
    setDragStartItemIndex(index)
  }
  const dragEnterHandle = (index) => {
    indexDragOverItem.current = index
    
    if (indexStartItem !== index) setDragEnterItemIndex(index)
  }
  const dragOverHandle = (event) => {
    event.preventDefault()
  }
  const dragEndHandle = () => {
    indexDraggedItem.current = -1
    indexDragOverItem.current = -1
    
    setDragStartItemIndex(-1)
    setDragEnterItemIndex(-1)
    
    document.body.style.overflow = ''
  }
  const touchMoveHandle = (e, index) => {
    indexDragOverItem.current = index
  }
  const dragDropHandle = () => {
    const
      { current: from } = indexDraggedItem,
      { current: to } = indexDragOverItem
    
    if (from === to) return
    
    setItems((prev) => {
      const updated = [...prev]
      const movedItem = updated.splice(from, 1)[0]
      
      updated.splice(to, 0, movedItem)
      
      return updated
    })
  }
  
  return {
    indexStartItem, indexEnterItem,
    dragStartHandle, dragEnterHandle, dragOverHandle, dragEndHandle, dragDropHandle, touchMoveHandle
  }
}
