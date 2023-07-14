import React from 'react'
import avatar from '../assest/img/avatar.png'
import { Link } from 'react-router-dom'


export default function PageTopNav() {
  return (
    <div 
    className='d-flex justify-content-end align-items-center px-4 py-2 '
    style={{ 
        backgroundColor: '#168356',
        minwidth:'100vw',
     }}>
       
        <img src={avatar} alt='avatar' className='pe-5'/>
        
        
    </div>
  )
}
