'use client'

import { Button } from '@/components/ui/Button'
import { useCanvasStore } from '@/store/useCanvasStore'
import { useTheme } from '@/providers/ThemeProvider'
import { 
  Save, Undo, Redo, Play, Code, Share2, 
  ZoomIn, ZoomOut, Palette, Monitor, Tablet, Smartphone, Keyboard
} from 'lucide-react'
import { useState } from 'react'
import { ThemeSelector } from './ThemeSelector'
import { ExportDialog } from './ExportDialog'

interface ToolbarProps {
  onShowShortcuts?: () => void
}

export function Toolbar({ onShowShortcuts }: ToolbarProps) {
  const { canvasState, setZoom, undo, redo, history, deviceMode, setDeviceMode } = useCanvasStore()
  const { theme } = useTheme()
  const [showThemeSelector, setShowThemeSelector] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  
  const handleZoomIn = () => {
    setZoom(canvasState.zoom + 0.1)
  }
  
  const handleZoomOut = () => {
    setZoom(canvasState.zoom - 0.1)
  }
  
  const canUndo = history.past.length > 0
  const canRedo = history.future.length > 0

  return (
    <>
      <div className="h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">F</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold">FrameCraft</h1>
              <p className="text-xs text-muted-foreground">Untitled Project</p>
            </div>
          </div>
        </div>
        
        {/* Center */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo}
            className="h-9 w-9"
          >
            <Undo className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo}
            className="h-9 w-9"
          >
            <Redo className="h-4 w-4" />
          </Button>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <div className="flex items-center gap-1 bg-muted rounded-md p-1">
            <Button
              variant={deviceMode === 'desktop' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setDeviceMode('desktop')}
              className="h-7 w-7"
            >
              <Monitor className="h-4 w-4" />
            </Button>
            <Button
              variant={deviceMode === 'tablet' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setDeviceMode('tablet')}
              className="h-7 w-7"
            >
              <Tablet className="h-4 w-4" />
            </Button>
            <Button
              variant={deviceMode === 'mobile' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setDeviceMode('mobile')}
              className="h-7 w-7"
            >
              <Smartphone className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-muted">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomOut}
              className="h-6 w-6"
            >
              <ZoomOut className="h-3 w-3" />
            </Button>
            <span className="text-xs font-medium min-w-[3rem] text-center">
              {Math.round(canvasState.zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomIn}
              className="h-6 w-6"
            >
              <ZoomIn className="h-3 w-3" />
            </Button>
          </div>
        </div>
        
        {/* Right */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-9"
            onClick={onShowShortcuts}
            aria-label="Show keyboard shortcuts"
          >
            <Keyboard className="h-4 w-4 mr-2" />
            Shortcuts
          </Button>
          
          <Button variant="ghost" size="sm" className="h-9">
            <Play className="h-4 w-4 mr-2" />
            Preview
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-9"
            onClick={() => setShowExportDialog(true)}
          >
            <Code className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button variant="ghost" size="sm" className="h-9">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-9 w-9"
            onClick={() => setShowThemeSelector(true)}
          >
            <Palette className="h-4 w-4" />
          </Button>
          
          <Button variant="default" size="sm" className="h-9">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </div>
      
      <ThemeSelector open={showThemeSelector} onOpenChange={setShowThemeSelector} />
      <ExportDialog open={showExportDialog} onOpenChange={setShowExportDialog} />
    </>
  )
}
