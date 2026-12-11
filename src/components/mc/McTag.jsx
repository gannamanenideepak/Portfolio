import React from 'react'

const RARITY = {
  common: 'bg-[#C6C6C6] text-[#1E1E1E] border-[#373737]',
  uncommon: 'bg-[#5D9B3B] text-[#FFFFFF] border-[#2C4E19]',
  rare: 'bg-[#4AEDD9] text-[#102424] border-[#1A6B63]',
  epic: 'bg-[#8A4FFF] text-[#FFFFFF] border-[#3B177E]',
  legendary: 'bg-[#FCEE4B] text-[#1E1E1E] border-[#8A6D0B]',
  redstone: 'bg-[#E53935] text-[#FFFFFF] border-[#6E1210]',
  dark: 'bg-[#373737] text-[#F5F5F5] border-[#141414]',
}

export default function McTag({
  children,
  rarity = 'common',
  className = '',
  ...props
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-none border-2 font-mono text-[11px] font-semibold shadow-[inset_1px_1px_0px_rgba(255,255,255,0.35),inset_-1px_-1px_0px_rgba(0,0,0,0.35)] ${
        RARITY[rarity] || RARITY.common
      } ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
