'use client'

import { useEffect, useState } from 'react'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/Command'
import { useCanvasStore } from '@/store/useCanvasStore'
import { COMPONENT_LIBRARY } from '@/types/components'
import { Box, Plus, Trash2, Copy, Grid, Eye, EyeOff } from 'lucide-react'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { addElement, toggleGrid, toggleSnap, toggleRulers, elements, selectedIds, deleteElement, duplicateElement } = useCanvasStore()
  
  const handleAddComponent = (component: any) => {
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
    onOpenChange(false)
  }
  
  const handleAction = (action: string) => {
    switch (action) {
      case 'toggle-grid':
        toggleGrid()
        break
      case 'toggle-snap':
        toggleSnap()
        break
      case 'toggle-rulers':
        toggleRulers()
        break
      case 'delete':
        if (selectedIds.length > 0) {
          selectedIds.forEach(id => deleteElement(id))
        }
        break
      case 'duplicate':
        if (selectedIds.length > 0) {
          duplicateElement(selectedIds[0])
        }
        break
    }
    onOpenChange(false)
  }
  
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Add Components">
          {COMPONENT_LIBRARY.map((component) => (
            <CommandItem
              key={component.id}
              onSelect={() => handleAddComponent(component)}
            >
              <Plus className="mr-2 h-4 w-4" />
              <span>Add {component.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => handleAction('toggle-grid')}>
            <Grid className="mr-2 h-4 w-4" />
            <span>Toggle Grid</span>
          </CommandItem>
          
          <CommandItem onSelect={() => handleAction('toggle-snap')}>
            <Box className="mr-2 h-4 w-4" />
            <span>Toggle Snap</span>
          </CommandItem>
          
          <CommandItem onSelect={() => handleAction('toggle-rulers')}>
            <Eye className="mr-2 h-4 w-4" />
            <span>Toggle Rulers</span>
          </CommandItem>
          
          {selectedIds.length > 0 && (
            <>
              <CommandItem onSelect={() => handleAction('duplicate')}>
                <Copy className="mr-2 h-4 w-4" />
                <span>Duplicate Selected</span>
              </CommandItem>
              
              <CommandItem onSelect={() => handleAction('delete')}>
                <Trash2 className="mr-2 h-4 w-4" />
                <span>Delete Selected</span>
              </CommandItem>
            </>
          )}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
