import React,{useEffect} from "react";
// import "./SignInPage.css"; // Import the CSS file for styling
import loginimg from "../assest/img/Login.png";
import SignInForm from "./SignInForm";
import { style } from "../js/style";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";


const SignInPage = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if(user.auth_token !== null){
      navigate("/dashboard");
    }
  }, []);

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
        <SignInForm />
      </div>
      <div style={style.div} className="d-none d-md-block"> </div>
    </div>
  );
};

export default SignInPage;
