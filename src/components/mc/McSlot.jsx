import React from 'react'
import { soundManager } from '../../utils/soundEffects'

export default function McSlot({
  children,
  href,
  onClick,
  active = false,
  className = '',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center gap-1.5 rounded-none border-2 font-mono text-xs transition-colors select-none ${
    active
      ? 'bg-[#5D9B3B] text-[#FFFFFF] border-[#FCEE4B] shadow-[inset_2px_2px_0px_#3A6621,inset_-2px_-2px_0px_#8BD462]'
      : 'bg-[#8B8B8B] text-[#FFFFFF] border-[#373737] hover:bg-[#9E9E9E] shadow-[inset_2px_2px_0px_#373737,inset_-2px_-2px_0px_#D8D8D8]'
  } ${className}`

  const handleClick = (e) => {
    soundManager.playClick()
    if (onClick) onClick(e)
  }

  if (href) {
    return (
      <a href={href} onClick={handleClick} className={baseClasses} {...props}>
        {children}
      </a>
    )
  }

  if (onClick) {
    return (
      <button type="button" onClick={handleClick} className={baseClasses} {...props}>
        {children}
      </button>
    )
  }

  return (
    <div className={baseClasses} {...props}>
      {children}
    </div>
  )
}
