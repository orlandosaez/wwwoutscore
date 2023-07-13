import React from 'react'
import logo from "../assest/img/logo.png";
import { hamburger } from './hamburger'
import avatar from '../assest/img/avatar.png'
import { useState } from 'react'
// import Modal from 'react-modal'

export default function PageTopNav({heading}) {
    const [showModal, setShowModal] = useState(false);
    const closeModal = () => {
        setShowModal(false);
    }
    const openModal = () => {
        setShowModal(true);
    }

    const ModalBackground = () => {
    <div>hamz</div>
    }
  return (
    <div>
        <div className="d-flex col-lg-11 col-md-10 col-12 ">
            <h3 className='fa fa-bars d-sm-block d-md-none mt-3 ' 
            onClick={()=>hamburger()}
            >
                
            </h3>
                <div className="me-auto p-3 ">
                    <img src={logo} alt='logo' className='d-md-none' />
                    <h1 className="fw-bold d-none d-md-block d-sm-none">{heading}</h1>
                </div>
                
                <div className="p-3 ">            
                    <a href="#" ><i style={{ height:"20%", width:"20%" }} className="fa-solid fa-magnifying-glass"></i></a>
                </div>

                <div className="p-3" >
                    <a href="#"><i className="fa-regular fa-bell" ></i></a>
                </div>

                <div className=" p-2 nav-link rounded-4" onClick={()=>{
                    {/* // openModal() */}
                }}>
                    <img src={avatar} alt="fkm" style={{ maxHeight:'7vh', maxWidth:'7vh' }}></img>
                    <b className='d-none d-md-inline d-sm-none p-3'>Muhammad</b><i className='fa fa-angle-down d-none d-md-inline d-sm-none'></i>
                </div>
                {/* <div> 
      <Modal
        isOpen={showModal}
        onRequestClose={closeModal}
        contentLabel="Dropdown Modal"

      > */}
        {/* Modal content here */}
        {/* <h2>Dropdown Modal</h2>
        <p>This is the content of the dropdown modal.</p>
        <button onClick={closeModal}>Close Modal</button>
      </Modal>
    </div>                   */}
        </div>
        <h3>
            <b className='d-md-none d-sm-block'>
                Profile
                </b>
        </h3>
        <br />
        <br />

        
        
    </div>
  )
}
