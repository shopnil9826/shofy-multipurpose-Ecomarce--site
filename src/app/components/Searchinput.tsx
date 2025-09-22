"use client";
import React, { useState } from 'react'
import { RiCloseLine, RiSearchLine } from 'react-icons/ri';

const Searchinput = () => {
  const [Search,setSearch]=useState("");
  return (
    <div className='hidden md:inline-flex flex-1 h-10 relative'>

   <input type='text' placeholder='Search products here...' 
   className='w-full border-2 border-r-blue-400  px-4 outline-none'
        value={Search}
       onChange={(e) => setSearch(e.target.value)} />
       {Search && (
        <RiCloseLine 
        onClick={() => setSearch("")}
        className='text-xl absolute top-2.5 right-12 text-gray-500 hover:text-red-500 cursor-pointer duration-200'/>)}
       <span className='w-10 h-10 bg-blue-500 inline-flex items-center justify-center text-white absolute right-0 top-0
        border-blue-500 hover:bg-blue-600 duration-200 cursor-pointer'>
        <RiSearchLine/>

       </span>
    </div>
  )
}

export default Searchinput;