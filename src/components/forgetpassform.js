import React from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast,ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { validateEmail, wrongEmailMessage  } from "./Validations/validation";
const Forgetpassform = () => {
  const navigate = useNavigate();
  const auth_token = useSelector((state) => state.user.auth_token);

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if(validateEmail(event.target.email.value)){
      try {
        const data = JSON.stringify({
          mail: event.target.email.value,
        });
  
        const config = {
          method: 'post', // Use 'post' instead of 'get' as you are sending data
          maxBodyLength: Infinity,
          url: 'https://www.outscore.com/api/forget-password',
          headers: {
            'Content-Type': 'application/json',
            Authorization:
              `Bearer ${auth_token}`,
          },
          data: data,
        };
  
         await axios.request(config).
         then((response) => {
          // console.log(response.data);
        //   toast.success('Success Notification !', {
        //     position: toast.POSITION.TOP_RIGHT
  
        // });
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
      toast.error(wrongEmailMessage, {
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
      <br /><br />
      <h1 className="fw-bold" style={style.heading}>
      Forget Password
      </h1>
      <p className="h4 fw-light">Don’t worry. Enter your email to reset password.</p>
      <br />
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
    </form>
  );
};

export default Forgetpassform;
