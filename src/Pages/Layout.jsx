import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../Components/Sidebar'
const Layout = () => {
  return (
    <div className='flex gap-20'>
        <Sidebar />
        <Outlet />
    </div>
  )
}

export default Layout