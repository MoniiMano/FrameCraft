'use client'

import { useCanvasStore, type CanvasElement } from '@/store/useCanvasStore'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Slider } from '@/components/ui/Slider'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'

interface StyleEditorProps {
  element: CanvasElement
}

export function StyleEditor({ element }: StyleEditorProps) {
  const { updateElement } = useCanvasStore()
  
  const updateStyle = (key: string, value: any) => {
    updateElement(element.id, {
      styles: {
        ...element.styles,
        [key]: value,
      },
    })
  }
  
  const updateProp = (key: string, value: any) => {
    updateElement(element.id, {
      props: {
        ...element.props,
        [key]: value,
      },
    })
  }
  
  return (
    <div className="p-4">
      <Accordion type="multiple" defaultValue={['layout', 'typography', 'spacing', 'appearance']}>
        {/* Content */}
        {(element.props.text !== undefined || element.props.placeholder !== undefined) && (
          <AccordionItem value="content">
            <AccordionTrigger className="text-sm font-semibold">
              Content
            </AccordionTrigger>
            <AccordionContent className="space-y-3 pt-2">
              {element.props.text !== undefined && (
                <div className="space-y-2">
                  <Label>Text</Label>
                  <Input
                    value={element.props.text || ''}
                    onChange={(e) => updateProp('text', e.target.value)}
                  />
                </div>
              )}
              
              {element.props.placeholder !== undefined && (
                <div className="space-y-2">
                  <Label>Placeholder</Label>
                  <Input
                    value={element.props.placeholder || ''}
                    onChange={(e) => updateProp('placeholder', e.target.value)}
                  />
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        )}
        
        {/* Layout */}
        <AccordionItem value="layout">
          <AccordionTrigger className="text-sm font-semibold">
            Layout
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label>Width</Label>
                <Input
                  type="number"
                  value={element.width}
                  onChange={(e) => updateElement(element.id, { width: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Height</Label>
                <Input
                  type="number"
                  value={element.height}
                  onChange={(e) => updateElement(element.id, { height: Number(e.target.value) })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label>X</Label>
                <Input
                  type="number"
                  value={element.x}
                  onChange={(e) => updateElement(element.id, { x: Number(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Y</Label>
                <Input
                  type="number"
                  value={element.y}
                  onChange={(e) => updateElement(element.id, { y: Number(e.target.value) })}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Rotation: {element.rotation}°</Label>
              <Slider
                value={[element.rotation]}
                onValueChange={([value]) => updateElement(element.id, { rotation: value })}
                min={0}
                max={360}
                step={1}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Display</Label>
              <select
                value={element.styles.display || 'block'}
                onChange={(e) => updateStyle('display', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="block">Block</option>
                <option value="flex">Flex</option>
                <option value="inline-flex">Inline Flex</option>
                <option value="grid">Grid</option>
                <option value="inline">Inline</option>
              </select>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        {/* Typography */}
        <AccordionItem value="typography">
          <AccordionTrigger className="text-sm font-semibold">
            Typography
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            <div className="space-y-2">
              <Label>Font Size</Label>
              <select
                value={element.styles.fontSize || 'base'}
                onChange={(e) => updateStyle('fontSize', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="xs">Extra Small</option>
                <option value="sm">Small</option>
                <option value="base">Base</option>
                <option value="lg">Large</option>
                <option value="xl">Extra Large</option>
                <option value="2xl">2XL</option>
                <option value="3xl">3XL</option>
                <option value="4xl">4XL</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Font Weight</Label>
              <select
                value={element.styles.fontWeight || 'normal'}
                onChange={(e) => updateStyle('fontWeight', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="light">Light</option>
                <option value="normal">Normal</option>
                <option value="medium">Medium</option>
                <option value="semibold">Semibold</option>
                <option value="bold">Bold</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Text Align</Label>
              <select
                value={element.styles.textAlign || 'left'}
                onChange={(e) => updateStyle('textAlign', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
                <option value="justify">Justify</option>
              </select>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        {/* Spacing */}
        <AccordionItem value="spacing">
          <AccordionTrigger className="text-sm font-semibold">
            Spacing
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            <div className="space-y-2">
              <Label>Padding</Label>
              <select
                value={element.styles.padding || '0'}
                onChange={(e) => updateStyle('padding', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {[0, 1, 2, 3, 4, 5, 6, 8, 10, 12].map((size) => (
                  <option key={size} value={size}>{size * 4}px</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Margin</Label>
              <select
                value={element.styles.margin || '0'}
                onChange={(e) => updateStyle('margin', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {[0, 1, 2, 3, 4, 5, 6, 8, 10, 12].map((size) => (
                  <option key={size} value={size}>{size * 4}px</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Gap</Label>
              <select
                value={element.styles.gap || '0'}
                onChange={(e) => updateStyle('gap', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {[0, 1, 2, 3, 4, 5, 6, 8, 10, 12].map((size) => (
                  <option key={size} value={size}>{size * 4}px</option>
                ))}
              </select>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        {/* Appearance */}
        <AccordionItem value="appearance">
          <AccordionTrigger className="text-sm font-semibold">
            Appearance
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            <div className="space-y-2">
              <Label>Background</Label>
              <select
                value={element.styles.backgroundColor || 'transparent'}
                onChange={(e) => updateStyle('backgroundColor', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="transparent">Transparent</option>
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="accent">Accent</option>
                <option value="muted">Muted</option>
                <option value="card">Card</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Border Radius</Label>
              <select
                value={element.styles.borderRadius || 'none'}
                onChange={(e) => updateStyle('borderRadius', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="none">None</option>
                <option value="sm">Small</option>
                <option value="md">Medium</option>
                <option value="lg">Large</option>
                <option value="xl">Extra Large</option>
                <option value="full">Full</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Shadow</Label>
              <select
                value={element.styles.shadow || 'none'}
                onChange={(e) => updateStyle('shadow', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="none">None</option>
                <option value="sm">Small</option>
                <option value="md">Medium</option>
                <option value="lg">Large</option>
                <option value="xl">Extra Large</option>
                <option value="2xl">2XL</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Opacity: {Math.round((element.styles.opacity || 100) * 100)}%</Label>
              <Slider
                value={[element.styles.opacity || 100]}
                onValueChange={([value]) => updateStyle('opacity', value)}
                min={0}
                max={100}
                step={1}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
