import React from 'react'

export default function McBar({
  segments = 10,
  filled = 8,
  color = '#17DD62',
  bgColor = '#1E1E24',
  height = 'h-2.5',
  className = '',
}) {
  return (
    <div
      className={`w-full flex gap-[2px] p-[2px] bg-[#141414] border border-[#373737] rounded-none ${className}`}
      role="progressbar"
      aria-valuenow={filled}
      aria-valuemin={0}
      aria-valuemax={segments}
    >
      {Array.from({ length: segments }).map((_, i) => (
        <div
          key={i}
          className={`flex-1 ${height} transition-colors duration-200`}
          style={{
            backgroundColor: i < filled ? color : bgColor,
            boxShadow:
              i < filled
                ? 'inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -2px 0 rgba(0,0,0,0.3)'
                : 'none',
          }}
        />
      ))}
    </div>
  )
}
