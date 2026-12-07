'use client'

import { useCanvasStore, type CanvasElement } from '@/store/useCanvasStore'
import { Label } from '@/components/ui/Label'
import { Slider } from '@/components/ui/Slider'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'

interface AnimationEditorProps {
  element: CanvasElement
}

export function AnimationEditor({ element }: AnimationEditorProps) {
  const { updateElement } = useCanvasStore()
  
  const updateAnimation = (key: string, value: any) => {
    updateElement(element.id, {
      styles: {
        ...element.styles,
        animations: {
          ...element.styles.animations,
          [key]: value,
        },
      },
    })
  }
  
  const animations = element.styles.animations || {}
  
  return (
    <Accordion type="multiple" defaultValue={['hover', 'transition']}>
      {/* Hover Effects */}
      <AccordionItem value="hover">
        <AccordionTrigger className="text-sm font-semibold">
          Hover Effects
        </AccordionTrigger>
        <AccordionContent className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <Label>Scale on Hover</Label>
            <input
              type="checkbox"
              checked={animations.hoverScale || false}
              onChange={(e) => updateAnimation('hoverScale', e.target.checked)}
              className="w-4 h-4"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Shadow on Hover</Label>
            <input
              type="checkbox"
              checked={animations.hoverShadow || false}
              onChange={(e) => updateAnimation('hoverShadow', e.target.checked)}
              className="w-4 h-4"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Lift on Hover</Label>
            <input
              type="checkbox"
              checked={animations.hoverLift || false}
              onChange={(e) => updateAnimation('hoverLift', e.target.checked)}
              className="w-4 h-4"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Glow on Hover</Label>
            <input
              type="checkbox"
              checked={animations.hoverGlow || false}
              onChange={(e) => updateAnimation('hoverGlow', e.target.checked)}
              className="w-4 h-4"
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      
      {/* Transitions */}
      <AccordionItem value="transition">
        <AccordionTrigger className="text-sm font-semibold">
          Transitions
        </AccordionTrigger>
        <AccordionContent className="space-y-3 pt-2">
          <div className="space-y-2">
            <Label>Duration: {animations.duration || 200}ms</Label>
            <Slider
              value={[animations.duration || 200]}
              onValueChange={([value]) => updateAnimation('duration', value)}
              min={0}
              max={1000}
              step={50}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Easing</Label>
            <select
              value={animations.easing || 'ease'}
              onChange={(e) => updateAnimation('easing', e.target.value)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="linear">Linear</option>
              <option value="ease">Ease</option>
              <option value="ease-in">Ease In</option>
              <option value="ease-out">Ease Out</option>
              <option value="ease-in-out">Ease In Out</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <Label>Delay: {animations.delay || 0}ms</Label>
            <Slider
              value={[animations.delay || 0]}
              onValueChange={([value]) => updateAnimation('delay', value)}
              min={0}
              max={1000}
              step={50}
            />
          </div>
        </AccordionContent>
      </AccordionItem>
      
      {/* Entrance Animation */}
      <AccordionItem value="entrance">
        <AccordionTrigger className="text-sm font-semibold">
          Entrance Animation
        </AccordionTrigger>
        <AccordionContent className="space-y-3 pt-2">
          <div className="space-y-2">
            <Label>Animation Type</Label>
            <select
              value={animations.entrance || 'none'}
              onChange={(e) => updateAnimation('entrance', e.target.value)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="none">None</option>
              <option value="fade">Fade In</option>
              <option value="slide-up">Slide Up</option>
              <option value="slide-down">Slide Down</option>
              <option value="slide-left">Slide Left</option>
              <option value="slide-right">Slide Right</option>
              <option value="zoom">Zoom In</option>
              <option value="bounce">Bounce</option>
            </select>
          </div>
        </AccordionContent>
      </AccordionItem>
      
      {/* Scroll Animation */}
      <AccordionItem value="scroll">
        <AccordionTrigger className="text-sm font-semibold">
          Scroll Animation
        </AccordionTrigger>
        <AccordionContent className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <Label>Animate on Scroll</Label>
            <input
              type="checkbox"
              checked={animations.scrollAnimation || false}
              onChange={(e) => updateAnimation('scrollAnimation', e.target.checked)}
              className="w-4 h-4"
            />
          </div>
          
          {animations.scrollAnimation && (
            <div className="space-y-2">
              <Label>Animation Type</Label>
              <select
                value={animations.scrollType || 'fade'}
                onChange={(e) => updateAnimation('scrollType', e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="fade">Fade</option>
                <option value="slide">Slide</option>
                <option value="scale">Scale</option>
                <option value="rotate">Rotate</option>
              </select>
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
