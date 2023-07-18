import React from "react";
import forgetpassimg from "../assest/img/Forget Password.png";
import Forgetpassform from "./forgetpassform";
import { style } from "../js/style";
const forgetpasspage = () => {
  return (
    <div
      className="sign-in-page row align-items-center"
      style={style.signinbody}
    >
      <div style={style.div} className="d-none d-md-block"> </div>

      <div className="image-container col-lg-6 col-md-6 col-12  d-none d-md-block d-sm-none">
        {/* Add your image here */}
        <img src={forgetpassimg} className="img-fluid" alt="Background" />
      </div>
      <div className="form-container col-lg-5 col-md-5 col-12 ">
        {/* Add your sign-in form component here */}
        <Forgetpassform />
      </div>
      <div style={style.div} className="d-none d-md-block"> </div>
    </div>
  );
};

export default forgetpasspage;
