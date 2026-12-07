'use client'

import { useEffect, useRef, useState } from 'react'
import { Skeleton } from './Skeleton'

interface LazyLoadProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  threshold?: number
}

export function LazyLoad({ children, fallback, threshold = 0.1 }: LazyLoadProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    
    if (ref.current) {
      observer.observe(ref.current)
    }
    
    return () => observer.disconnect()
  }, [threshold])
  
  return (
    <div ref={ref}>
      {isVisible ? children : (fallback || <Skeleton className="h-full w-full" />)}
    </div>
  )
}
