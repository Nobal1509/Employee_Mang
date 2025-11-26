import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const Header = (props) => {
  const [userData , setUserData] = useContext(AuthContext);

const logOutUser = ()=>{
  localStorage.setItem('logged in user','');
  props.changeUser('')
  // window.location.reload()
}

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello, <br />welcome </h1>
      <button onClick={logOutUser} className='bg-red-400 text-lg font-medium text-white px-5 py-2 rounded-4xl'>Log out</button>
    </div>
  )
}

export default Header
