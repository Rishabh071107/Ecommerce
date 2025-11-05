import { useState } from 'react';
import '../Css/App.css';
import { Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Cart from './Cart';
import Login from './Login';
import Signup from './Signup';
import Shopping from './Shopping';

function App() {
  const [search, setSearch] = useState('');

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path='/Home' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<Signup />} />
        <Route path='/Shopping' element={<Shopping search={search} />} />
      </Routes>
    </>
  );
}

export default App;


