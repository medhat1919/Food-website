import React from 'react'
 import { useContext } from 'react';
import { ShopContext } from '../src/Context/ShopContext';
  

const Fooditem = ({name,price,image,description,id}) => {
      const { 
        cartItems,
        addToCart,
        removeFromCart,
    }  = useContext(ShopContext);
   





  return (

    <div   className='bg-gray-100 relative'>
                            <img className='relative cursor-pointer hover:scale-105 transition-all duration-300 rounded-2xl w-[100%] object-cover' src={image} alt="" />
                             
                    {!cartItems[id] ? <img  onClick={() =>  addToCart(id)} className='cursor-pointer hover:border-2 hover:rounded-full hover:border-black hover:scale-105 hover:duration-300 hover:ease-in absolute top-0 right-0 h-[40px]' src="add_icon_white.png" alt="" />:
                            
                        <div className='flex gap-5 items-center cursor-pointer  absolute top-0 right-0 h-[40px] bg-white rounded-4xl'>
                            <img onClick={() =>  removeFromCart(id)} className=' h-[30px] cursor-pointer' src="remove_icon_red.png" alt="" />
                            <p>{cartItems[id]}</p>
                            <img onClick={() =>  addToCart(id)}  className='h-[30px] cursor-pointer'  src="add_icon_green.png" alt="" />
                        </div>
        }
             
    
                            <div className='p-5'>
                                <div className='flex justify-between items-center'>
                            <p className='text-xl font-bold'>{name}</p>
                            <img className='h-[15px]' src="rating_starts.png" alt="" />
                            </div>
                            <p>{description}</p>
                            <p className='font-bold text-orange-500 text-2xl'>${price}</p>
                            </div>
                        </div>
  )
}

export default Fooditem