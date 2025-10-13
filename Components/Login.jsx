import React from 'react'
import { useState } from 'react'

const Login = ({log, setLog}) => {
  const [email, setEmail] = useState('Login')
  return (
    <div className='fixed inset-0 bg-black/50 flex justify-center items-center z-50  '>
      {log===true? <img onClick={() => setLog(false)} className='absolute rounded-full top-5 right-5 bg-white p-2 h-[45px] cursor-pointer' src="/cross_icon.png" alt="" />   :<></>}
        <div className='relative bg-white rounded-lg shadow-lg p-6 w-96 '>
 {email === 'Login'? <div className='flex flex-col gap-5 '>
            <h1 className='text-2xl font-bold '>Login</h1>
            <input onChange={(e) => setEmail(e.target.value)} className='border border-gray-300 p-3 rounded-lg' required type="email" placeholder='Email' />
            <input className='border border-gray-300 p-3 rounded-lg' required type="password" placeholder='Password' />
            <button className='bg-black text-white w-full py-3 rounded-lg hover:bg-gray-700 hover:scale-105 hover:duration-300 hover:ease-in cursor-pointer'>Login</button>
            <div className='flex justify-center items-center gap-2'>
                <p>Don't have an account ?</p>
                <p onClick={() => setEmail('Signup')} className='text-blue-500 cursor-pointer'>Signup</p>
            </div>
        </div>:<div className='flex flex-col gap-5 '>
            <h1 className='text-2xl font-bold '>Sign Up</h1>
            <input className='border border-gray-300 p-3 rounded-lg' required type="text" placeholder='UserName' />
            <input onChange={(e) => setEmail(e.target.value)} className='border border-gray-300 p-3 rounded-lg' required type="email" placeholder='Email' />
            <input className='border border-gray-300 p-3 rounded-lg' required type="password" placeholder='Password' />
            <button className='bg-black text-white w-full py-3 rounded-lg hover:bg-gray-700 hover:scale-105 hover:duration-300 hover:ease-in cursor-pointer'>Create Account</button>
            <div className='flex justify-center items-center gap-2'>
                <p>Already have an account ?</p>
                <p onClick={() => setEmail('Login')} className='text-blue-500 cursor-pointer'>Login</p>
            </div>
        </div>}

            </div>
             </div>
  )
}

export default Login