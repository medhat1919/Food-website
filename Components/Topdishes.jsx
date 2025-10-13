import React from 'react'
import { food_list } from '../src/assets/assets'
import Fooditem from './Fooditem'
  
const Topdishes = ({category}) => {
 
   

  return (
    <div>
        <h1 className='text-4xl font-extrabold mb-10'>Top dishes near you</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-10 '>
            {food_list.map((food,key) => {
              
           if (category ==='All' ||  food.category === category){
                return (
                          <Fooditem  key={key.id} id={food._id} name={food.name} price={food.price} image={food.image} description={food.description} category={food.category} />
                 )
            }
              
            })}
        </div>
    </div>
  )
}

export default Topdishes