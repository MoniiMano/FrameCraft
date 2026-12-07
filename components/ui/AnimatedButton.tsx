'use client'

import { motion } from 'framer-motion'
import { Button, ButtonProps } from './Button'
import { useState } from 'react'

interface AnimatedButtonProps extends ButtonProps {
  magneticStrength?: number
  glowEffect?: boolean
}

export function AnimatedButton({ 
  children, 
  magneticStrength = 20, 
  glowEffect = false,
  ...props 
}: AnimatedButtonProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    setMousePosition({ 
      x: x * (magneticStrength / 100), 
      y: y * (magneticStrength / 100) 
    })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      className="relative inline-block"
      animate={{ x: mousePosition.x, y: mousePosition.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
    >
      {glowEffect && isHovered && (
        <motion.div
          className="absolute inset-0 -z-10 rounded-md bg-primary/20 blur-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.2 }}
          transition={{ duration: 0.3 }}
        />
      )}
      <Button
        {...props}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </Button>
    </motion.div>
  )
}
