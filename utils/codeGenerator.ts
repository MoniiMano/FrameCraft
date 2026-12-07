import { CanvasElement } from '@/store/useCanvasStore'

export function generateReactCode(elements: CanvasElement[]): string {
  const imports = `import React from 'react'\n\n`
  
  const componentCode = elements.map(element => {
    return generateElementCode(element, 2)
  }).join('\n\n')
  
  const component = `export default function Component() {
  return (
    <div className="min-h-screen p-8 bg-background">
${componentCode}
    </div>
  )
}`
  
  return imports + component
}

function generateElementCode(element: CanvasElement, indent: number): string {
  const indentation = '  '.repeat(indent)
  const styles = generateTailwindClasses(element)
  const tag = getHTMLTag(element.type)
  
  // Build inline styles for exact positioning
  const inlineStyles = `style={{ position: 'absolute', left: '${element.x}px', top: '${element.y}px' }}`
  
  const props = [
    `className="${styles}"`,
    inlineStyles,
  ].filter(Boolean).join(' ')
  
  const content = element.props.text || element.props.label || element.props.placeholder || ''
  
  if (element.children && element.children.length > 0) {
    return `${indentation}<${tag} ${props}>
${element.children.map(childId => {
      return `${indentation}  {/* Child ${childId} */}`
    }).join('\n')}
${indentation}</${tag}>`
  }
  
  if (content) {
    return `${indentation}<${tag} ${props}>\n${indentation}  ${content}\n${indentation}</${tag}>`
  }
  
  if (tag === 'input') {
    return `${indentation}<${tag} ${props} placeholder="${element.props.placeholder || ''}" />`
  }
  
  return `${indentation}<${tag} ${props} />`
}

function generateTailwindClasses(element: CanvasElement): string {
  const classes: string[] = []
  const { styles } = element
  
  // Position and sizing - use exact values
  classes.push(`w-[${element.width}px]`)
  classes.push(`h-[${element.height}px]`)
  
  // Layout
  if (styles.display === 'flex' || styles.display === 'inline-flex') {
    classes.push(styles.display)
    if (styles.flexDirection) classes.push(`flex-${styles.flexDirection}`)
    if (styles.alignItems) classes.push(`items-${styles.alignItems}`)
    if (styles.justifyContent) classes.push(`justify-${styles.justifyContent}`)
    if (styles.gap) classes.push(`gap-${styles.gap}`)
  } else if (styles.display) {
    classes.push(styles.display)
  }
  
  // Spacing
  if (styles.padding) classes.push(`p-${styles.padding}`)
  if (styles.margin) classes.push(`m-${styles.margin}`)
  
  // Typography
  if (styles.fontSize) classes.push(`text-${styles.fontSize}`)
  if (styles.fontWeight) classes.push(`font-${styles.fontWeight}`)
  if (styles.textAlign) classes.push(`text-${styles.textAlign}`)
  
  // Colors
  if (styles.color) {
    classes.push(`text-${styles.color}`)
  }
  if (styles.backgroundColor) {
    classes.push(`bg-${styles.backgroundColor}`)
  }
  
  // Border
  if (styles.borderWidth && styles.borderWidth !== '0') {
    classes.push(`border-${styles.borderWidth}`)
  }
  if (styles.borderColor) {
    classes.push(`border-${styles.borderColor}`)
  }
  if (styles.borderRadius && styles.borderRadius !== 'none') {
    classes.push(`rounded-${styles.borderRadius}`)
  }
  
  // Effects
  if (styles.shadow && styles.shadow !== 'none') {
    classes.push(`shadow-${styles.shadow}`)
  }
  if (styles.opacity && styles.opacity !== 100) {
    classes.push(`opacity-${styles.opacity}`)
  }
  
  // Transform
  if (element.rotation && element.rotation !== 0) {
    classes.push(`rotate-[${element.rotation}deg]`)
  }
  
  // Transitions
  classes.push('transition-all', 'duration-200')
  
  // Hover effects from animations
  const animations = styles.animations || {}
  if (animations.hoverScale) classes.push('hover:scale-105')
  if (animations.hoverShadow) classes.push('hover:shadow-lg')
  if (animations.hoverLift) classes.push('hover:-translate-y-1')
  if (animations.hoverGlow) classes.push('hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]')
  
  return classes.filter(Boolean).join(' ')
}

function getHTMLTag(type: string): string {
  const tagMap: Record<string, string> = {
    button: 'button',
    card: 'div',
    text: 'p',
    heading: 'h2',
    image: 'img',
    input: 'input',
    container: 'div',
    navbar: 'nav',
    footer: 'footer',
    hero: 'section',
  }
  
  return tagMap[type] || 'div'
}

export function generateHTMLCode(elements: CanvasElement[]): string {
  const html = elements.map(element => {
    return generateElementHTML(element, 2)
  }).join('\n\n')
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FrameCraft Export</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    /* Custom animations */
    .hover-lift:hover {
      transform: translateY(-4px);
    }
    .hover-glow:hover {
      box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
    }
  </style>
</head>
<body class="min-h-screen p-8 bg-gray-50">
  <div style="position: relative; width: 100%; min-height: 600px;">
${html}
  </div>
</body>
</html>`
}

function generateElementHTML(element: CanvasElement, indent: number): string {
  const indentation = '  '.repeat(indent)
  const styles = generateTailwindClasses(element)
  const tag = getHTMLTag(element.type)
  const content = element.props.text || element.props.label || ''
  
  // Inline styles for positioning
  const positionStyle = `position: absolute; left: ${element.x}px; top: ${element.y}px;`
  
  const attributes = [
    `class="${styles}"`,
    `style="${positionStyle}"`,
  ]
  
  if (tag === 'input') {
    attributes.push(`placeholder="${element.props.placeholder || ''}"`)
    return `${indentation}<${tag} ${attributes.join(' ')} />`
  }
  
  if (content) {
    return `${indentation}<${tag} ${attributes.join(' ')}>${content}</${tag}>`
  }
  
  return `${indentation}<${tag} ${attributes.join(' ')}></${tag}>`
}
