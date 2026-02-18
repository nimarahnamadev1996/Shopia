import AddToCart from '@/components/AddToCart'
import { IProductItemProps } from '@/components/ProductItem'
import React from 'react'


interface IProps {
  params: Promise<{id: string}>
  searchParams: Promise<{}>
}


const Product = async(props: IProps) => {

    const {id} = await props.params

    const response = await fetch(`http://localhost:3001/Products/${id}`)
    const data = await response.json() as IProductItemProps

  return (
    <div className='grid grid-cols-12 mt-8 shadow-md'>

        <div className='col-span-3 p-4'>
            <h2>{data.title}</h2>
            <p>{data.description}</p>
            <p>Price: {data.price}$</p>
            
           <AddToCart id={id}/>
        </div>

         <div className='col-span-9'>
             <img src={data.image} alt={data.title}/>
         </div>

    </div>
  )
}

export default Product