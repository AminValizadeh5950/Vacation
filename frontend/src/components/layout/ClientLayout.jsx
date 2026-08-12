import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Outlet } from 'react-router-dom'

function ClientLayout() {
  return (
    <div className='container m-auto'>
      {/* header */}
      <Header />
      {/* main content */}
      <main>
        <Outlet />
      </main>
      {/* footer */}
      <Footer />
    </div>
  )
}

export default ClientLayout
