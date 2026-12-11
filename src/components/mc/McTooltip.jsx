import React, { useState } from 'react'

export default function McTooltip({
  children,
  title,
  subtitle,
  className = '',
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (title || subtitle) && (
        <div
          role="tooltip"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 w-max max-w-[240px] px-3 py-2 bg-[#100010]/95 text-[#FFFFFF] border-2 border-[#5000FF] shadow-[0_0_0_2px_#100010,4px_4px_0px_rgba(0,0,0,0.6)] rounded-none text-left"
        >
          {title && (
            <div className="font-pixel text-[11px] text-[#4AEDD9] leading-snug">
              {title}
            </div>
          )}
          {subtitle && (
            <div className="font-mono text-[10px] text-[#D8D8D8] mt-0.5 leading-snug">
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
