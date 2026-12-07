'use client'

import { useCanvasStore } from '@/store/useCanvasStore'
import { StyleEditor } from './StyleEditor'
import { AnimationEditor } from './AnimationEditor'
import { Wand2 } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/utils/cn'

type Tab = 'styles' | 'animations'

export function RightSidebar() {
  const { elements, selectedIds } = useCanvasStore()
  const [activeTab, setActiveTab] = useState<Tab>('styles')
  
  const selectedElement = elements.find(el => el.id === selectedIds[0])
  
  if (!selectedElement) {
    return (
      <div className="h-full flex flex-col bg-background border-l border-border">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h2 className="text-sm font-semibold">Properties</h2>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-2 px-4">
            <Wand2 className="h-12 w-12 mx-auto text-muted-foreground" />
            <h3 className="font-semibold">No Selection</h3>
            <p className="text-sm text-muted-foreground">
              Select an element to edit its properties
            </p>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="h-full flex flex-col bg-background border-l border-border">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div>
          <h2 className="text-sm font-semibold">Properties</h2>
          <p className="text-xs text-muted-foreground">{selectedElement.type}</p>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('styles')}
          className={cn(
            'flex-1 px-4 py-2 text-sm font-medium transition-colors',
            activeTab === 'styles'
              ? 'text-primary border-b-2 border-primary'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          Styles
        </button>
        <button
          onClick={() => setActiveTab('animations')}
          className={cn(
            'flex-1 px-4 py-2 text-sm font-medium transition-colors',
            activeTab === 'animations'
              ? 'text-primary border-b-2 border-primary'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          Animations
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'styles' && <StyleEditor element={selectedElement} />}
        {activeTab === 'animations' && <AnimationEditor element={selectedElement} />}
      </div>
    </div>
  )
}
