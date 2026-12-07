'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog'
import { useTheme, type Theme } from '@/providers/ThemeProvider'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

interface ThemeSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const themes: { id: Theme; name: string; description: string; colors: string[] }[] = [
  { 
    id: 'light', 
    name: 'Light', 
    description: 'Clean and bright',
    colors: ['#ffffff', '#f1f5f9', '#0f172a']
  },
  { 
    id: 'dark', 
    name: 'Dark', 
    description: 'Easy on the eyes',
    colors: ['#020617', '#1e293b', '#f1f5f9']
  },
  { 
    id: 'glass', 
    name: 'Glass', 
    description: 'Translucent elegance',
    colors: ['#ffffff', '#f8fafc', '#0f172a']
  },
  { 
    id: 'midnight', 
    name: 'Midnight', 
    description: 'Deep purple night',
    colors: ['#0f0a1e', '#7c3aed', '#f3e8ff']
  },
  { 
    id: 'aurora', 
    name: 'Aurora', 
    description: 'Northern lights',
    colors: ['#2d3748', '#48bb78', '#9f7aea']
  },
  { 
    id: 'cyber', 
    name: 'Cyber', 
    description: 'Neon futuristic',
    colors: ['#001a1a', '#00ffff', '#ff00ff']
  },
  { 
    id: 'sunset', 
    name: 'Sunset', 
    description: 'Warm and vibrant',
    colors: ['#fff7ed', '#fb923c', '#f43f5e']
  },
  { 
    id: 'ocean', 
    name: 'Ocean', 
    description: 'Calm and serene',
    colors: ['#f0f9ff', '#0ea5e9', '#06b6d4']
  },
]

export function ThemeSelector({ open, onOpenChange }: ThemeSelectorProps) {
  const { theme: currentTheme, setTheme } = useTheme()
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Choose Theme</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-4 py-4">
          {themes.map((theme) => (
            <motion.button
              key={theme.id}
              onClick={() => {
                setTheme(theme.id)
                onOpenChange(false)
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'relative p-4 rounded-lg border-2 transition-all text-left',
                currentTheme === theme.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              )}
            >
              {/* Color preview */}
              <div className="flex gap-2 mb-3">
                {theme.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-md"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              
              {/* Theme info */}
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{theme.name}</h3>
                  {currentTheme === theme.id && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {theme.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
