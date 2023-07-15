import React from 'react'

export default function button(
    {children, onClick, className, type, disabled, style}
) {
  return (
    <button
        onClick={onClick}
        className={className}
        type={type}
        disabled={disabled}
        style={style}
    >
        {children}
    </button>
  )
}
