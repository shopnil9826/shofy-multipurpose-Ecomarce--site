import React from 'react'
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
    [x: string]: unknown;
   

  };
  
import PriceFormat from './PriceFormat';

const ProductPrice = ({product}: {product: ProductType}) => {
      const regularPrice = product?.price;
  const discountedPrice = product?.price+product?.discountPercentage/100;
  return (
    <div className='flex items-center gap-2 '>
          <PriceFormat amount={discountedPrice } className='text-gray-500 line-through font-normal'/>
    <PriceFormat amount={regularPrice} className='font-semibold  text-sky-600'/>
 

    </div>
  )
}

export default ProductPrice