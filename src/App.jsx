import { useState } from 'react'
import React from 'react'
import {Routes, Route, Link} from 'react-router-dom';
import Backet from './Pages/Backet';
import Description from './Pages/Description';
import Main from './Pages/Main';
export default function App() {
  return (
    <>
    <div className='d-flex flex-row mb-3 gap-3 bg-dark text-light user-select-none'>
      <Link className='text-light text-decoration-none' to="/">Главная страница</Link>
      <Link className='text-light text-decoration-none' to="/backet">Корзина</Link>
      <Link className='text-light text-decoration-none' to="/about">О нас</Link>
    </div>
    <Routes>
      <Route path='/' element={ <Main></Main>}></Route>
      <Route path='/backet' element={ <Backet></Backet>}></Route>
      <Route path='/about' element={ <Description></Description>}></Route>
    </Routes>
    </>
  )
}

