import React from 'react'
import TopBar from '../layout/TopBar'
import Navbar from './navbar'

function Header() {
  return (
    <header className='border-b border-b-gray-200'>
      <TopBar />
      <Navbar />
      {/* cart drawer */}
    </header>
  )
}

export default Header
