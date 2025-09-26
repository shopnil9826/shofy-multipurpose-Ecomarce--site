import React from 'react';
import { navigation } from '@/constants';
import Link from 'next/link';
import Container from './container';


const BottomHeader = () => (
  <div className='border-b border-b-gray-400'>
    <Container className='flex items-center justify-between py-1'  >
        <div className='text-xs md:text-sm font-medium flex items-center  gap-2   md:gap-5'>
      {navigation?.map((item) => (
        <Link key={item?.title} href={item?.href} className='hover:text-blue-500 transition-all duration-300'>
          {item?.title}
        </Link>
      ))} 
      <Link href={"/signin"} className='hover:text-blue-500 transition-all duration-300'>
      Please sign to your cart
      </Link>
      
      </div>
      <p>
        Hotline:<span className='text-black'> 0123-456-789</span>
      </p>
        
    </Container>
  </div>
);

export default BottomHeader;
 