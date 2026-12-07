'use client'

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/ResizablePanels'
import { LeftSidebar } from './LeftSidebar'
import { RightSidebar } from './RightSidebar'
import { Toolbar } from './Toolbar'
import { Canvas } from './Canvas'
import { CommandPalette } from './CommandPalette'
import { KeyboardShortcutsDialog } from './KeyboardShortcutsDialog'
import { useEffect, useState } from 'react'
import { useCanvasStore } from '@/store/useCanvasStore'

export function EditorLayout() {
  const [commandOpen, setCommandOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const { 
    undo, 
    redo, 
    deleteElement, 
    duplicateElement, 
    selectedIds,
    elements,
    clearSelection,
  } = useCanvasStore()
  
  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command Palette - Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen(true)
      }
      
      // Keyboard Shortcuts - ?
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        setShortcutsOpen(true)
      }
      
      // Undo - Cmd/Ctrl + Z
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
      }
      
      // Redo - Cmd/Ctrl + Shift + Z
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'z') {
        e.preventDefault()
        redo()
      }
      
      // Delete - Delete or Backspace
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds.length > 0) {
        e.preventDefault()
        selectedIds.forEach(id => deleteElement(id))
      }
      
      // Duplicate - Cmd/Ctrl + D
      if ((e.metaKey || e.ctrlKey) && e.key === 'd' && selectedIds.length > 0) {
        e.preventDefault()
        duplicateElement(selectedIds[0])
      }
      
      // Select All - Cmd/Ctrl + A
      if ((e.metaKey || e.ctrlKey) && e.key === 'a') {
        e.preventDefault()
        const allIds = elements.map(el => el.id)
        useCanvasStore.setState({ selectedIds: allIds })
      }
      
      // Clear Selection - Escape
      if (e.key === 'Escape') {
        e.preventDefault()
        clearSelection()
        setCommandOpen(false)
        setShortcutsOpen(false)
      }
      
      // Save - Cmd/Ctrl + S (prevent default browser save)
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault()
        // TODO: Implement save functionality
        console.log('Save triggered')
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo, deleteElement, duplicateElement, selectedIds, elements, clearSelection])

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-background"
      role="application"
      aria-label="FrameCraft Visual UI Builder"
    >
      {/* Skip to main content for screen readers */}
      <a 
        href="#main-canvas" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-primary focus:text-primary-foreground"
      >
        Skip to canvas
      </a>
      
      {/* Toolbar */}
      <Toolbar onShowShortcuts={() => setShortcutsOpen(true)} />
      
      {/* Main Layout */}
      <div className="h-[calc(100vh-64px)]">
        <ResizablePanelGroup direction="horizontal">
          {/* Left Sidebar */}
          <ResizablePanel 
            defaultSize={20} 
            minSize={15} 
            maxSize={30}
            aria-label="Components and layers panel"
          >
            <LeftSidebar />
          </ResizablePanel>
          
          <ResizableHandle aria-label="Resize left panel" />
          
          {/* Canvas */}
          <ResizablePanel 
            defaultSize={60} 
            minSize={40}
            id="main-canvas"
            aria-label="Design canvas"
          >
            <Canvas />
          </ResizablePanel>
          
          <ResizableHandle aria-label="Resize right panel" />
          
          {/* Right Sidebar */}
          <ResizablePanel 
            defaultSize={20} 
            minSize={15} 
            maxSize={30}
            aria-label="Properties panel"
          >
            <RightSidebar />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      
      {/* Command Palette */}
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      
      {/* Keyboard Shortcuts Dialog */}
      <KeyboardShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
      
      {/* Announce changes for screen readers */}
      <div 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
        className="sr-only"
      >
        {selectedIds.length > 0 && `${selectedIds.length} element${selectedIds.length > 1 ? 's' : ''} selected`}
      </div>
    </div>
  )
}
