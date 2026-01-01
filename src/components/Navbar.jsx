import React from 'react'
import logo from '../assets/images/logo-large.svg'

function Navbar() {
  return (
    <div className='flex items-center justify-between font-bold mb-5'>
        <img src={logo} alt="Logo" className='' />
        <div>
            <div className='flex gap-2 border rounded-4xl sm:px-1 sm:py-1'>
                <span className='bg-yellow-400 rounded-2xl sm:px-3 sm:py-1 border'>Study Mode</span>
                <span className='rounded-2xl sm:px-3 sm:py-1'>All Cards</span>
            </div>
        </div>
    </div>
  )
}

export default Navbar
