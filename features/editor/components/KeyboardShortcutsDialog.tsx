'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog'

interface KeyboardShortcutsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const shortcuts = [
  { keys: ['Ctrl', 'K'], description: 'Open Command Palette' },
  { keys: ['Ctrl', 'Z'], description: 'Undo' },
  { keys: ['Ctrl', 'Shift', 'Z'], description: 'Redo' },
  { keys: ['Ctrl', 'D'], description: 'Duplicate Selected' },
  { keys: ['Ctrl', 'A'], description: 'Select All' },
  { keys: ['Ctrl', 'S'], description: 'Save Project' },
  { keys: ['Delete'], description: 'Delete Selected' },
  { keys: ['Backspace'], description: 'Delete Selected' },
  { keys: ['Escape'], description: 'Clear Selection' },
  { keys: ['Ctrl', 'Scroll'], description: 'Zoom In/Out' },
  { keys: ['Space', 'Drag'], description: 'Pan Canvas' },
  { keys: ['?'], description: 'Show Keyboard Shortcuts' },
]

export function KeyboardShortcutsDialog({ open, onOpenChange }: KeyboardShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                {shortcut.description}
              </span>
              <div className="flex items-center gap-1">
                {shortcut.keys.map((key, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <kbd className="px-2 py-1 text-xs font-mono bg-muted border border-border rounded">
                      {key}
                    </kbd>
                    {i < shortcut.keys.length - 1 && (
                      <span className="text-xs text-muted-foreground">+</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-xs text-muted-foreground text-center pt-4 border-t">
          Press <kbd className="px-2 py-1 bg-muted border border-border rounded">?</kbd> anytime to view shortcuts
        </div>
      </DialogContent>
    </Dialog>
  )
}
