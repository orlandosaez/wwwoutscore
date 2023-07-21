import React from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router-dom";
import axios from "axios";

const Resetpassform = () => {
  const { token } = useParams();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = JSON.stringify({
        password: e.target.password.value,
        confirmPassword: e.target.confirmpassword.value,
      });

      const config = {
        method: 'post', // Use 'post' instead of 'get' as you are sending data
        maxBodyLength: Infinity,
        url: `http://www.outscore.com/api/reset-password?authentication_token=${token}`,
        headers: {
          'Content-Type': 'application/json',
        },
        data: data,
      };

      const response = await axios.request(config);
      alert(JSON.stringify(response.data.Message));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      
      <br /><br />
      <h1 className="fw-bold" style={style.heading}>
      Change Password
      </h1>
      <p className="h4 fw-light">Enter your new password.</p>
      <br />
      <br />
      <div className="mb-3 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <input
            type="password"
            className="form-control p-3"
            placeholder="New Password "
            id="password"
            name="password"
            required
          />
        </div>
      </div>
      <div className="mb-3 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <input
            type="password"
            className="form-control p-3"
            placeholder="Confirm Password"
            id="confirmpassword"
            name="confirmpassword"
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
    </form>
  );
};

export default Resetpassform;
