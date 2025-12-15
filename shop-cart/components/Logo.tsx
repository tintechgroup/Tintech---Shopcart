import Link from 'next/link'
import React from 'react'

const Logo = ({className}:{className?:string}) => {
  return ( 
    <Link href='/'> 
       <img src="/logoo.jpg" alt='Logo' width={50} height={40}  />
    </Link> 
 )
}

export default Logo
