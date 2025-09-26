import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import Sidebar from './Sidebar';
import ProductPrice from './ProductPrice';
import AddToCartButton from './AddToCartButton';
import SingelProductPage from '../products/[id]/page';


type ProductType = {
  id: number;
  title: string;
  discountedPrice:number;
  description: string;
  category: string;
  rating: number;
  price: number;
  discountPercentage: number;
  images: string[];
  stock: number;
  brand: string;
  thumbnail: string;
  tags: string[];
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  color?: string;
  material?: string;
  releaseDate?: string;
  manufacturer?: string;
  warranty?: string;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[]
  relatedProducts?: number[];
  sellerInformation?: string;
  returnPolicy: string;
  minimumOrderQuantity: number;
  quantity:number

};
export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
  user: string
}


const Productcard = ({product}: { product: ProductType }) => {


  return (
    <div className=' border border-gray-400 hover:shadow-lg rounded-md group overflow-hidden relative'>

    <Link
      href={{
        pathname: `/products/${product.id}`,
      }}
    > 
    <Image
    src={product?.images[0] }
    alt='product-image'
    width={500}
    height={500}
    priority={true}
    className='w-full h-64 object-contain hover:scale-110 duration-300'
    />
    <p className='absolute top-2 right-2 bg-orange-500 text-white py-1 px-2 text-xs rounded-lg'>

   {product?.discountPercentage}%

    </p>
    </Link> 
    <Sidebar product={product?.id
      
    }/>  

    <div className='border-t border-t-bordercolor py-2 px-4 flex flex-col justify-between h-40'>
       <div>
      <p className="text-sm font-medium text-lightText-capitalized">{product?.category}</p>

        <h2 className='font-semibold text-base line-clamp-2'>{product?.title} </h2>
        <ProductPrice  product={product} />
        
        
       </div>
       <AddToCartButton product={product} className='rounded-md uppercase font-semibold' />
       <div>
       <SingelProductPage params={{ id: product.id.toString() }} />
       </div>

    </div>
    
    </div>
  )
}

export default Productcard