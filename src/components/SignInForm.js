import React,{useState} from "react";
import { style } from "../js/style";
import Sociallink from "./sociallink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { userActions } from "./Redux/userslice";
import axios from "axios";
import { validateEmail, validatePassword, wrongEmailMessage, wrongPasswordMessage } from "./Validations/validation";
import { toast, ToastContainer } from "react-toastify";
import { faEnvelope,faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";

import 'react-toastify/dist/ReactToastify.css';

const SignInForm = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

const handleShowPassword = () => {
  setShowPassword(!showPassword);
};




  const handleSubmit = async (event) => {
  // Handle form submission
    event.preventDefault();

    // console.log(validateEmail( event.target.email.value ));

    if(validateEmail( event.target.email.value ) && validatePassword( event.target.password.value )){

      const data = JSON.stringify({
        email: event.target.email.value,
        password: event.target.password.value,
      });
  
      const config = {
        method: 'post', // Use 'post' for login requests
        maxBodyLength: Infinity,
        url: 'https://www.outscore.com/api/login',
        headers: {
          'Content-Type': 'application/json',
        },
        data: data,
      };
  
      try {
        const response = await axios.request(config);
        console.log(JSON.stringify(response.data.auth_token));
        dispatch(userActions.setAuthToken(response.data.auth_token));
        dispatch(userActions.setChat([]));
        toast.success("Login Successful", {
          position: toast.POSITION.TOP_RIGHT
        });
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } catch (error) {
        console.log(error);
        toast.error(error.response.data.message, {
          position: toast.POSITION.TOP_RIGHT
        });
        
      }

      }
      else if(!validateEmail( event.target.email.value ) ){
        toast.error(wrongEmailMessage, {
          position: toast.POSITION.TOP_RIGHT
        });
      }

      else{
        toast.error(wrongPasswordMessage, {
          position: toast.POSITION.TOP_RIGHT
        });
      }
    
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      <ToastContainer />
      <h1 className="fw-bold" style={style.heading}>
        Sign In
      </h1>
      <p className="h4 fw-light">Welcome! Login to existing Account</p>
      <br />
      <div className="mb-3 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <input
            type="email"
            className="form-control p-3"
            placeholder="Email address"
            id="email"
            required
          />
        </div>
      </div>
      <div className="mb-1 col-10 mx-auto">

        {/* return ( */}
          <div className="input-group mb-3">
            <span className="input-group-text">
              <FontAwesomeIcon icon={faLock} />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-control p-3"
              placeholder="Enter Password"
              id="password"
              required
            />
            <span className="input-group-text" onClick={handleShowPassword}>
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </span>
          </div>
        {/* ); */}
      </div>
      <div className="mb-3 col-10 text-end mx-auto">
        <Link to="/forgetpass">Forgot Password?</Link>
      </div>
      {/* <Link to="/dashboard"> */}
      <button type="submit" className="btn  px-5 mx-auto" style={style.button}>
        Log In
      </button>
      {/* </Link> */}
      <br />
      <br />
      <Sociallink heading={"Sign Up Now"} route={"/signup"} />
    </form>
  );
};

export default SignInForm;
