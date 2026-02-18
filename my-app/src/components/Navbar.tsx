'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'


import Container from './Container'
import { useShoppingCart } from '@/context/ShoppingCartContext'



const Navbar = () => {

  const pathname = usePathname()

  const {cartTotalQty} = useShoppingCart()

  const navLinks = [
    {id: 1, href: '/', title: 'Home'},
    {id:2, href: '/store', title: 'Store'},
  ]


  return (
    <nav className='shadow p-4'>
      <Container>

       <div className='flex justify-between '>
          <div>
            {
              navLinks.map((item) => (
              <Link 
                href={item.href} 
                key={item.id} 
                className={`mr-10 ${pathname === item.href ? 'text-sky-500' : ''}`}>
                {item.title}
            </Link>
          ))
         }
           </div>

           <div>
            <span className='px-2 py-1 rounded bg-red-500'>
              {cartTotalQty}
            </span>
            <Link href='/cart'>
             Cart
            </Link>
           </div>
         </div>

        </Container>
    </nav>
  )
}

export default Navbar