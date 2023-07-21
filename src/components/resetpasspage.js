import React,{useEffect} from "react";
// import "./SignInPage.css"; // Import the CSS file for styling
import loginimg from "../assest/img/Login.png";
import Resetpassform from "./resetpassform";
import { style } from "../js/style";
import { useParams } from "react-router-dom";

const ResetpassPage = () => {
  const { token } = useParams();
  useEffect(() => {
    console.log(token);
  }, [token]);
  
  return (
    <div
      className="sign-in-page row align-items-center"
      style={style.signinbody}
    >
      <div style={style.div} className="d-none d-md-block"> </div>

      <div className="image-container col-lg-6 col-md-6 col-12  d-none d-md-block d-sm-none">
        {/* Add your image here */}
        <img src={loginimg} className="img-fluid" alt="Background" />
      </div>
      <div className="form-container col-lg-5 col-md-5 col-12 ">
        {/* Add your sign-in form component here */}
        <Resetpassform />
      </div>
      <div style={style.div} className="d-none d-md-block"> </div>
    </div>
  );
};

export default ResetpassPage;
