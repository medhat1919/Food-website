import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
 
 

const Cartitem = () => {
    const {food_list, cartItems, addToCart, removeFromCart, getTotalCartAmount} = useContext(ShopContext)


 
  return (
    <div className='mt-20    '> 
    <div className='flex gap-7 md:gap-0 items-center md:grid'>
        
            <div className='flex flex-col gap-20 md:gap-0 md:grid grid-cols-6 text-gray-500 '>
                <p>items</p>
                <p>title</p>
                <p>price</p>
                <p>quantity</p>
                <p>total</p>
                <p>remove</p>
            </div>
 <hr className='mt-10  text-gray-300' />


                 { food_list.map((food,key) => {
 
                    if (cartItems[food._id] > 0) {
                     
                    return (

                        <div key={key} className='flex gap-20 md:gap-0 flex-col md:grid grid-cols-6 items-center mb-10 mt-10'>
                            <img className=' rounded-xl w-[100px]' src={food.image} alt="" />
                            <p>{food.name}</p>
                            <p>${food.price}</p>
                            <p>{cartItems[food._id]}</p>
                            <p>${food.price}</p>
                            <img onClick={ () => removeFromCart(food._id)}  className='h-[15px] cursor-pointer' src="/cross_icon.png" alt="" />
                        </div>
                        
                    )
                     }
                })                
} 
</div>

<div className='flex flex-col w-[300px] md:w-[600px]  mt-30 mb-20'>
    <h1 className='text-2xl font-bold mb-10'>Cart Totals </h1>
 <div className='flex justify-between items-center mb-10'>
    <h1>Subtotal</h1>
     <h1>${getTotalCartAmount()}</h1>
 </div>
 <hr className='text-gray-300 mb-4' />

 <div className='flex justify-between items-center mb-10'>
    <h1>Delivery Fees</h1>
    <p>$2</p>
 </div>
 <hr className='text-gray-300 mb-4' />

 <div className='flex justify-between items-center'>
    <h1 className='text-2xl font-bold'>Total Price</h1>
     <h1>${getTotalCartAmount() + 2}</h1>
 </div>

<button className='bg-black text-white mt-10 w-[300px] py-3 rounded-lg hover:bg-gray-700 hover:scale-105 hover:duration-300 hover:ease-in cursor-pointer uppercase'>Proceed to Checkout</button>
    
    
    
    
    
    </div>                     
 
     </div>
  )
}

export default Cartitem 