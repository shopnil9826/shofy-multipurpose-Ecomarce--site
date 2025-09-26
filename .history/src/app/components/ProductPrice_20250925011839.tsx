
"use client"
import React, { useEffect, useState } from 'react'
type ProductType = {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    thumbnail: string;
    images: string[];
    quantity?:number
    
  };
  
import PriceFormat from './PriceFormat';
import { useSelector } from 'react-redux';
import { statetype } from './type';

const ProductPrice = ({product}: {product: ProductType}) => {
     const Cart= useSelector((state: statetype) => state?.shofy?.cart);
   const [existingProduct,setExistingProduct]=useState<ProductType|null>(null);

   useEffect(()=>{
      const availableProduct=Cart?.find((item)=>item?.id===product?.id);
      if (availableProduct) {
        setExistingProduct(availableProduct)
      }
   },[Cart,product])
   
      const regularPrice = product?.price;
  const discountedPrice = product?.price-product?.discountPercentage/100;
  return (
    <div className='flex items-center gap-2 '>
          <PriceFormat amount={existingProduct?discountedPrice* existingProduct?.quantity!:discountedPrice} 
          className='text-gray-500 line-through font-normal'/>
    <PriceFormat amount={existingProduct?regularPrice *existingProduct?.quantity !: regularPrice} className='font-semibold  text-sky-600'/>
 

    </div>
  )
}

export default ProductPrice