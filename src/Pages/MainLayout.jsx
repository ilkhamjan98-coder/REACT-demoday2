import { Navbar } from '@material-tailwind/react'
import React from 'react'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div>

<Navbar/>
<Outlet/>




    </div>
  )
}

export default MainLayout