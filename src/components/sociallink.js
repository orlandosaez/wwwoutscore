import React from "react";
import { style } from "../js/style";
import google from "../assest/img/google 1.png";
import facebook from "../assest/img/facebook 1.png";
const sociallink = () => {
    return (
        <div>
        <div className="row col-7 mx-auto">
        <div className="col">
          <hr />
        </div>
        <div className="col-auto  ">or</div>
        <div className="col">
          <hr />
        </div>
      </div>
      <br />
      <div className="d-flex justify-content-center mb-3 col-7 mx-auto border p-3">
        <img
          src={google}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
        <p>
          Login with <span className="fw-bold">Google</span>
        </p>
      </div>
      <div className="d-flex justify-content-center mb-3 col-7 mx-auto border p-3">
        <img
          src={facebook}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
        <p>
          Login with <span className="fw-bold">Facebook</span>
        </p>
      </div>
      <br />
      <div className="mb-3 col-7 mx-auto">
        <p className="text-end ">
          Don’t Have an account?
          <a href=""> Signup Now.</a>
        </p>
      </div>
      </div>
    );
  };
  
  export default sociallink;
  