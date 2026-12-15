import { createContext, useContext, useMemo, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const addToCart = product => setCart(items => {
    const found = items.find(item => item.id === product.id)
    return found ? items.map(item => item.id === product.id ? { ...item, qty:item.qty+1 } : item) : [...items, { ...product, qty:1 }]
  })
  const count = cart.reduce((sum, item) => sum + item.qty, 0)
  const value = useMemo(() => ({ cart, count, addToCart }), [cart, count])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)