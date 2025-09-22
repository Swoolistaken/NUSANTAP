import React from 'react'

function Card({ children, className }) {
  return (
    <div
      className={` ${className} flex flex-col   border-[#DBDFD0] border-[1.5px] rounded-[12px] border-[1.5px] w-[362px] h-[362px] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
