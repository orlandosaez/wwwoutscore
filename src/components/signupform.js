import React, { useEffect, useState } from "react";
import { style } from "../js/style";
import Sociallink from "./sociallink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  validateEmail,
  validatePassword,
  wrongEmailMessage,
  wrongPasswordMessage,
} from "./Validations/validation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const SignupForm = () => {
  const navigate = useNavigate();
  const [city, setcity] = useState("");
  const [country, setcountry] = useState("");
  const [state, setstate] = useState("");
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        console.log(position.coords.latitude, position.coords.longitude);
        await axios
          .get(
            `https://us1.locationiq.com/v1/reverse?key=pk.53366cb9c6abb1eceb25965a37306fb8&lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`
          )
          .then((res) => {
            // console.log(res.data)
            setcity(res.data.address.city);
            setcountry(res.data.address.country);
            setstate(res.data.address.state);
          })
          .catch((err) => {
            console.log(err);
          });

        console.log(city, country, state);
      });
    }
  }, []);
  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();


    console.log(event.target.confirmpassword.value);
    if (
      validateEmail(event.target.email.value) &&
      validatePassword(event.target.password.value) &&
      validatePassword(event.target.confirmpassword.value)
    ) {
      if (event.target.password.value !== event.target.confirmpassword.value) {
        toast.error("Password and Confirm Password does not match", {
          position: toast.POSITION.TOP_RIGHT,
        });
        return;
      } else {
        const data = JSON.stringify({
          email: event.target.email.value,
          password: event.target.password.value,
          // city: city === "" ? event.target.city.value : city,
          // country: country === "" ? event.target.country.value : country,
          // state: state === "" ? event.target.state.value : state,
          city:city,
        country:country,
        state:state
        });

        const config = {
          method: "post", // Use 'post' for login requests
          maxBodyLength: Infinity,
          url: "https://www.outscore.com/api/signup",
          headers: {
            "Content-Type": "application/json",
          },
          data: data,
        };

        // console.log(data);

        try {
          const response = await axios.request(config);
          console.log(JSON.stringify(response.data));
          toast.success("Account Created Successfully", {
            position: toast.POSITION.TOP_RIGHT,
          })
          setTimeout(() => {
            navigate("/signin");
          }, 1500);
          // dispatch(userActions.setAuthToken(response.data.token));
        } catch (error) {
          console.log(error);
        }
      }
    } else if (!validateEmail(event.target.email.value)) {
      toast.error(wrongEmailMessage, {
        position: toast.POSITION.TOP_RIGHT,
      });
    } else if (
      !validatePassword(event.target.password.value) ||
      !validatePassword(event.target.confirmpassword.value)
    ) {
      toast.error(wrongPasswordMessage, {
        position: toast.POSITION.TOP_RIGHT,
      });
    }

    // Implement your sign-in logic here
    // window.location.href = "/index";
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-2 text-center py-4 bg-white  "
      style={style.signin}
    >
      <ToastContainer />
      <h2 className="fw-bold" style={style.heading}>
        Sign Up
      </h2>
      <p className="h5 fw-light">Create a free account and join us.</p>
      <br />
      <div className=" col-10 mx-auto">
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
            type={showPassword1 ?"text":"password"}
            className="form-control p-3"
            placeholder="Enter Password"
            id="password"
            name="password"
            required
          />
          <span className="input-group-text" onClick={() => setShowPassword1(!showPassword1)}>
            <FontAwesomeIcon icon={showPassword1 ? faEyeSlash : faEye} />
          </span>

        </div>
      </div>
      <div className="mb-1 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "}
            <FontAwesomeIcon icon={faLock} />
          </span>
          <input
            type={showPassword2?"text":"password"}
            className="form-control p-3"
            placeholder="Retype Password"
            id="confirmpassword"
            name="confirmpassword"
            required
          />
          <span className="input-group-text" onClick={() => setShowPassword2(!showPassword2)}>
            <FontAwesomeIcon icon={showPassword2 ? faEyeSlash : faEye} />
          </span>
          
        </div>
      </div>

      {/* <div className="mb-1 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "} */}
            {/* <FontAwesomeIcon icon={faLock} /> */}
          {/* </span>
          <input
            type="text"
            className="form-control p-3"
            placeholder="Enter Country"
            id="country"
          />
        </div>
      </div> */}

      {/* <div className="mb-1 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "} */}
            {/* <FontAwesomeIcon icon={faLock} /> */}
          {/* </span>
          <input
            type="text"
            className="form-control p-3"
            placeholder="Enter State"
            id="state"
          />
        </div>
      </div> */}

      {/* <div className="mb-1 col-10 mx-auto">
        <div className="input-group mb-3">
          <span className="input-group-text">
            {" "} */}
            {/* <FontAwesomeIcon icon={faLock} /> */}
          {/* </span>
          <input
            type="text"
            className="form-control p-3"
            placeholder="Enter City"
            id="city"
          />
        </div>
      </div> */}
      <div className="mb-3 col-10 text-end mx-auto">
        <Link to="/forgetpass">Forgot Password?</Link>
      </div>
      <button type="submit" className="btn  px-5 mx-auto" style={style.button}>
        Sign Up
      </button>
      <br />
      <br />
      <Sociallink heading={"Sign In now"} route={"/signin"} />
    </form>
  );
};

export default SignupForm;
