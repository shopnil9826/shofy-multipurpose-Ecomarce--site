
import AddToCartButton from '@/app/components/AddToCartButton';
import Container from '@/app/components/container';
import PriceFormat from '@/app/components/PriceFormat';
import ProductImages from '@/app/components/ProductImages';
import ProductPrice from '@/app/components/ProductPrice';
import { ProductType } from '@/app/components/type';
import { getData } from '@/helpers';
import Image from 'next/image';
import { FaRegEye } from 'react-icons/fa';
import {  MdStar } from 'react-icons/md';
import payment from '@/app/assets/payment.png';






interface SingelProductPageProps {
  params: {
    id: string;
  };
}


const SingelProductPage = async({params}: SingelProductPageProps ) => {
    const { id } = params;
    const endpoint = `https://dummyjson.com/products/${id}`;
    const product:ProductType = await getData(endpoint);
    
      return (
      <Container classMame='py-10 grid grid-cols-1 md:grid-cols-2 gap-10'>

        <ProductImages images={product?.images} />
        <div className='flex flex-col gap-4'>
          <h2 className='text-3xl font-bold'>{product?.title}</h2>
          <div className='flex items-center justify-between gap-5'>
           <ProductPrice  product={product} />
             <div className='flex items-center gap-1'>
              
              <div className='text-base text-yellow-500 flex items-center gap-1'>
                {
                  Array.from({length: 5})?.map((_, index) => {
                    const rating = Math.round(product?.rating);
                    const half = index + 1 === rating + 0.5 && index < Math.ceil(product?.rating);
                    return (
                      <MdStar key={index}
                      className={`rating  text-yellow-500 ${index + 1 <= rating ? 'filled' : ''} ${half ? 'half' : ''}`}/>
                    )
                  })

                }
              </div>
              <p className='text-base font-semibold'>{`(${product?.rating}) reviews`}</p>
             </div>
             
          </div>
          <p className='flex items-center'>
              <FaRegEye className='mr-1'/>{" "}
              <span className='font-semibold mr-1'>250+</span> people are viewing this right now
             </p>
             <p>
                You are saving{" "}
               <PriceFormat amount={(product?.price * product?.discountPercentage) / 100} className='text-base font-semibold text-green-500' /> upon purchase
            </p>
            <div>
              <p className='text-sm tracking-wide'>{product?.description}</p>
              <p className='text-base'>{product?.warrantyInformation}</p>
            </div>
            <p>
              Brand: <span className='font-medium'>{product?.brand}</span>
            </p>
            <p>
              Category: <span className='font-medium capitalize'>{product?.category}</span>
            </p>
            <p>
              Tags: {" "}
              {product?.tags?.map((item, index) => (
                <span key={index} className='font-medium capitalize'>{item}
                {index < product?.tags?.length - 1 && ", "}
                </span>
              ))}
            </p>
            <AddToCartButton product={product}  className='rounded-md uppercase font-semibold' />
      <div className='bg-[#f8f8f8] p-5 rounded-md flex flex-col items-center justify-between gap-2'>
         <Image src={payment} alt='payment' className='w-auto object-cover '/>
         <p className='font-semibold'>Guaranted safe & secure checkout</p>



      </div>
        </div>
        <div className='p-10 bg-[#f8f8f8] md:col-span-2 flex items-center gap-10'>
          {
            product?.reviews?.map((item) => (
              <div key={item?.reviewerName}
              className='bg-white/80 p-5 border-[1px] border-amazonOrangeDark/50 rounded-md hover:border-amazonOrangeDark hover:bg-white duration-200 flex flex-col gap-1'>
                <p className='text-base font-semibold'>{item?.comment}</p>
                <div className='text-xs'>
                  <p className='font-semibold '>{item?.reviewerName} </p>
                  <p className=''>{item?.reviewerEmail}</p>
                  
                </div>
                <div className='flex items-center gap-1'>
              
              <div className='text-base text-yellow-500 flex items-center gap-1'>
                {
                  Array.from({length: 5})?.map((_, index) => {
                    const rating = Math.round(product?.rating);
                    const half = index + 1 === rating + 0.5 && index < Math.ceil(product?.rating);
                    return (
                      <MdStar key={index}
                      className={`rating  text-yellow-500 ${index + 1 <= rating ? 'filled' : ''} ${half ? 'half' : ''}`}/>
                    )
                  })

                }
              </div>
              <p className='text-base font-semibold'>{`(${product?.rating}) reviews`}</p>
             </div>

              </div>
            ))
          }
        </div>

      </Container>    
  )
}

export default SingelProductPage;