import { useState, Children } from 'react'
import classNames from 'classnames/bind'

import styles from './DraggableList.module.scss'

const cx = classNames.bind(styles)

export const DraggableList = ({ data, setData, children }) => {
  const [draggedElement, setDraggedElement] = useState(null)
  
  const [dragStartItemIndex, setDragStartItemIndex] = useState(-1)
  const [dragEnterItemIndex, setDragEnterItemIndex] = useState(-1)
  const [dragOverItemIndex, setDragOverItemIndex] = useState(-1)
  
  const onDragStart = (event, index) => {
    console.log('onDragStart')
    const element = event.target
    
    event.dataTransfer.setDragImage(element, event.target.offsetWidth / 2, event.target.offsetHeight / 2)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/html', element)

    setDraggedElement(data[index])
    setDragStartItemIndex(index)
  }
  const onDragOverHandler = (index) => {
    console.log('onDragOverHandler')
    setDragOverItemIndex(index)
  }
  const onDragEnterHandler = (event, index) => {
    console.log('onDragEnterHandler')
    setDragEnterItemIndex(index)
    
    if (dragStartItemIndex === index) return
    
    const filteredItems = data.filter(item => item !== draggedElement)
    
    filteredItems.splice(index, 0, draggedElement)
    
    setData(filteredItems)
  }
  const handleDragLeave = (e) => {
    console.log('handleDragLeave')
    setDragEnterItemIndex(-1)
  }
  const onDragEndHandler = (event) => {
    console.log('onDragEndHandler')
    event.preventDefault()
    setDragStartItemIndex(-1)
    setDragOverItemIndex(-1)
    setDragEnterItemIndex(-1)
  }
  const onMouseUpHandler = (event) => {
    console.log('onMouseUpHandler')
    event.preventDefault()
    setDragStartItemIndex(-1)
    setDragOverItemIndex(-1)
    setDragEnterItemIndex(-1)
  }

  console.log({
    dragStartItemIndex,
    dragEnterItemIndex,
    dragOverItemIndex
  })
  
  return (
    <>
      {Children.map(children, (child, index) => (
        <div
          key={index}
          draggable={true}
          onDragOver={() => onDragOverHandler(index)}
          onDragStart={(event) => onDragStart(event, index)}
          onDragEnter={(event) => onDragEnterHandler(event, index)}
          onDragLeave={handleDragLeave}
          onDragEnd={onDragEndHandler}
          onDrop={onDragEndHandler}
          onMouseUp={onMouseUpHandler}
          className={cx(
            'wrapper',
            {
              'start-drag': dragStartItemIndex === index,
              'enter-drag': dragEnterItemIndex === index,
              'over-drag': dragOverItemIndex === index
            }
          )}
        >
          {child}
        </div>
      ))}
    </>
  )
}
