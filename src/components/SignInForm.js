import React from "react";
import { style } from "../js/style";
import Sociallink from "./sociallink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDisplay, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { userActions } from "./Redux/userslice";
import axios from "axios";

const SignInForm = () => {

  const dispatch = useDispatch();



  const handleSubmit = async (event) => {
  // Handle form submission
    event.preventDefault();

    const data = JSON.stringify({
      email: event.target.email.value,
      password: event.target.password.value,
    });

    const config = {
      method: 'post', // Use 'post' for login requests
      maxBodyLength: Infinity,
      url: 'http://www.outscore.com/api/login',
      headers: {
        'Content-Type': 'application/json',
      },
      data: data,
    };

    try {
      const response = await axios.request(config);
      console.log(JSON.stringify(response.data.auth_token));
      dispatch(userActions.setAuthToken(response.data.auth_token));
      window.location.href= "/dashboard";
      // dispatch(userActions.setAuthToken(response.data.token));
    } catch (error) {
      console.log(error);
    }

    // Implement your sign-in logic here
    // console.log(event.target.email.value);

    // console.log(userActions);
    // dispatch(userActions.setUserInfo({email:event.target.email.value}));





    
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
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
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faLock} />
          </span>
          <input
            type="password"
            className="form-control p-3"
            placeholder="Enter Password"
            id="password"
            required
          />
        </div>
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
