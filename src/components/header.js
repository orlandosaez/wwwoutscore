import React from 'react'
import avatar from '../assest/img/avatar.png'
import { Link } from 'react-router-dom'
import hamburger from "../assest/img/hamburger.svg"
import Dropdown from 'react-bootstrap/Dropdown';
import './style.css'
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "./dashboard";
import { userActions } from './Redux/userslice';
import { useNavigate } from 'react-router-dom';


export default function PageTopNav({setchat,setShowModal}) {
  const auth_token = useSelector((state) => state.user.auth_token);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  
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
        <Dropdown.Item className='text-light sidebar-text' onClick={()=>{
          setchat([])
        }} href="#/action-1">Reset Chat</Dropdown.Item>
        <Dropdown.Item href="#/action-2" className='text-light'>FAQ</Dropdown.Item>
        <Dropdown.Item href="#/action-3" className='text-light'>Help</Dropdown.Item>
        <Dropdown.Item href="#/action-4" className='text-light' onClick={()=>setShowModal(true)}>Change Location</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>


      </div>
       <div className='col d-flex justify-content-end'>
       <Dropdown>
      <Dropdown.Toggle style={{ 
        backgroundColor: '#168356',
        border:'none',
       }} variant="success" id="dropdown-basic">
        <img src={avatar} alt='avatar' className='img-fluid'
        style={{
          width:'40px',
          height:'40px',
        }}
        />
      </Dropdown.Toggle>

      <Dropdown.Menu style={{ 
        // backgroundColor: '#168356',
       }} >
        {/* <Dropdown.Item href="#/action-2" >View Profile</Dropdown.Item> */}
        <Dropdown.Item onClick={()=>{
          logout(auth_token);
          dispatch(userActions.forgetUserInfo());
          // navigate("/signin"); 
        }} href="#/action-3" >Logout</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
        
       
        
        </div>
    </div>
  )
}
