import React from 'react'
import { soundManager } from '../../utils/soundEffects'

const VARIANTS = {
  stone:
    'bg-[#C6C6C6] text-[#1E1E1E] hover:bg-[#D6D6D6] border-[#1E1E1E] shadow-[inset_2px_2px_0px_#FFFFFF,inset_-2px_-2px_0px_#555555,2px_2px_0px_rgba(0,0,0,0.45)]',
  emerald:
    'bg-[#5D9B3B] text-[#FFFFFF] hover:bg-[#6CB344] border-[#1E1E1E] shadow-[inset_2px_2px_0px_#9CE36E,inset_-2px_-2px_0px_#335E1C,2px_2px_0px_rgba(0,0,0,0.45)]',
  dark:
    'bg-[#373737] text-[#F5F5F5] hover:bg-[#494949] border-[#141414] shadow-[inset_2px_2px_0px_#686868,inset_-2px_-2px_0px_#1E1E1E,2px_2px_0px_rgba(0,0,0,0.5)]',
  gold:
    'bg-[#FCEE4B] text-[#1E1E1E] hover:bg-[#FFF67A] border-[#1E1E1E] shadow-[inset_2px_2px_0px_#FFFFFF,inset_-2px_-2px_0px_#B59412,2px_2px_0px_rgba(0,0,0,0.45)]',
  plank:
    'bg-[#B8945F] text-[#1E1E1E] hover:bg-[#C9A36B] border-[#3F2D17] shadow-[inset_2px_2px_0px_#E2C596,inset_-2px_-2px_0px_#6E512B,2px_2px_0px_rgba(0,0,0,0.45)]',
}

export default function McButton({
  children,
  variant = 'stone',
  href,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2 font-pixel text-xs sm:text-sm tracking-tight border-2 rounded-none px-4 py-2.5 min-h-[44px] transition-transform duration-75 active:translate-y-[2px] active:shadow-none cursor-pointer select-none ${
    VARIANTS[variant] || VARIANTS.stone
  } ${className}`

  const handleClick = (e) => {
    soundManager.playClick()
    if (onClick) onClick(e)
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={baseClasses}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      className={baseClasses}
      {...props}
    >
      {children}
    </button>
  )
}
