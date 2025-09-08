"use client"

import type { ReactNode } from "react"

interface GlowingCardProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}

export function GlowingCard({ children, className = "", style }: GlowingCardProps) {
  return (
    <div className={`glowing-card ${className}`} style={style}>
      <span className="glowing-card-inner" />
      <div className="glowing-card-content">{children}</div>
    </div>
  )
}
