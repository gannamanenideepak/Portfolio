import React from 'react'

const VARIANTS = {
  inventory:
    'bg-[#C6C6C6] text-[#1E1E1E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#FFFFFF,inset_-3px_-3px_0px_#555555,4px_4px_0px_rgba(0,0,0,0.45)]',
  plank:
    'bg-[#D4B483] text-[#1E1E1E] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#ECD3A9,inset_-3px_-3px_0px_#8A673B,4px_4px_0px_rgba(0,0,0,0.45)]',
  stone:
    'bg-[#8B8B8B] text-[#FFFFFF] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#B5B5B5,inset_-3px_-3px_0px_#4A4A4A,4px_4px_0px_rgba(0,0,0,0.45)]',
  deepslate:
    'bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#141414] shadow-[inset_3px_3px_0px_#4C4C58,inset_-3px_-3px_0px_#141414,4px_4px_0px_rgba(0,0,0,0.5)]',
  legendary:
    'bg-[#1B1726] text-[#F5F5F5] border-[3px] border-[#FCEE4B] shadow-[inset_3px_3px_0px_#443266,inset_-3px_-3px_0px_#0F0B17,4px_4px_0px_rgba(0,0,0,0.55)]',
  redstone:
    'bg-[#2A1B1D] text-[#F5F5F5] border-[3px] border-[#E53935] shadow-[inset_3px_3px_0px_#572B2E,inset_-3px_-3px_0px_#140A0B,4px_4px_0px_rgba(0,0,0,0.5)]',
}

export default function McPanel({
  children,
  variant = 'inventory',
  className = '',
  hoverLift = false,
  ...props
}) {
  return (
    <div
      className={`rounded-none ${VARIANTS[variant] || VARIANTS.inventory} ${
        hoverLift ? 'transition-transform duration-150 hover:-translate-y-1' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
