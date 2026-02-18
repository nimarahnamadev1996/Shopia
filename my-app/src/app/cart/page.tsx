'use client'

import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

import CartItem from '@/components/CartItem'
import Container from '@/components/Container'
import { useShoppingCart } from '@/context/ShoppingCartContext'
import { IProductItemProps } from '@/components/ProductItem'

interface IDiscountCode {
  id: number
  code: string
  percentage: number
}

const Cart = () => {

  const [products, setProducts] = useState<IProductItemProps[]>([])
  const [discountCode, setDiscountCode] = useState("")
  const [discountPercentage, setDiscountPercentage] = useState<number>(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const { cartItems } = useShoppingCart()

  // ---------- Fetch Products ----------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:3001/Products")
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.log(err)
      }
    }

    fetchData()
  }, [])

  // ---------- Total Price ----------
  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => {
     const selectedProduct = products.find(
      (product) => String(product.id) === String(item.id) 
     )

      return total + (selectedProduct?.price || 0) * item.qty
    }, 0)
  }, [cartItems, products])

  // ---------- Discount Calculation ----------
  const discountAmount = useMemo(() => {
    return (totalPrice * discountPercentage) / 100
  }, [totalPrice, discountPercentage])

  const finalPrice = totalPrice - discountAmount

  // ---------- Handle Discount ----------
  const handleSubmitDiscount = async () => {

    if (!discountCode.trim()) return

    try {
      setLoading(true)
      setError("")

      const res = await axios.get(
        `http://localhost:3001/discounts?code=${discountCode}`
      )

      const data = res.data as IDiscountCode[]

      if (!data.length) {
        setError("Invalid discount code ❌")
        setDiscountPercentage(0)
        return
      }

      setDiscountPercentage(data[0].percentage)

    } catch (err) {
      setError("Something went wrong ❌")
      setDiscountPercentage(0)
    } finally {
      setLoading(false)
    }
  }

  // ---------- JSX ----------
  return (
    <Container>

      <h1 className="my-5 text-2xl font-bold">Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>

      <div className="border shadow-md p-4 mt-6 rounded space-y-3">

        <h3>
          Total price:
          <span className="ml-2 font-semibold">{totalPrice}$</span>
        </h3>

        <h3>
          Discount:
          <span className="ml-2 text-green-600">{discountAmount}$</span>
        </h3>

        <h3>
          Final price:
          <span className="ml-2 font-bold text-lg">{finalPrice}$</span>
        </h3>

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            placeholder="Discount code"
            className="border px-3 py-1 rounded w-full"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
          />

          <button
            disabled={loading || !discountCode}
            className="bg-sky-500 px-4 py-1 rounded text-white disabled:bg-gray-400"
            onClick={handleSubmitDiscount}
          >
            {loading ? "Checking..." : "Apply"}
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

      </div>

    </Container>
  )
}

export default Cart
