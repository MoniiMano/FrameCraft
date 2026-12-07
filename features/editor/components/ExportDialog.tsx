'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { useCanvasStore } from '@/store/useCanvasStore'
import { generateReactCode, generateHTMLCode } from '@/utils/codeGenerator'
import { useState } from 'react'
import { Copy, Download, Check, Code2, FileCode } from 'lucide-react'
import dynamic from 'next/dynamic'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

interface ExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ExportFormat = 'react' | 'html'

export function ExportDialog({ open, onOpenChange }: ExportDialogProps) {
  const { elements } = useCanvasStore()
  const [format, setFormat] = useState<ExportFormat>('react')
  const [copied, setCopied] = useState(false)
  
  const code = format === 'react' ? generateReactCode(elements) : generateHTMLCode(elements)
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  
  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = format === 'react' ? 'Component.tsx' : 'index.html'
    a.click()
    URL.revokeObjectURL(url)
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Code2 className="h-5 w-5" />
            Export Production Code
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Copy or download your {format === 'react' ? 'React + Tailwind' : 'HTML'} code
          </p>
        </DialogHeader>
        
        <div className="flex items-center gap-2 pb-3 border-b">
          <Button
            variant={format === 'react' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFormat('react')}
            className="gap-2"
          >
            <FileCode className="h-4 w-4" />
            React + Tailwind
          </Button>
          <Button
            variant={format === 'html' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFormat('html')}
            className="gap-2"
          >
            <FileCode className="h-4 w-4" />
            HTML + Tailwind CDN
          </Button>
          
          <div className="flex-1" />
          
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2 text-green-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy Code
              </>
            )}
          </Button>
          
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download File
          </Button>
        </div>
        
        {elements.length === 0 ? (
          <div className="flex-1 flex items-center justify-center border rounded-lg bg-muted/50">
            <div className="text-center space-y-2">
              <Code2 className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="font-semibold">No Elements</h3>
              <p className="text-sm text-muted-foreground">
                Add components to the canvas to generate code
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 border rounded-lg overflow-hidden">
              <MonacoEditor
                language={format === 'react' ? 'typescript' : 'html'}
                value={code}
                theme="vs-dark"
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  wordWrap: 'on',
                  folding: true,
                  renderLineHighlight: 'all',
                  padding: { top: 16 },
                }}
              />
            </div>
            
            <div className="text-xs text-muted-foreground pt-2 flex items-center gap-4">
              <span>✓ {elements.length} element{elements.length !== 1 ? 's' : ''} exported</span>
              <span>✓ Tailwind CSS classes included</span>
              <span>✓ Production-ready code</span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
