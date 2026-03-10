import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Pages/Layout'
import Products from './Pages/Products'
import Moreinfo from './Pages/Moreinfo'
import Edit from './Pages/Edit'
import Creatproduct from './Pages/Creatproduct'
import MainLayout from './Pages/MainLayout'
const App = () => {
  return (
    <div>
      <Routes >
        <Route path='/' element={<Layout />}>
        <Route path='/' element={<Products />} />
        <Route path='/more/:id' element={<Moreinfo />} />
        <Route path='/create' element={<Creatproduct />} />
        <Route path='/edit/:id' element={<Edit />} />
        </Route>
      </Routes>
    </div>
  )
}






export default App