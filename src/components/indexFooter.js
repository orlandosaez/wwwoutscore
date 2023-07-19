import React from "react";
import { style } from "../js/style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
const indexFooter = () => {
  return (
    <footer className="footer">
      {/* Add your footer content here */}
      <div className="d-flex bd-highlight">
        <div className="flex-grow-1 bd-highlight p-2">
          <p style={{ fontSize: "16px" }} className="text-light">All Rights Reserved © 2023. Leadership in Agronomy Management.</p>
        </div>

        <div className=" px-2 bd-highlight">
          <FontAwesomeIcon icon={faInstagram} style={style.socialicons} />
        </div>
        <div className="px-3 bd-highlight">
          <FontAwesomeIcon icon={faFacebook} style={style.socialicons} />
        </div>
        <div className=" px-2 bd-highlight">
          <FontAwesomeIcon icon={faTwitter} style={style.socialicons} />
        </div>
       
      </div>
    </footer>
  );
};
export default indexFooter;
