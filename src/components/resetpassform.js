import React,{useState} from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope , faEye, faEyeSlash} from "@fortawesome/free-solid-svg-icons";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { validatePassword, wrongPasswordMessage } from "./Validations/validation";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
const Resetpassform = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    console.log(validatePassword( e.target.password.value ) && validatePassword( e.target.confirmpassword.value ));
    if( validatePassword( e.target.password.value ) && validatePassword( e.target.confirmpassword.value )){
      // console.log("hello");
      try {
        const data = JSON.stringify({
          password: e.target.password.value,
          confirmPassword: e.target.confirmpassword.value,
        });

        console.log(
          token
          )
  
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: `https://www.outscore.com/api/reset-password?authentication_token=${token}`,
          headers: { 
            'Content-Type': 'application/json'
          },
          data : data
        };
        
        axios.request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data));
          if(response.data.Status === "Successful"){
            toast.success(response.data.Message, {
              position: toast.POSITION.TOP_RIGHT
            });  

            console.log(response.data.Status);
            setTimeout(() => {
              navigate("/signin");
            }, 1500);
          }
          else{
            toast.error(response.data.Message, {
              position: toast.POSITION.TOP_RIGHT
            });
          }
          
          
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
    console.log(e.target.password.value);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border rounded-2 text-center py-5 bg-white  "
      style={style.signin}
    >
      <ToastContainer />
      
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
            type={showPassword1 ? 'text' : 'password'}
            className="form-control p-3"
            placeholder="New Password "
            id="password"
            name="password"
            required
          />
           <span className="input-group-text" onClick={()=>{
              setShowPassword1(!showPassword1);
            
           }}>
              <FontAwesomeIcon icon={showPassword1 ? faEyeSlash : faEye} />
            </span>
          
        </div>
      </div>
      <div className="mb-3 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faEnvelope} />
          </span>
          <input
            type={showPassword2 ? 'text' : 'password'}
            className="form-control p-3"
            placeholder="Confirm Password"
            id="confirmpassword"
            name="confirmpassword"
            required
          />
          <span className="input-group-text" onClick={()=>{
              setShowPassword2(!showPassword2);
            
           }}>
              <FontAwesomeIcon icon={showPassword2 ? faEyeSlash : faEye} />
            </span>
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
