import Container from './container'
import Link from 'next/link'
import logo from '../assets/logo.png'
import Image from 'next/image'
import SocialLinks from './SocialLinks'
import Title from './Title'
import { navigation } from '@/constants/index'
import React from 'react'
import { BsEnvelope } from 'react-icons/bs'
import { GrLocation } from 'react-icons/gr'

const Footer = () => {
  return (
    <div className='bg-lightbg py-10 lg:py-20'>
      <Container className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 '>
   
        <div className='flex flex-col gap-5'>
          <Link href={'/'}>
            <Image src={logo} alt="logo"/>
          </Link>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <SocialLinks iconstyle=" bg-lightbg border border-lightbg shadow-md text-black p-3 text-lg " />
        </div>

      
        <div>
          <Title>My Account</Title>
          <div className='mt-3 flex flex-col gap-y-2'>
            {navigation?.map((item) => (
              <Link 
                key={item?.title} 
                href={item?.href} 
                className='hover:text-blue-500 transition-all duration-300 text-black'>
            
                {item?.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <Title>Information</Title>
          <div className='mt-3 flex flex-col gap-y-2'>
            {navigation?.map((item) => (
              <Link 
                key={item?.title} 
                href={item?.href} 
                className='hover:text-blue-500 transition-all duration-300 text-black'>
            
                {item?.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <Title>Talk to us</Title>
          <div className='mt-3'>

            <div>
              <p className='text-sm'>Got questions? call us</p>
              <Title>+670 413 90 762</Title>
            </div>
            <div className='mt-3'>
              <p className='text-base flex items-center gap-x-3 text-gray-600 '> 
                <BsEnvelope /> shoify@support.com
              </p>
              <p className='text-base flex items-center gap-x-3 text-gray-600'>
                <GrLocation /> Dhaka,Bangladesh
              </p>

            </div>
            

          </div>
        </div>


        

      </Container>
    </div>
  )
}

export default Footer
