import React from "react";
import IndexHeader from "./indexHeader";
import IndexFooter from "./indexFooter";
import { style } from "../js/style";
import AnimatedText from "./animated";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  const checkifLoggedIn = () => {
    //check if auth_token is present
    if (user.auth_token !== null) {
      //if present redirect to dashboard
      console.log("logged in")
      // window.location.href = "/dashboard";

      navigate("/dashboard");
    } else {
      //if not present redirect to signin
      console.log("not logged in")
      // window.location.href = "/signin
      navigate("/signin");
    }


  }


  return (
    <div className=" dashboard " style={{ 
      background: "#168356",
      minHeight: "100vh",
     }}>
      <div className=" container-fluid p-md-5 p-sm-0">
        <IndexHeader />
        <br />
        <br />
        <div className=" content  rounded-5 " style={style.dashboardcontent}>
          {/* Add your dashboard content here */}
          <div className="row px-5" style={{  }}>
            {/* <div className="col-1"></div> */}
            <div className="" style={{height:"100%"}}>
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block" />
              <br className="d-none d-md-block"/>
              <br />
              <br />
              <h1 className="dashboard-heading-div" style={{ 
                minHeight:'30vh', height:"auto"
               }}>
                {" "}
                <AnimatedText />
              </h1>
              <br />
              <p className="text-light">
                Meet Liam: your digital agronomy collaborator, boost the
                efficacy of your field productivity, and bring new ideas to
                uncover yield potential.
              </p>
              <p className="text-light">
                Liam is an experiment tool that in the 
                future will incorporate specific data about 
                your farm. Like any predictive tool, it may 
                provide inaccurate responses. We 
                appreciate you helping making Liam 
                better over time.
              </p>
              <br />
              <div className="d-flex flex-row-reverse bd-highlight">
                <div className="px-2 bd-highlight">
                  {/* <Link to="/signin"> */}
                    <button onClick={()=>checkifLoggedIn()} type="btn" className="btn  px-4 text-white border">
                      Login
                    </button>
                  {/* </Link> */}
                </div>
                <div className="px-2 bd-highlight">
                  <Link to="/faq">
                    <button type="btn" className="btn  px-4 text-white border">
                      FAQ
                    </button>
                  </Link>
                </div>
              </div>
              <br className="d-none d-md-block"/>
              <br className="d-none d-md-block"/>
              <br />
              <br />
            </div>
            {/* <div className="col-1"></div> */}
          </div>
        </div>
        <br />
        <br />
        <IndexFooter />
      </div>
    </div>
  );
};

export default Index;
