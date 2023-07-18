import React from "react";
import IndexHeader from "./indexHeader";
import IndexFooter from "./indexFooter";
import { style } from "../js/style";
import AnimatedText from "./animated";
import { Link } from "react-router-dom";
const index = () => {
  return (
    <div className=" dashboard " style={style.button}>
      <div className=" container">
        <IndexHeader />
        <br />
        <br />
        <div className=" content  rounded-5 " style={style.dashboardcontent}>
          {/* Add your dashboard content here */}
          <div className="row">
            <div className="col-1"></div>
            <div className="col-10">
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block" />
              <br className="d-none d-md-block"/>
              <br />
              <br />
              <h1 className="col-11">
                {" "}
                <AnimatedText />
              </h1>
              <br />
              <p>
                Meet Liam: your digital agronomy collaborator, boost the
                efficacy of your field productivity, and bring new ideas to
                uncover yield potential.
              </p>
              <p>
                Liam is an experiment that does not yet incorporate data about
                your specific farm and may give inaccurate responses. We
                appreciate you helping us make Liam better.
              </p>
              <br />
              <div className="d-flex flex-row-reverse bd-highlight">
                <div className="px-2 bd-highlight">
                  <Link to="/signin">
                    <button type="btn" className="btn  px-4 text-white border">
                      Login
                    </button>
                  </Link>
                </div>
                <div className="px-2 bd-highlight">
                  <Link to="/signup">
                    <button type="btn" className="btn  px-4 text-white border">
                      Register
                    </button>
                  </Link>
                </div>
              </div>
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block"/>
              <br />
              <br />
            </div>
            <div className="col-1"></div>
          </div>
        </div>
        <br />
        <br />
        <IndexFooter />
      </div>
    </div>
  );
};

export default index;
