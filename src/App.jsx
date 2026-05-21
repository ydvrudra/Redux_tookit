import React from 'react'
import Header from './components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import Cart from './features/cart/Cart';


function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      <Route path={'/'} element = {<Home/>}/>
      <Route path= {'/cart'} element = { <Cart/> }/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
