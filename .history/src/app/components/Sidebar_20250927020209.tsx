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
  // FIX 1: Correct the selector path - use 'favorite' instead of 'favourite'
  const { favorite } = useSelector((state: statetype) => state.shopfy);
  const dispatch = useDispatch();

  // FIX 2: Simplify - check if product is in favorite directly
  const isFavorite = favorite.some((item) => item.id === product.id);

  const handlefavourite = () => {
    // Store the current state BEFORE dispatching
    const wasFavorite = isFavorite;
    
    dispatch(addtofavourite(product));

    // FIX 3: Use the current state for the toast message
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
        {/* FIX 4: Use the simplified isFavorite check */}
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