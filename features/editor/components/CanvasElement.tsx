'use client'

import { useCanvasStore, type CanvasElement as CanvasElementType } from '@/store/useCanvasStore'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { useState, useRef, useEffect, memo } from 'react'

interface CanvasElementProps {
  element: CanvasElementType
  isSelected: boolean
}

export const CanvasElement = memo(function CanvasElement({ element, isSelected }: CanvasElementProps) {
  const { updateElement, selectElement, setHoveredId, hoveredId } = useCanvasStore()
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const elementRef = useRef<HTMLDivElement>(null)
  
  const isHovered = hoveredId === element.id
  
  if (!element.visible) return null
  
  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!isSelected) {
      selectElement(element.id, e.ctrlKey || e.metaKey)
    }
    
    if (!element.locked) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - element.x,
        y: e.clientY - element.y,
      })
    }
  }
  
  const handleResizeStart = (e: React.MouseEvent, handle: string) => {
    e.stopPropagation()
    setIsResizing(true)
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: element.width,
      height: element.height,
    })
  }
  
  useEffect(() => {
    if (!isDragging && !isResizing) return
    
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragStart.x
        const newY = e.clientY - dragStart.y
        
        updateElement(element.id, { x: newX, y: newY })
      }
      
      if (isResizing) {
        const deltaX = e.clientX - resizeStart.x
        const deltaY = e.clientY - resizeStart.y
        
        updateElement(element.id, {
          width: Math.max(20, resizeStart.width + deltaX),
          height: Math.max(20, resizeStart.height + deltaY),
        })
      }
    }
    
    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, isResizing, dragStart, resizeStart, element.id, updateElement])
  
  const renderContent = () => {
    const { type, props, styles } = element
    
    const baseClasses = cn(
      'w-full h-full transition-all',
      styles.backgroundColor && `bg-${styles.backgroundColor}`,
      styles.color && `text-${styles.color}`,
      styles.borderRadius && `rounded-${styles.borderRadius}`,
      styles.shadow && `shadow-${styles.shadow}`,
      styles.fontSize && `text-${styles.fontSize}`,
      styles.fontWeight && `font-${styles.fontWeight}`,
      styles.padding && `p-${styles.padding}`,
      styles.display && styles.display,
      styles.alignItems && `items-${styles.alignItems}`,
      styles.justifyContent && `justify-${styles.justifyContent}`,
      styles.borderWidth && `border-${styles.borderWidth}`,
      styles.borderColor && `border-${styles.borderColor}`,
    )
    
    switch (type) {
      case 'button':
        return (
          <button className={baseClasses}>
            {props.text || 'Button'}
          </button>
        )
      
      case 'text':
        return (
          <p className={baseClasses}>
            {props.text || 'Text'}
          </p>
        )
      
      case 'heading':
        return (
          <h2 className={baseClasses}>
            {props.text || 'Heading'}
          </h2>
        )
      
      case 'input':
        return (
          <input 
            type={props.type || 'text'}
            placeholder={props.placeholder}
            className={baseClasses}
            disabled
          />
        )
      
      case 'card':
      case 'container':
      case 'navbar':
      case 'hero':
        return (
          <div className={baseClasses}>
            {props.text || ''}
          </div>
        )
      
      case 'avatar':
        return (
          <div className={cn(baseClasses, 'rounded-full')}>
            <div className="w-full h-full flex items-center justify-center text-primary-foreground">
              A
            </div>
          </div>
        )
      
      case 'badge':
        return (
          <div className={baseClasses}>
            {props.text || 'Badge'}
          </div>
        )
      
      default:
        return (
          <div className={baseClasses}>
            {props.text || type}
          </div>
        )
    }
  }
  
  return (
    <motion.div
      ref={elementRef}
      className={cn(
        'absolute select-none',
        isDragging && 'cursor-grabbing',
        !element.locked && 'cursor-grab'
      )}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        zIndex: isSelected ? 1000 : 1,
      }}
      onMouseDown={handleMouseDown}
      onMouseEnter={() => setHoveredId(element.id)}
      onMouseLeave={() => setHoveredId(null)}
      animate={{
        scale: isSelected || isHovered ? 1 : 1,
      }}
      transition={{ duration: 0.15 }}
    >
      {/* Element content */}
      {renderContent()}
      
      {/* Selection outline */}
      {(isSelected || isHovered) && (
        <div className={cn(
          'absolute inset-0 pointer-events-none',
          isSelected ? 'border-2 border-primary' : 'border border-primary/50'
        )}>
          {/* Corner handles for resizing */}
          {isSelected && !element.locked && (
            <>
              <div
                className="absolute -right-1 -bottom-1 w-3 h-3 bg-primary border border-background rounded-sm cursor-nwse-resize pointer-events-auto"
                onMouseDown={(e) => handleResizeStart(e, 'se')}
              />
              <div
                className="absolute -right-1 -top-1 w-3 h-3 bg-primary border border-background rounded-sm cursor-nesw-resize pointer-events-auto"
                onMouseDown={(e) => handleResizeStart(e, 'ne')}
              />
              <div
                className="absolute -left-1 -top-1 w-3 h-3 bg-primary border border-background rounded-sm cursor-nwse-resize pointer-events-auto"
                onMouseDown={(e) => handleResizeStart(e, 'nw')}
              />
              <div
                className="absolute -left-1 -bottom-1 w-3 h-3 bg-primary border border-background rounded-sm cursor-nesw-resize pointer-events-auto"
                onMouseDown={(e) => handleResizeStart(e, 'sw')}
              />
            </>
          )}
        </div>
      )}
      
      {/* Label */}
      {(isSelected || isHovered) && (
        <div className="absolute -top-6 left-0 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-t">
          {element.type}
        </div>
      )}
    </motion.div>
  )
})

