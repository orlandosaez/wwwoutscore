import React from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
const forgetpassform = () => {
  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    // Implement your sign-in logic here
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      <br /><br />
      <br />
      <br /><br />
      <br />
      <br />
      <h1 className="fw-bold" style={style.heading}>
      Forget Password
      </h1>
      <p className="h4 fw-light">Don’t worry. Enter your email to reset password.</p>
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
      <br/>
      <button type="submit" className="btn  px-5 mx-auto" style={style.button}>
        Send
      </button>
      <br /><br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </form>
  );
};

export default forgetpassform;
