"use client"
import { headerData } from '@/constants/data'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import path from 'node:path/win32'
import React from 'react'
const HeaderMenu = () => {  
  const pathname = usePathname();   
  console.log(pathname)
  return (
    <div className="hidden md:flex w-1/3 items-center gap-7 text-sm 
    capitalize font-semibold text-lightColor  ">
      {headerData?.map((item) => (
        <Link  
          key={item?.title}
          href={item?.href}
          className={`relative group font-bold  ${pathname === item?.href &&
             "text-shop_light_green"}`} 
        >
          <span className="hover:text-shop_dark-green transition-colors duration-300">
            {item?.title}
          </span>
          {/* Underline animation */}
          <span className={`absolute left-0 -bottom-0.5 w-0 h-0.5 bg-shop_light_green  
          transition-all duration-300 group-hover:w-full ${pathname=== item?.href && "w-1/2"} `}></span>
        </Link>
      ))}
    </div>
  )
}

export default HeaderMenu
