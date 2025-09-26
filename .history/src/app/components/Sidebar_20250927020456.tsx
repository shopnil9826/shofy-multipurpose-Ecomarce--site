"use client"
import { Button } from '@headlessui/react'
import { FiShoppingCart } from 'react-icons/fi'
import { LuEye } from 'react-icons/lu'
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md'
import { useDispatch, useSelector } from 'react-redux'
import { ProductType, statetype } from './type'
import { addtofavourite } from '@/redux/shopfySlice'
import toast from 'react-hot-toast'

const Sidebar = ({ product }: { product: ProductType }) => {
  // Debug: Log the entire state to see its structure
  const entireState = useSelector((state: any) => state);
  console.log('Redux State:', entireState);
  
  const dispatch = useDispatch();

  // Fix: Add optional chaining and fallback
  const favorite = useSelector((state: statetype) => state?.shopfy?.favorite) || [];

  const isFavorite = favorite.some((item) => item.id === product.id);

  const handlefavourite = () => {
    const wasFavorite = isFavorite;
    
    dispatch(addtofavourite(product));

    if (wasFavorite) {
      toast.success("Removed from favourite successfully!");
    } else {
      toast.success("Added to favourite successfully!");
    }
  };

  return (
    <div className='absolute right-2 bottom-44 border flex flex-col text-2xl border-bordercolor bg-white rounded-md overflow-hidden transform translate-x-20 group-hover:translate-x-0 duration-300 z-40'>
      <Button className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200">
        <FiShoppingCart /> 
      </Button>
      <Button className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200">
        <LuEye/>
      </Button>
      <Button 
        onClick={handlefavourite}
        className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200"
      >
        {isFavorite ? (
          <MdFavorite className='text-sky-300'/>
        ) : (
          <MdFavoriteBorder />
        )}
      </Button>
    </div>
  )
}

export default Sidebar