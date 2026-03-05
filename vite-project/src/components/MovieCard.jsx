import React, { useState } from 'react'
import useCartStore from '../store/Zustandstore'

export default function MovieCard() {
    const cart = useCartStore((state) => state.movies);

    const [isInCart, setIsInCart] = useState(false);

   useEffect(() => {
        const itemInCart = cart.find((item) => item.id == product.id);
        if (itemInCart) {
            setIsInCart(true);
        } else {
            setIsInCart(false);
        }
    }, [cart]);

    return (
        <div className='card'>
            {<h2>{film.image}</h2>}
            <p>{film.Year}</p>
            <p>{film.Runtime}</p>
            {<p>{film.Genre}</p>}
            {<p>{film.Language}</p>}
            {/* {<button onClick={() => addToCart(product)}>Add to cart</button>} */}
            {/* {<button onClick={() => removeFromCart(product)}>Remove from cart</button>} */}
        </div>
    )
}
