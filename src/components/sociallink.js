import React from "react";
import { style } from "../js/style";
import google from "../assest/img/google 1.png";
import facebook from "../assest/img/facebook 1.png";
import { Link } from "react-router-dom";
import { useEffect } from "react";
const Sociallink = ({heading, route}) => {

    useEffect(() => {
      // google.accounts.id.initialize(
      //   {
      //     client_id:"385773242209-ppqlnsr20j4c5qvfc6e0282h52q5ulqd.apps.googleusercontent.com",
      //     callback: handleCredentialResponse,


      // )
    }, []);

    const handleCredentialResponse = (response) => {
      if (response.credential) {
        // Send the credential to your auth backend.
        console.log(response.credential);
      }
    };

    return (
        <div>
        <div className="row col-7 mx-auto">
        <div className="col">
          <hr />
        </div>
        <div className="col-auto  ">or login with</div>
        <div className="col">
          <hr />
        </div>
      </div>
      <div className="d-flex justify-content-center mb-3 col-7 mx-auto p-3">
        <img
          src={google}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
        <img
          src={facebook}
          alt="Background"
          className="px-3"
          style={style.facebook}
        />
      </div>
      
      <div className="mb-3 col-lg-10 col-12 mx-auto">
        <p className=" ">
          Don’t Have an account?
          <Link to={route}> {heading}</Link>
        </p>
      </div>
      </div>
    );
  };
  
  export default Sociallink;
  