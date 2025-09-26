import Image from 'next/image'
import Container from "./container";
import  logo from "@/app/assets/logo.png"
import SearchInput from './Searchinput';
import Link from 'next/link';
import { LiaUser } from 'react-icons/lia';
import MobileNavigation from './MobileNavigation';
import Headericons from './Headericons';

const MiddelHeader = () => {
  return (
    <div className='border-b-[1px] border-b-gray-400'>
        <Container className='py-5 flex items-center gap-4 md:gap-6  lg:gap-20 justify-between'>
         <Link href={'/'}>
           <Image src={logo} alt='logo' className='w-28'priority />
         </Link>
        <SearchInput/>
        <div className='hidden md:inline-flex items-center gap-3'>
          <Link href='/signin'>
          <div className='border-2 border-gray-700 p-1.5 rounded-full text-xl'>
            <LiaUser/>

          </div>
          <div>
          <p className='text-xs'>Hello,Guests</p>
          <p className='font-medium'> Login/Register</p>
             </div>
          </Link>
         <Headericons/>
        </div>
        <MobileNavigation/>
        </Container>
    </div>
  );
};

export default MiddelHeader;
