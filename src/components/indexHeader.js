import React from "react";
import logo from "../assest/img/logo.png";
import "./style.css"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
const IndexHeader = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  const checkifLoggedIn = () => {
    //check if auth_token is present
    if (user.auth_token !== null) {
      //if present redirect to dashboard
      console.log("logged in")
      // window.location.href = "/dashboard";

      navigate("/dashboard");
    } else {
      //if not present redirect to signin
      console.log("not logged in")
      // window.location.href = "/signin
      navigate("/signin");
    }


  }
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
        {/* <Link to='/signin'> */}
          <button onClick={checkifLoggedIn} type="btn" className="btn  px-4 text-white border">
            Login
          </button>
          {/* </Link> */}
        </div>
        <div className="my-auto px-2 bd-highlight">
          <Link to='/faq'>
            <button type="btn" className="btn  px-4 text-white border">
              FAQ
          </button>
          </Link>
        </div>
      </div>
      
    </header>
  );
};

export default IndexHeader;
