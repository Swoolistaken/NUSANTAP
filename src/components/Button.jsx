import React from 'react'

function Button({ children, className }) {
  return (
    <button className={`border-2 rounded-4xl  font-DMsansBold ${className}`}>
      {children}
    </button>
  )
}

export default Button