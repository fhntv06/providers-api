import { useRef,Children } from 'react'
import classNames from 'classnames/bind'

import styles from './DraggableContainer.module.scss'

const cx = classNames.bind(styles)

export const DraggableContainer = ({ children }) => {
    const wrapperRef = useRef(null)

    const dragStartHandle = (e) => {
        e.currentTarget.style.opacity = '0.4';

        // глобальный параметр на window
        window.dragSrcEl = e.currentTarget;

        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);

        console.log('handleDragStart')
    }
    console.log({
        wrapperRef: wrapperRef.current,
        children
    })

    const dragEndHandle = (e) => {
        e.currentTarget.style.opacity = '1';

        // items.forEach((item) => item.classList.remove(cx('over')))

        console.log('handleDragEnd')
    }

    const dragOverHandle = (e) => {
        e.preventDefault();

        console.log('handleDragOver')
    }

    const dragEnterHandle = (e) => {
        e.currentTarget.classList.add(cx('over'));

        console.log('handleDragEnter')
    }
    const dragLeaveHandle = (e) => {
        e.currentTarget.classList.remove(cx('over'));

        console.log('handleDragLeave')
    }
    const dropHandle = (e) => {
        e.stopPropagation();

        if (window.dragSrcEl !== e.currentTarget) {
            window.dragSrcEl.innerHTML = e.currentTarget.innerHTML;
            e.currentTarget.innerHTML = e.dataTransfer.getData('text/html');
        }

        console.log('handleDrop')
    }
    const onMouseDownHandle = (e) => {
        e.currentTarget.classList.add(cx('event-none'))

        e.currentTarget.dispatchEvent(new Event("dragstart"))
    }
    const onMouseUpHandle = (e) => {
        e.preventDefault()
        e.currentTarget.classList.remove(cx('event-none'));
    }

    return(
        <div ref={wrapperRef} className={cx('wrapper')}>
            {Children.map(children, (child) => (
                <div
                    className={cx('item')}
                    onMouseDown={onMouseDownHandle}
                    onMouseUp={onMouseUpHandle}
                    onDragStart={dragStartHandle}
                    onDragEnter={dragEnterHandle}
                    onDragOver={dragOverHandle}
                    onDragLeave={dragLeaveHandle}
                    onDragEnd={dragEndHandle}
                    onDrop={dropHandle}
                >
                    {child}
                </div>
            ))}
        </div>
    )
}