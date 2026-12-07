'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { 
  Layers, Box, Image, FileCode, History, Settings, Search,
  RectangleHorizontal, Square, Type, Heading, TextCursor, 
  MenuSquare, Layout, User, Tag
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { COMPONENT_LIBRARY } from '@/types/components'
import { useCanvasStore } from '@/store/useCanvasStore'
import { ComponentLibrary } from './ComponentLibrary'
import { LayersPanel } from './LayersPanel'

type Tab = 'components' | 'layers' | 'assets' | 'templates' | 'history' | 'settings'

export function LeftSidebar() {
  const [activeTab, setActiveTab] = useState<Tab>('components')
  const [searchQuery, setSearchQuery] = useState('')
  
  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'components', label: 'Components', icon: Box },
    { id: 'layers', label: 'Layers', icon: Layers },
    { id: 'assets', label: 'Assets', icon: Image },
    { id: 'templates', label: 'Templates', icon: FileCode },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]
  
  const renderTabContent = () => {
    switch (activeTab) {
      case 'components':
        return <ComponentLibrary searchQuery={searchQuery} />
      case 'layers':
        return <LayersPanel />
      case 'assets':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2 px-4">
              <Image className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="font-semibold">No Assets</h3>
              <p className="text-sm text-muted-foreground">
                Upload images and files to use in your design
              </p>
              <Button size="sm">Upload Assets</Button>
            </div>
          </div>
        )
      case 'templates':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2 px-4">
              <FileCode className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="font-semibold">No Templates</h3>
              <p className="text-sm text-muted-foreground">
                Save your designs as templates for reuse
              </p>
              <Button size="sm">Create Template</Button>
            </div>
          </div>
        )
      case 'history':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2 px-4">
              <History className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="font-semibold">History</h3>
              <p className="text-sm text-muted-foreground">
                Your change history will appear here
              </p>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="p-4 space-y-4">
            <h3 className="font-semibold">Settings</h3>
            <div className="space-y-2">
              <label className="text-sm">Project Name</label>
              <Input placeholder="Untitled Project" />
            </div>
            <div className="space-y-2">
              <label className="text-sm">Default Unit</label>
              <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>Pixels</option>
                <option>Rem</option>
                <option>Em</option>
              </select>
            </div>
          </div>
        )
      default:
        return null
    }
  }
  
  return (
    <div className="h-full flex flex-col bg-background border-r border-border">
      {/* Tabs */}
      <div className="flex border-b border-border overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap',
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden xl:inline">{tab.label}</span>
            </button>
          )
        })}
      </div>
      
      {/* Search */}
      {(activeTab === 'components' || activeTab === 'templates') && (
        <div className="p-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
      )}
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {renderTabContent()}
      </div>
    </div>
  )
}
