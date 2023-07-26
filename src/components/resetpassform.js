import React from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { validatePassword, wrongPasswordMessage } from "./Validations/validation";
import { useNavigate } from "react-router-dom";
const Resetpassform = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if( validatePassword( e.target.password.value ) && validatePassword( e.target.confirmpassword.value )){
      try {
        const data = JSON.stringify({
          password: e.target.password.value,
          confirmPassword: e.target.confirmpassword.value,
        });
  
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: `https://www.outscore.com/api/reset-password?authentication_token=${token}`,
          headers: { 
            'Content-Type': 'application/json'
          },
          data : data
        };
        
        await axios.request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data));
          toast.error('API problem! Will be resolved soon', {

            position: toast.POSITION.TOP_RIGHT

        });

          navigate("/signin");
        })
        .catch((error) => {
          console.log(error);
        });


      } catch (error) {
        console.log(error);
      }

    }
    else{
      toast.error(wrongPasswordMessage, {
        position: toast.POSITION.TOP_RIGHT
      });
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      {/* <ToastContainer /> */}
      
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
