'use client'

import { useCanvasStore } from '@/store/useCanvasStore'
import { useRef, useState, useEffect } from 'react'
import { CanvasElement } from './CanvasElement'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { DndContext, DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core'

export function Canvas() {
  const { 
    elements, 
    canvasState, 
    setPan, 
    selectElement, 
    clearSelection,
    selectedIds,
    deviceMode,
    addElement,
  } = useCanvasStore()
  
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [activeId, setActiveId] = useState<string | null>(null)
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )
  
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    // Check if dropping a new component from library
    if (active.data.current?.component) {
      const component = active.data.current.component
      const canvasRect = canvasRef.current?.getBoundingClientRect()
      
      if (canvasRect && event.delta) {
        const x = (event.activatorEvent as PointerEvent).clientX - canvasRect.left - canvasState.panX
        const y = (event.activatorEvent as PointerEvent).clientY - canvasRect.top - canvasState.panY
        
        const newElement = {
          id: `element-${Date.now()}`,
          type: component.id,
          x: x / canvasState.zoom,
          y: y / canvasState.zoom,
          width: component.defaultProps.width,
          height: component.defaultProps.height,
          rotation: 0,
          styles: component.defaultProps.styles,
          props: component.defaultProps.props,
          locked: false,
          visible: true,
        }
        
        addElement(newElement)
      }
    }
    
    setActiveId(null)
  }
  
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && (e.target as HTMLElement).dataset.panning)) {
      // Middle mouse or space + left mouse for panning
      setIsPanning(true)
      setPanStart({ x: e.clientX - canvasState.panX, y: e.clientY - canvasState.panY })
    } else if (e.target === canvasRef.current) {
      // Click on empty canvas
      clearSelection()
    }
  }
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan(
        e.clientX - panStart.x,
        e.clientY - panStart.y
      )
    }
  }
  
  const handleMouseUp = () => {
    setIsPanning(false)
  }
  
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      // Zoom with Ctrl/Cmd + scroll
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.05 : 0.05
      useCanvasStore.getState().setZoom(canvasState.zoom + delta)
    }
  }
  
  const getDeviceWidth = () => {
    switch (deviceMode) {
      case 'mobile': return 375
      case 'tablet': return 768
      case 'desktop': return 1440
      default: return 1440
    }
  }
  
  const getDeviceHeight = () => {
    switch (deviceMode) {
      case 'mobile': return 667
      case 'tablet': return 1024
      case 'desktop': return 900
      default: return 900
    }
  }
  
  const deviceWidth = getDeviceWidth()
  const deviceHeight = getDeviceHeight()

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div 
        ref={canvasRef}
        className={cn(
          'relative w-full h-full overflow-hidden bg-muted/20',
          canvasState.gridEnabled && 'canvas-grid',
          isPanning && 'cursor-grabbing'
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        data-panning={isPanning}
      >
      {/* Rulers */}
      {canvasState.rulersEnabled && (
        <>
          <div className="absolute top-0 left-0 right-0 h-8 bg-background border-b border-border flex items-center px-2 text-xs text-muted-foreground">
            <span>Ruler (Top)</span>
          </div>
          <div className="absolute top-8 left-0 bottom-0 w-8 bg-background border-r border-border flex items-center justify-center text-xs text-muted-foreground">
            <span className="transform -rotate-90">Ruler</span>
          </div>
        </>
      )}
      
      {/* Canvas viewport */}
      <motion.div
        className="absolute"
        style={{
          transform: `translate(${canvasState.panX}px, ${canvasState.panY}px) scale(${canvasState.zoom})`,
          transformOrigin: 'top left',
          left: canvasState.rulersEnabled ? 32 : 0,
          top: canvasState.rulersEnabled ? 32 : 0,
        }}
      >
        {/* Device frame */}
        <div 
          className="relative bg-background shadow-2xl border border-border rounded-lg overflow-hidden transition-all duration-300"
          style={{
            width: deviceWidth,
            height: deviceHeight,
          }}
        >
          {/* Device label */}
          <div className="absolute top-2 right-2 z-10 px-2 py-1 bg-background/80 backdrop-blur-sm border border-border rounded text-xs font-medium">
            {deviceMode.charAt(0).toUpperCase() + deviceMode.slice(1)} - {deviceWidth}×{deviceHeight}
          </div>
          
          {/* Canvas elements */}
          <div className="relative w-full h-full">
            {elements.map((element) => (
              <CanvasElement 
                key={element.id} 
                element={element}
                isSelected={selectedIds.includes(element.id)}
              />
            ))}
          
            {/* Empty state */}
            {elements.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <div className="text-4xl">🎨</div>
                  <h3 className="text-lg font-semibold text-foreground">Start Creating</h3>
                  <p className="text-sm text-muted-foreground">
                    Drag components from the left sidebar
                  </p>
                  <p className="text-xs text-muted-foreground">
                    or press <kbd className="px-2 py-1 bg-muted rounded">Ctrl+K</kbd> to open command palette
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
    </DndContext>
  )
}
