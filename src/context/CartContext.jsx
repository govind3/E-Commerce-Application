import { createContext, useMemo, useReducer } from 'react'

export const CartContext = createContext()

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existing = state.find((item) => item.id === action.payload.id)

      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...state, { ...action.payload, quantity: 1 }]

    case 'REMOVE_FROM_CART':
      return state.filter((item) => item.id !== action.payload)

    case 'UPDATE_QUANTITY':
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      )

    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(reducer, [])

  const subtotal = useMemo(() => {
    return cart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    )
  }, [cart])

  const tax = useMemo(() => subtotal * 0.18, [subtotal])

  const total = useMemo(() => subtotal + tax, [subtotal, tax])

  return (
    <CartContext.Provider
      value={{
        cart,
        dispatch,
        subtotal,
        tax,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  )
}