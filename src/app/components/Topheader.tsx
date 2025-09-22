import React from 'react'
import Container from "./container";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoChevronDownSharp } from "react-icons/io5";




const Topheader = () => {
  return (
    <div className='bg-[#010f1c] text-gray-200'>
    <Container classname='flex items-center justify-between'  >
        <p className="w-full md:w-auto text-sm flex items-center justify-center md: justify -normal font-medium py-1"> 
        <CiDeliveryTruck className="text-[#ffb342] text-2xl mr-1"/> Free
     Express shipping on order $570+
        </p>
 <div className='hidden md:inline-flex items-center text-sm text-white'>
  <p className=' top-header '>
    English <IoChevronDownSharp />
  </p>
  <p className='top-header'>
    USD<IoChevronDownSharp />
  </p>
  <p className='top-header'>
    Settings<IoChevronDownSharp />
  </p>
</div>

      </Container>
  
    </div>
  )
}

export default Topheader
