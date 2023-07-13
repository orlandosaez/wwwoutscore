import React from "react";
import logo from "../assest/img/logo.png";
import "./style.css"
const indexHeader = () => {
  return (
    <header className="header">
      {/* Add your header content here */}
      <div className="d-flex bd-highlight">
        <div className="flex-grow-1 bd-highlight p-2">
          <img src={logo} className="img-fluid" alt="Background" />
        </div>
        <div className="my-auto px-2 bd-highlight">
          <button type="btn" className="btn  px-4 text-white border">
            FAQ
          </button>
        </div>
        <div className="my-auto px-2 bd-highlight">
          <button type="btn" className="btn  px-4 text-white border">
            Register
          </button>
        </div>
      </div>
      
    </header>
  );
};

export default indexHeader;
