'use client'

import React from 'react'


import { useShoppingCart } from '@/context/ShoppingCartContext'


interface IAddToCart {
    id: string
}


const AddToCart = ({id}: IAddToCart) => {

    const {cartItems,handelIncreaseProductQty,getProductQty,handelDecreaseProductQty,handelRemoveProduct} = useShoppingCart()

  return (
    <div>
        <div className='mt-4'>
        <button 
         className='px-4 py-2 bg-sky-500 text-white rounded'
         onClick={() => handelIncreaseProductQty(parseInt(id))}>
            +
        </button> 
           {getProductQty(parseInt(id))}
        <button 
         className='px-4 py-2 bg-sky-500 text-white rounded'
         onClick={() => handelDecreaseProductQty(parseInt(id))}>
            -
        </button>
    </div>

    <button
     className='px-4 py-2 bg-red-600 text-center mt-2 max-w-[110px] text-white rounded'
     onClick={() => handelRemoveProduct(parseInt(id))}>
        Remove all
    </button>
    </div>
  )
}

export default AddToCart