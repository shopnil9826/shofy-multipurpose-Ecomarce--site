

import Link from 'next/link'

import { twMerge } from 'tailwind-merge'
interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}
const Button = ({ children, className ,href,onClick}: ButtonProps) => {
  return (
    <> 
    {href?  <Link  href={href} className= {twMerge('bg-blue-500/80 text-white py-2 px-6 hover:bg-blue-500 cursor-pointer duration-200',className)}>
      {children}
    </Link>:
     <button
    onClick={onClick} className= {twMerge('bg-white-500/80 text-white py-2 px-6 hover:bg-blue-500 cursor-pointer duration-200',className)}>
      {children}
    </button> }
    
    
    
    </>   
  )
}

export default Button