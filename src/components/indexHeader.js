import React from "react";
import logo from "../assest/img/logo.png";
import "./style.css"
import { Link } from "react-router-dom";
const indexHeader = () => {
  return (
    <header className="header">
      {/* Add your header content here */}
      <div className="d-flex bd-highlight">
        <div className="flex-grow-1 bd-highlight p-2">
          <Link to='/'>
            <img src={logo} className="img-fluid" alt="Background" />
          </Link>
          
        </div>
        <div className="my-auto px-2 bd-highlight">
        <Link to='/signin'><button type="btn" className="btn  px-4 text-white border">
            Login
          </button></Link>
        </div>
        <div className="my-auto px-2 bd-highlight">
          {/* <Link to='/signup'> */}
            <button type="btn" className="btn  px-4 text-white border">
              FAQ
          </button>
          {/* </Link> */}
        </div>
      </div>
      
    </header>
  );
};

export default indexHeader;
