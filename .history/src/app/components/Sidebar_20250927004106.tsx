"use client"
import { Button } from '@headlessui/react'
import { FiShoppingCart } from 'react-icons/fi'
import { LuEye } from 'react-icons/lu'
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md'
import { useDispatch, useSelector } from 'react-redux'
import { ProductType, statetype } from './type'
import { useEffect, useState } from 'react'
import { addtofavourite } from '@/redux/shopfySlice'
import toast from 'react-hot-toast'


const Sidebar = ({ product }: { product: ProductType }) => {
  const favourite  = useSelector((state: statetype) => state.shofy.favourite??[]);
  const [existingProduct, setExistingProduct] = useState<ProductType | undefined>(undefined);
  const dispatch = useDispatch();

  
  useEffect(() => {
    const availableProduct = favourite?.find((item) => item.id === product.id) ;
    if (availableProduct) {
    setExistingProduct(availableProduct);
  } else {
    setExistingProduct(undefined);
  }
}, [favourite, product]);

  const handlefavourite = () => {
  const isFavourite = favourite.find((item) => item.id === product.id);

  dispatch(addtofavourite(product));

  if (isFavourite) {
    toast.success("Removed from favourite successfully!");
  } else {
    toast.success("Added to favourite successfully!");
  }
};


  
     
  return (
    <div className='absolute right-2 bottom-44   border flex flex-col text-2xl border-bordercolor bg-white rounded-md overflow-hidden transform translate-x-20 group-hover:translate-x-0  duration-300 z-40'>
      <Button className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200">
        <FiShoppingCart /> 
      </Button>
      <Button className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200">
      <LuEye/>
      </Button>
      <Button 
      onClick={handlefavourite}
      className="p-2 hover:bg-sky-200 hover:text-sky-600 duration-200">
        { existingProduct ? <MdFavorite className='text-sky-300'/>:<MdFavoriteBorder  />}
      </Button>
    </div>
  )
}

export default Sidebar
