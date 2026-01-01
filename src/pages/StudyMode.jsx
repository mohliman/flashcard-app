import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Main from '../components/Main.jsx'
import Stats from '../components/Stats.jsx'


function StudyMode() {
  return (
    <div className='px-4 mb-10'>
        <div className='max-w-5xl mx-auto mt-5'>
            <Navbar />
            <div className="lg:flex justify-between">
              <Main />
              <Stats />
            </div>
        </div>
    </div>
  )
}

export default StudyMode
