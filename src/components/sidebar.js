import React from 'react';
import reseticon from '../assest/img/reseticon.svg'
import faqicon from '../assest/img/faqicon.svg'
import helpicon from '../assest/img/helpicon.svg'
import logo from '../assest/img/logo.png'
import  hamburger  from '../assest/img/hamburger.svg';
import locationicon from '../assest/img/locationicon.svg'

const styles = {
  dpnone:{
    display: 'none !important',
  }
}

function Sidebar({children}) {
  const handleHamburger = () =>{
    if(document.getElementById('smallsidebar').classList.contains('d-none')){
      document.getElementById('smallsidebar').classList.remove('d-none')
      document.getElementById('sidebar').classList.add('d-none')
    } 
    else{
      document.getElementById('smallsidebar').classList.add('d-none')
      document.getElementById('sidebar').classList.remove('d-none')
    }
  }

  
  return (
    <div className='row' >


    <div className=" sidebar col-3 col-md-1 d-flex align-item-end d-none flex-column " style={{ 
            backgroundColor: '#168356',
            height:'100vh',
            //dont display it
          }}
          id='smallsidebar'
          >
            <div className='d-flex bd-highlight align-items-center px-4 py-2 '>

              <div style={{ 
                padding: '2vh',
              }} className='hamburger' onClick={()=>handleHamburger()} >
              <img src={hamburger}  alt="hamburger" className='ml-auto bd-highlight' id='hamburger' />

              </div>
              
            </div>
            

            <div className='py-5 my-5'>
            <ul>
              <li className='d-flex'>
                <img src={reseticon} className='px-2 py-3' alt="reseticon" />
              </li>
              <li className='d-flex'>
                <img src={faqicon} alt="reseticon" className='px-2 py-3' />
              </li>
              <li className='d-flex'>
                <img src={helpicon} alt="reseticon" className='px-2 py-3' />
              </li>
            </ul>

            </div>
              
            <div className=' d-flex mt-auto p-2'>
          <img src={locationicon} className='px-4 py-3' alt='locicon' />
         
        </div>
          </div>





      <div className="  sidebar col-7 col-md-3 d-flex align-item-end flex-column" style={{ 
        backgroundColor: '#168356',
        height:'100vh',
        // position: 'absolute',
        // zIndex: '1',
        //dont display it
        // display: 'none',
      }}
      id='sidebar'
      >
        <div className='d-flex bd-highlight align-items-center px-4 py-2 '>
          <img src={logo} alt="logo" className='rounded-circle ' style={{width:'50px', height:'50px'}} />
          <h3 className='text-light p-2 flex-grow-1 bd-highlight'>LAIM</h3>

          <div style={{ 
            padding: '2vh',
            // backgroundColor: 'blue',
           }} className='hamburger'  onClick={()=>handleHamburger()}>
          <img src={hamburger} alt="hamburger" className='ml-auto bd-highlight' id='hamburger' />

          </div>
          
        </div>
        

        <div className='py-5 my-5'>
        <ul>
          <li className='d-flex'>
            <img src={reseticon} alt="reseticon" />
            <h3 className='p-2 text-light'>Reset Chat</h3>
          </li>
          <li className='d-flex'>
            <img src={faqicon} alt="reseticon" />
            <h3 className='p-2 text-light'>FAQ</h3>
          </li>
          <li className='d-flex'>
            <img src={helpicon} alt="reseticon" />
            <h3 className='p-2 text-light'>Help</h3>
          </li>
        </ul>

        </div>
        <div className=' d-flex mt-auto p-2'>
          <img src={locationicon} />
          <h3 className='text-light pt-2 px-3' >Alaska, USA</h3> {/* update this line */}
         
        </div>
        <a href='#' className='text-dark px-5'>Change Location</a>
        
      </div>
      <div className='col p-0 m-0'>
        {children}
      </div>
    </div>
  );
}

export default Sidebar;

