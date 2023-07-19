import React from 'react'
import avatar from '../assest/img/avatar.png'
import { Link } from 'react-router-dom'
import hamburger from "../assest/img/hamburger.svg"
import Dropdown from 'react-bootstrap/Dropdown';
import './style.css'


export default function PageTopNav() {
  return (
    <div 
    className='row  align-items-center px-4 py-2 '
    style={{ 
        backgroundColor: '#168356',
        minwidth:'100vw',
     }}>
      <div className='col d-sm-block d-md-none'>

      <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
          <img src={hamburger} alt='hamburger'/>
      </Dropdown.Toggle>

      <Dropdown.Menu style={{ 
        backgroundColor: '#168356',
       }} >
        <Dropdown.Item className='text-light sidebar-text' href="#/action-1">Reset Chat</Dropdown.Item>
        <Dropdown.Item href="#/action-2" className='text-light'>FAQ</Dropdown.Item>
        <Dropdown.Item href="#/action-3" className='text-light'>Help</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>


      </div>
       <div className='col d-flex justify-content-end'>
        <img src={avatar} alt='avatar' className='pe-5'/>
        
        </div>
    </div>
  )
}
