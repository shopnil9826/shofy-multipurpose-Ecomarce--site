import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { twMerge } from 'tailwind-merge'





const linksdata=[
  {icon:<FaFacebook /> , href: "https://facebook.com"},
    {icon:<FaYoutube />,href: "https://youtube.com"},

 {icon:<FaLinkedin />,href: "https://linkedin.com"},
  {icon:<FaGithub />,href: "https://github.com"}

 
]

const SocialLinks = ({className, iconstyle}: {className?: string; iconstyle?: string;}) => {




  return (
    <div className={twMerge('text-xl py-2 text-white/50 flex items-center gap-x-2', className)}>
      {linksdata.map((item,index)=>(
        <Link key={index} href={item?.href} target="blank" className={twMerge('border-white/20 inline-flex p-2 rounded-full hover:text-blue-500 duration-300 cursor-pointer', iconstyle)}>
          {item?.icon}
        </Link>
      ))}
    </div>
  )
}
  
export default SocialLinks