export interface ComponentDefinition {
  id: string
  name: string
  category: 'layout' | 'typography' | 'forms' | 'display' | 'navigation' | 'feedback'
  icon: string
  defaultProps: {
    width: number
    height: number
    styles: Record<string, any>
    props: Record<string, any>
  }
  preview: string
}

export const COMPONENT_LIBRARY: ComponentDefinition[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'forms',
    icon: 'RectangleHorizontal',
    defaultProps: {
      width: 120,
      height: 40,
      styles: {
        backgroundColor: 'primary',
        color: 'primary-foreground',
        borderRadius: 'md',
        padding: '4',
        fontSize: 'sm',
        fontWeight: 'medium',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        hoverScale: true,
      },
      props: {
        text: 'Button',
        variant: 'default',
      },
    },
    preview: 'Button',
  },
  {
    id: 'card',
    name: 'Card',
    category: 'display',
    icon: 'Square',
    defaultProps: {
      width: 300,
      height: 200,
      styles: {
        backgroundColor: 'card',
        borderWidth: '1',
        borderColor: 'border',
        borderRadius: 'lg',
        padding: '6',
        shadow: 'md',
      },
      props: {},
    },
    preview: 'Card',
  },
  {
    id: 'text',
    name: 'Text',
    category: 'typography',
    icon: 'Type',
    defaultProps: {
      width: 200,
      height: 30,
      styles: {
        fontSize: 'base',
        color: 'foreground',
      },
      props: {
        text: 'Text content',
      },
    },
    preview: 'Text',
  },
  {
    id: 'heading',
    name: 'Heading',
    category: 'typography',
    icon: 'Heading',
    defaultProps: {
      width: 300,
      height: 50,
      styles: {
        fontSize: '3xl',
        fontWeight: 'bold',
        color: 'foreground',
      },
      props: {
        text: 'Heading',
        level: 'h2',
      },
    },
    preview: 'Heading',
  },
  {
    id: 'input',
    name: 'Input',
    category: 'forms',
    icon: 'TextCursor',
    defaultProps: {
      width: 250,
      height: 40,
      styles: {
        backgroundColor: 'background',
        borderWidth: '1',
        borderColor: 'input',
        borderRadius: 'md',
        padding: '2',
        fontSize: 'sm',
      },
      props: {
        placeholder: 'Enter text...',
        type: 'text',
      },
    },
    preview: 'Input',
  },
  {
    id: 'container',
    name: 'Container',
    category: 'layout',
    icon: 'Box',
    defaultProps: {
      width: 400,
      height: 300,
      styles: {
        display: 'flex',
        flexDirection: 'col',
        gap: '4',
        padding: '4',
      },
      props: {},
    },
    preview: 'Container',
  },
  {
    id: 'navbar',
    name: 'Navbar',
    category: 'navigation',
    icon: 'MenuSquare',
    defaultProps: {
      width: 800,
      height: 64,
      styles: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'between',
        padding: '4',
        backgroundColor: 'background',
        borderWidth: '0',
        borderColor: 'border',
        borderBottom: '1',
      },
      props: {},
    },
    preview: 'Navbar',
  },
  {
    id: 'hero',
    name: 'Hero',
    category: 'layout',
    icon: 'Layout',
    defaultProps: {
      width: 800,
      height: 400,
      styles: {
        display: 'flex',
        flexDirection: 'col',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12',
        backgroundColor: 'secondary',
        gap: '4',
      },
      props: {},
    },
    preview: 'Hero',
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'display',
    icon: 'User',
    defaultProps: {
      width: 64,
      height: 64,
      styles: {
        borderRadius: 'full',
        backgroundColor: 'primary',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      props: {},
    },
    preview: 'Avatar',
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'display',
    icon: 'Tag',
    defaultProps: {
      width: 80,
      height: 24,
      styles: {
        backgroundColor: 'secondary',
        color: 'secondary-foreground',
        borderRadius: 'full',
        padding: '2',
        fontSize: 'xs',
        fontWeight: 'medium',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      props: {
        text: 'Badge',
      },
    },
    preview: 'Badge',
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'feedback',
    icon: 'AlertCircle',
    defaultProps: {
      width: 400,
      height: 80,
      styles: {
        backgroundColor: 'accent',
        borderWidth: '1',
        borderColor: 'border',
        borderRadius: 'lg',
        padding: '4',
        display: 'flex',
        gap: '3',
        alignItems: 'start',
      },
      props: {
        text: 'This is an alert message',
        title: 'Alert',
      },
    },
    preview: 'Alert',
  },
  {
    id: 'divider',
    name: 'Divider',
    category: 'layout',
    icon: 'Minus',
    defaultProps: {
      width: 400,
      height: 1,
      styles: {
        backgroundColor: 'border',
      },
      props: {},
    },
    preview: 'Divider',
  },
  {
    id: 'image',
    name: 'Image',
    category: 'display',
    icon: 'Image',
    defaultProps: {
      width: 400,
      height: 300,
      styles: {
        backgroundColor: 'muted',
        borderRadius: 'lg',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      props: {
        alt: 'Image',
      },
    },
    preview: 'Image',
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'forms',
    icon: 'CheckSquare',
    defaultProps: {
      width: 200,
      height: 24,
      styles: {
        display: 'flex',
        alignItems: 'center',
        gap: '2',
      },
      props: {
        label: 'Checkbox label',
      },
    },
    preview: 'Checkbox',
  },
  {
    id: 'link',
    name: 'Link',
    category: 'typography',
    icon: 'Link',
    defaultProps: {
      width: 150,
      height: 30,
      styles: {
        color: 'primary',
        fontSize: 'base',
        textDecoration: 'underline',
      },
      props: {
        text: 'Link text',
        href: '#',
      },
    },
    preview: 'Link',
  },
  {
    id: 'footer',
    name: 'Footer',
    category: 'navigation',
    icon: 'PanelBottom',
    defaultProps: {
      width: 800,
      height: 200,
      styles: {
        display: 'flex',
        flexDirection: 'col',
        gap: '4',
        padding: '8',
        backgroundColor: 'muted',
        borderWidth: '0',
        borderColor: 'border',
        borderTop: '1',
      },
      props: {},
    },
    preview: 'Footer',
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    category: 'navigation',
    icon: 'PanelLeft',
    defaultProps: {
      width: 250,
      height: 600,
      styles: {
        display: 'flex',
        flexDirection: 'col',
        gap: '2',
        padding: '4',
        backgroundColor: 'card',
        borderWidth: '1',
        borderColor: 'border',
        borderRadius: 'lg',
      },
      props: {},
    },
    preview: 'Sidebar',
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'navigation',
    icon: 'Tabs',
    defaultProps: {
      width: 400,
      height: 40,
      styles: {
        display: 'flex',
        gap: '2',
        padding: '2',
        backgroundColor: 'muted',
        borderRadius: 'lg',
      },
      props: {},
    },
    preview: 'Tabs',
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'feedback',
    icon: 'Square',
    defaultProps: {
      width: 500,
      height: 300,
      styles: {
        backgroundColor: 'card',
        borderWidth: '1',
        borderColor: 'border',
        borderRadius: 'lg',
        padding: '6',
        shadow: '2xl',
      },
      props: {
        title: 'Modal Title',
      },
    },
    preview: 'Modal',
  },
]
