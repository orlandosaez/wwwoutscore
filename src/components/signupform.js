import React from "react";
import { style } from "../js/style";
import Sociallink from "./sociallink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const SignupForm = () => {
  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    // Implement your sign-in logic here
    window.location.href = "/index";
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      <br />
      <h1 className="fw-bold" style={style.heading}>
        Sign Up
      </h1>
      <p className="h4 fw-light">Create a free account and join us.</p>
      <br />
      <br />
      <div className="mb-3 col-7 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <input
            type="email"
            className="form-control p-3"
            placeholder="Enter email address here"
            id="email"
            required
          />
        </div>
      </div>
      <div className="mb-1 col-7 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faLock} />
          </span>
          <input
            type="password"
            className="form-control p-3"
            placeholder="Enter Your Password here"
            id="password"
            required
          />
        </div>
      </div>
      <div className="mb-1 col-7 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faLock} />
          </span>
          <input
            type="password"
            className="form-control p-3"
            placeholder="Retype Your Password here"
            id="password"
            required
          />
        </div>
      </div>
      <div className="mb-3 col-7 text-end mx-auto">
        <Link to="/forgetpass">Forget Password?</Link>
      </div>
      <button type="submit" className="btn  px-5 mx-auto" style={style.button}>
        Sign Up
      </button>
      <br />
      <br />
      <br />
      <Sociallink heading={'SignIn now'} route={'/signin'} />
    </form>
  );
};

export default SignupForm;
