import React from 'react'
import Link from 'next/link'




import Container from '@/components/Container'
import ProductItem, { IProductList } from '@/components/ProductItem'
import Pagination from '@/components/Pagination'
import Search from '@/components/Search'


interface IStoreProps {
  params: Promise<{}>,
  searchParams: Promise<{page: string; per_page: string; title: string}> 
}



const Store = async({searchParams}: IStoreProps) => {

  
  const page = (await searchParams).page ?? '1'
  const per_page = (await searchParams).per_page ?? '4'
  const title = (await searchParams).title ?? ''

  const response = await fetch(`http://localhost:3001/Products?_page=${page}&_per_page=${per_page}&title=${title}`)
  const data = await response.json() as IProductList


  return (
    <Container>
      <h1 className='text-center my-7'>Store</h1>

      <Search/>

      <div className='grid grid-cols-4 gap-7'>
        {
          data.data.map((item) => (
           <Link href={`/store/${item.id}`} key={item.id}>
             <ProductItem  {...item}/>
           </Link>
          ))
        }
      </div>

      <Pagination pageCount={data.pages}/>
    </Container>
  )
}

export default Store