'use client';
import React, { useState } from 'react'
import { RiMenu3Fill } from 'react-icons/ri'
import { Dialog, DialogPanel,  } from '@headlessui/react'
import { MdClose } from 'react-icons/md';
import { navigation } from '@/constants';
import Link from 'next/link';
import SocialLinks from './SocialLinks';

const MobileNavigation = () => {
      const [isOpen, setIsOpen] = useState(false)

      const toggleMenu = () => {
        setIsOpen(true)
      } 

  return (
    <div onClick={toggleMenu}
    className='text-2xl md:hidden text-gray-500 hover:text-theme duration-200  cursor-pointer'>
    <RiMenu3Fill/>
                <>
 <Dialog open={isOpen} as="div" className="relative z-50 md:hidden text-white/80 " onClose={() => setIsOpen(false) }>
        <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/90">
        
            <DialogPanel
              transition
              className="w-[94%] space-y-4 bg-primary p -6 border-light rounded-md absolute top-10 m-10 bg-black"
            >
             
              <div className='flex items-center justify-between gap-5'>
                <h3 className=' font-semibold text-xl'>Navigation Menu</h3>
                <button  onClick={() => setIsOpen(false) } className='text-white/40 text-2xl hover:text-red-600 duration-300 border border-white/20 roundend-sm hover: border-white/40>'>
                  <MdClose/>
                </button>
              </div>



              <div className='flex flex-col gap-5 pt-5'>
                {navigation?. map((item)=>(
                  <Link key={item?.title} href={item?.href}  onClick={() => setIsOpen(false)} className=' hover:text-blue-400 relative group-[]: flex items-center gap-2'>
                  <span className='w-2 h-2.5 rounded-full border border-white/80 inline-flex  group-hover: text-blue-400'/> 
                      {item?.title}
                      <span className='absolute w-full h-[1] bg-white/20 left-0 bottom-1 group-hover:bg-blue-400 duration-200'/>
                  </Link>
                ))}

              </div>
           <SocialLinks/>
            </DialogPanel>
          
        </div>
      </Dialog>
                </>
    </div> 
     
  )
}

export default MobileNavigation 