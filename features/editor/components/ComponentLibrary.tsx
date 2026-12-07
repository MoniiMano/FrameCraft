'use client'

import { COMPONENT_LIBRARY } from '@/types/components'
import { useCanvasStore } from '@/store/useCanvasStore'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import * as Icons from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'

interface ComponentLibraryProps {
  searchQuery: string
}

function DraggableComponent({ component }: { component: any }) {
  const { addElement } = useCanvasStore()
  const IconComponent = (Icons as any)[component.icon] || Icons.Box
  
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `component-${component.id}`,
    data: {
      component,
    },
  })
  
  const handleAddComponent = () => {
    const newElement = {
      id: `element-${Date.now()}`,
      type: component.id,
      x: 100,
      y: 100,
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
  
  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleAddComponent}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'group relative cursor-grab active:cursor-grabbing',
        'rounded-lg border-2 border-border bg-card',
        'p-3 transition-all',
        'hover:border-primary hover:shadow-md',
        isDragging && 'opacity-50'
      )}
    >
      <div className="flex flex-col items-center gap-2">
        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <IconComponent className="h-5 w-5 text-primary" />
        </div>
        <span className="text-xs font-medium text-center">
          {component.name}
        </span>
      </div>
      
      {/* Preview on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded shadow-lg">
          Drag or click
        </div>
      </div>
    </motion.div>
  )
}

export function ComponentLibrary({ searchQuery }: ComponentLibraryProps) {
  
  const filteredComponents = COMPONENT_LIBRARY.filter(component =>
    component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    component.category.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const categories = Array.from(new Set(filteredComponents.map(c => c.category)))
  
  return (
    <div className="p-3 space-y-6">
      {categories.map((category) => {
        const categoryComponents = filteredComponents.filter(c => c.category === category)
        
        return (
          <div key={category}>
            <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">
              {category}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {categoryComponents.map((component) => (
                <DraggableComponent key={component.id} component={component} />
              ))}
            </div>
          </div>
        )
      })}
      
      {filteredComponents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-sm text-muted-foreground">
            No components found
          </p>
        </div>
      )}
    </div>
  )
}
