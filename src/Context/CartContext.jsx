import { Children, createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({Children}) => {
    const [cartItem, setCartItem] = useState([])

    // Add products to cart

    const addToCart = (product) => {
        setCartItem((prevItem) => {
            const existingProduct = prevItem.find((item) => item.id === product.id)
            if(existingProduct){
                return prevItem.map((item) => 
                    item.id === product.id ? {...item, quantity:item.quantity + 1} : item
                );
            }
            return [...prevItem, {...product, quantity:1}]
        })

        console.log("Added")
    }


    // Total Cart Quantity

    const cartCount = cartItem.reduce((total,item) => 
        total + item.quantity,0
    )


    //Total Cart price
    const cartTotal = cartItem.reduce((total, item) => total+ Number (item.price) * item.quantity, 0)

    return (
        <CartContext.Provider value={{cartItem, addToCart, cartCount, cartTotal}}>
            {Children}
        </CartContext.Provider>
    )
}


export const useCart = () => useContext(CartContext)