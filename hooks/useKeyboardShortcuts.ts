import { useEffect } from 'react'

export interface KeyboardShortcut {
  key: string
  ctrlKey?: boolean
  shiftKey?: boolean
  altKey?: boolean
  callback: () => void
  description: string
}

export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[]) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const ctrlMatch = shortcut.ctrlKey === undefined || shortcut.ctrlKey === (e.ctrlKey || e.metaKey)
        const shiftMatch = shortcut.shiftKey === undefined || shortcut.shiftKey === e.shiftKey
        const altMatch = shortcut.altKey === undefined || shortcut.altKey === e.altKey
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase()
        
        if (ctrlMatch && shiftMatch && altMatch && keyMatch) {
          e.preventDefault()
          shortcut.callback()
        }
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shortcuts])
}

export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  { key: 'k', ctrlKey: true, callback: () => {}, description: 'Open Command Palette' },
  { key: 'z', ctrlKey: true, callback: () => {}, description: 'Undo' },
  { key: 'z', ctrlKey: true, shiftKey: true, callback: () => {}, description: 'Redo' },
  { key: 'd', ctrlKey: true, callback: () => {}, description: 'Duplicate' },
  { key: 'a', ctrlKey: true, callback: () => {}, description: 'Select All' },
  { key: 's', ctrlKey: true, callback: () => {}, description: 'Save' },
  { key: 'Delete', callback: () => {}, description: 'Delete Selected' },
  { key: 'Backspace', callback: () => {}, description: 'Delete Selected' },
  { key: 'Escape', callback: () => {}, description: 'Clear Selection' },
]
