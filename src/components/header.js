import React from 'react'
import avatar from '../assest/img/avatar.png'
import { Link } from 'react-router-dom'
import hamburger from "../assest/img/hamburger.svg"


export default function PageTopNav() {
  return (
    <div 
    className='row  align-items-center px-4 py-2 '
    style={{ 
        backgroundColor: '#168356',
        minwidth:'100vw',
     }}>
      <div className='col d-sm-block d-md-none'>
      <img
              src={hamburger}
              alt="hamburger"
              className="ml-auto bd-highlight"
              id="hamburger"
            />
      </div>
       <div className='col d-flex justify-content-end'>
        <img src={avatar} alt='avatar' className='pe-5'/>
        
        </div>
    </div>
  )
}
