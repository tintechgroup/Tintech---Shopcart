import Container from '@/components/Container'
import { Button } from '@/components/ui/button'
import React from 'react' 
const Home = () => { 
  return ( 
    <Container className=' bg-shop-light-pink '> 
        <h2 className='text-xl font-semibold'>
          Trang Chủ 
        </h2> 
        <p>
          Shop cart
        </p>  
     <Button variant="destructive" >Check out</Button>
    </Container>  
  ) 
} 
export default Home 