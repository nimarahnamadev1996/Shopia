'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import React, { useState } from 'react'

const Search = () => {

    const [search,setSearch] = useState('')

    const router = useRouter()
    const searchParams = useSearchParams()

    const handelSearch = () => {

        const currentSearchParams = new URLSearchParams(searchParams.toString())

        currentSearchParams.set('title', search)
        
        router.push(`/store?${currentSearchParams.toString()}`)
    }

  return (
    <div>
        <input 
          type='text' 
          placeholder='Search...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}/>
        <button 
         className='bg-blue-400 rounded p-2'
         onClick={handelSearch}>
            Search
         </button>
    </div>
  )
}

export default Search