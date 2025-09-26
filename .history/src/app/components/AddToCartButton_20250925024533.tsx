
"use client";
import { twMerge } from 'tailwind-merge'
import { useDispatch, useSelector } from 'react-redux';
import { AddToCart, decreaseQuantity, increaseQuantity} from '@/redux/shopfySlice';
import { ProductType, statetype } from "@/app/components/type";
import toast from 'react-hot-toast';
import { FaMinus } from 'react-icons/fa';
import { FaPlus } from 'react-icons/fa6';
import { useEffect, useState } from 'react';



const AddToCartButton = ({product,className}:{product: ProductType, className?: string }) => {
   const Cart= useSelector((state: statetype) => state?.shofy?.cart);
   const [existingProduct,setExistingProduct]=useState<ProductType|null>(null);

  const dispatch = useDispatch();
   useEffect(()=>{
      const availableProduct=Cart?.find((item)=>item?.id===product?.id);
      if (availableProduct) {
        setExistingProduct(availableProduct)
      }
   },[Cart,product,useDispatch,existingProduct])

  const handleAddToCart = () =>{

   if(existingProduct){
     dispatch(AddToCart(product));
     toast.success(`${product?.title.substring(0,10)}... addedsuccessfully!}`)
   } else{
    toast.success(`${product?.title.substring(0,10)}... removesuccessfully!} `)
   }
  }

  //  const handlefavourite=()=>{
  //     dispatch(addtofavourite(product))
  //     if (existingProduct){
  //      toast.success("remove from favourite successfully!")
  //     }else{
  //       toast.success("added to favourite successfully!")
  //     }
  //    }
  
return (
  <>
  {existingProduct ?(
   <div className="flex self-start items-center justify-center gap-2 py-2 mb-2">
    <button onClick={()=>{
      dispatch(decreaseQuantity(product?.id)),toast.success("quantity decrease successfully");
    }}
    disabled={existingProduct?.quantity! <=1}
    
    className="bg-[#f7f7f7] text-black p-2 border-[1px] border-gray-200 hover:border-skyText rounded-full text-sm hover:bg-white duration-200 cursor-pointer disabled:text-gray-300 disabled:hover:bg-[#f7f7f7]">
      <FaMinus />
    </button >
    <p className="text-base font-semibold w-10 text-center">{existingProduct?.quantity}</p>
    <button 
    onClick={()=>{
      dispatch(increaseQuantity(product?.id)),toast.success("quantity increase successfully");
    }}
    className="bg-[#f7f7f7] text-black p-2 border-[1px] border-gray-200 hover:border-skyText rounded-full text-sm hover:bg-white duration-200 cursor-pointer disabled:text-gray-300 disabled:hover:bg-[#f7f7f7]">
      <FaPlus />
    </button>
    </div>
    ):(  
    <button onClick={handleAddToCart}className={twMerge('bg-transparent border-sky-600 text-black rounded-full py-1.5 hover:bg-blue-600 hover:text-white duration-200 my-2 ', className)}>
          Add to Cart
      </button>
)}
  </>

  
)}

export default AddToCartButton
