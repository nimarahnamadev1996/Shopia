import React from 'react'


export interface IProductItemProps {
    id: string,
    title: string,
    image: string,
    price: number,
    description: string
}

export interface IProductList{
  first: number | null, 
  items: number | null, 
  last: number | null, 
  next: number | null, 
  pages: number, 
  prev: number | null,
  data: IProductItemProps[] 
} 

const ProductItem = ({id,title,description,image,price}: IProductItemProps) => {
  return (
    <div className='shadow-md'>
        <img 
         src={image}
         alt={title}/>

        <div className='p-3'>
          <h1 className='text-xl font-bold'>{title}</h1>
          <p>Price:
            <span>{price}$</span>
           </p>
        </div>
    </div>
  )
}

export default ProductItem