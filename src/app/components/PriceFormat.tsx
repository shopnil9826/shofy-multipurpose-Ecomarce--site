import React from 'react'
import { twMerge } from 'tailwind-merge';

const PriceFormat = ({ amount,className }: { amount: number; className?: string }) => {
    const formattedPrice=new Number(amount).toLocaleString('en-US',{
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    });
return (
  <span className={twMerge("font-medium", className)}>{formattedPrice}</span>
)
}

export default PriceFormat