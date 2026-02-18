import React, { useEffect, useState } from 'react'
import { IProductItemProps } from './ProductItem'
import AddToCart from './AddToCart'


interface ICartItemProps {
    id: number,
    qty: number
}


const CartItem = ({id,qty}: ICartItemProps) => {

    const [data,setData] = useState({} as IProductItemProps)

    const fetchData = async() => {
        const response = await fetch(`http://localhost:3001/Products/${id}`)
        const result = await response.json()
        setData(result)
    }

    useEffect(() => {
        fetchData()
    },[])

  return (
     <div className='grid grid-cols-12 bg-slate-100 mb-4'>
        <div className='col-span-9 p-4'>
            <h2 className='text-xl font-bold'>{data.title}</h2>
            <p>
                quantity: <span>{qty}</span>
            </p>

        <AddToCart id={id.toString()}/>
        </div>

            <img 
                src={data.image} 
                alt={data.title}
                className='col-span-3'/>

     </div>
  )
}

export default CartItem