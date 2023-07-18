import React from "react";
import { style } from "../js/style";
import google from "../assest/img/google 1.png";
import facebook from "../assest/img/facebook 1.png";
import { Link } from "react-router-dom";

const sociallink = ({heading, route}) => {
    return (
        <div>
        <div className="row col-7 mx-auto">
        <div className="col">
          <hr />
        </div>
        <div className="col-auto  ">or login with</div>
        <div className="col">
          <hr />
        </div>
      </div>
      <div className="d-flex justify-content-center mb-3 col-7 mx-auto p-3">
        <img
          src={google}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
        <img
          src={facebook}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
      </div>
      
      <div className="mb-3 col-lg-10 col-12 mx-auto">
        <p className=" ">
          Don’t Have an account?
          <Link to={route}> {heading}</Link>
        </p>
      </div>
      </div>
    );
  };
  
  export default sociallink;
  