'use client'

import { useCanvasStore } from '@/store/useCanvasStore'
import { Eye, EyeOff, Lock, Unlock, Trash2, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export function LayersPanel() {
  const { 
    elements, 
    selectedIds, 
    selectElement, 
    updateElement, 
    deleteElement, 
    duplicateElement 
  } = useCanvasStore()
  
  if (elements.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-2 px-4">
          <div className="text-4xl">📐</div>
          <h3 className="font-semibold">No Layers</h3>
          <p className="text-sm text-muted-foreground">
            Add components to see them here
          </p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="p-2">
      <div className="space-y-1">
        {elements.map((element) => {
          const isSelected = selectedIds.includes(element.id)
          
          return (
            <div
              key={element.id}
              className={cn(
                'group flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors',
                isSelected ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
              )}
              onClick={() => selectElement(element.id)}
            >
              {/* Type icon */}
              <div className="w-8 h-8 rounded bg-muted flex items-center justify-center text-xs font-medium">
                {element.type.charAt(0).toUpperCase()}
              </div>
              
              {/* Name */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">
                  {element.type}
                </div>
                <div className="text-xs text-muted-foreground">
                  {element.width} × {element.height}
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation()
                    updateElement(element.id, { visible: !element.visible })
                  }}
                >
                  {element.visible ? (
                    <Eye className="h-3 w-3" />
                  ) : (
                    <EyeOff className="h-3 w-3" />
                  )}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation()
                    updateElement(element.id, { locked: !element.locked })
                  }}
                >
                  {element.locked ? (
                    <Lock className="h-3 w-3" />
                  ) : (
                    <Unlock className="h-3 w-3" />
                  )}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation()
                    duplicateElement(element.id)
                  }}
                >
                  <Copy className="h-3 w-3" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteElement(element.id)
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
