import React from 'react'

function Main() {
  return (
    <div className="border sm:min-w-157.5 rounded-xl mb-6 lg:mb-0">
        <div className='p-3'>
          <div className='flex justify-between items-center'>
            <div className='flex gap-5 items-center'>
              <button className='border rounded-4xl px-3 py-0.5'>All categories</button>
              <div className='flex items-center gap-1'>
                <input type="checkbox" id='check' />
                <label htmlFor="check">Hide Mastered</label>
              </div>
            </div>
            <button className='border rounded-4xl px-3 py-0.5'>Shuffle</button>
          </div>
          <div className='border rounded-2xl flex items-center justify-center min-h-70 mt-7'>
            <h1 className='text-4xl font-bold'>What does HTML stand for?</h1>
          </div>
          <div className='flex justify-center gap-5 mt-5'>
            <button className='border rounded-4xl px-3 py-0.5'>Already Mastered</button>
            <button className='border rounded-4xl px-3 py-0.5'>Reset Progress</button>
          </div>
          <div className='flex justify-between mt-5'>
            <button className='border rounded-4xl px-3 py-0.5'>Previous</button>
            <p>Card 1 of 40</p>
            <button className='border rounded-4xl px-3 py-0.5'>Next</button>
          </div>
        </div>
    </div>
  )
}

export default Main
