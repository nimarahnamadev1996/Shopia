'use client'

import { createContext, useContext, useEffect, useState } from "react";


interface ChildrenProvider {
    children: React.ReactNode
}

type CartItems = {
  id: number,
  qty: number
}

type CartContext = {
    cartItems: CartItems[],
    handelIncreaseProductQty: (id: number) => void,
    handelDecreaseProductQty: (id: number) => void,
    handelRemoveProduct: (id: number) => void,
    getProductQty: (id: number) => number,
    cartTotalQty: number
}


const ShoppingCartContext = createContext({} as CartContext)





export const ShoppingCartContextProvider = ({children}: ChildrenProvider) => {

    const [cartItems,setCartItems] = useState<CartItems[]>([])

    const getProductQty = (id: number) => {
      return cartItems.find((item) => item.id == id)?.qty || 0
    }

    const cartTotalQty = cartItems.reduce((totalQty,item) => {
        return totalQty + item.qty
    },0)

    const handelIncreaseProductQty = (id: number) => {
      setCartItems(currentItem => {
        let isNotProductExist = currentItem.find(item => item.id == id) == null

        if(isNotProductExist){
            return [...currentItem, {id:id , qty: 1}]
        }else{
            return currentItem.map(item => {
                if(item.id == id){
                   return{
                    ...item,
                    qty : item.qty +1
                   }
                }else{
                    return item
                }
            })
        }
      })
    }


    const handelDecreaseProductQty = (id: number) => {

        setCartItems(currentItems => {
           let isLastOne = currentItems.find(item => item.id == id)?.qty == 1

           if(isLastOne){
             return currentItems.filter((item) => item.id != id)
           }else{
             return currentItems.map((item) => {
                if(item.id == id){
                    return{
                        ...item,
                        qty: item.qty -1
                    }
                }else{
                    return item
                }
             })
           }
        })

    }

    const handelRemoveProduct = (id: number) => {
       setCartItems(currentItem => {
         return currentItem.filter((item) => item.id !== id)
       })
    }

    useEffect(() => {
      const storedCartItems = localStorage.getItem('cartItems')

      if(storedCartItems){
        setCartItems(JSON.parse(storedCartItems))
      }
      
    },[])

    useEffect(() => {
      localStorage.setItem('cartItems', JSON.stringify(cartItems))
    },[cartItems])


    return (
        <ShoppingCartContext.Provider 
         value={{
            cartItems,
            handelIncreaseProductQty,
            getProductQty,
            cartTotalQty,
            handelDecreaseProductQty,
            handelRemoveProduct
            }}>
            {children}
        </ShoppingCartContext.Provider>
    )
}


export const useShoppingCart = () => {
    return useContext(ShoppingCartContext)
}