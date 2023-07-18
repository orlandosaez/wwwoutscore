import React, { useState } from "react";
import { Form } from "react-bootstrap";
import ChatInput from "./ChatInput";
import Button from "./button";
import avatar from "../assest/img/avatar.png";
import logo from "../assest/img/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faThumbsDown } from "@fortawesome/free-solid-svg-icons";
export default function Chat() {
  // on click "what i can do for you button"
  const whatcanido = (e,id) => { 
    var whatcanidosection = document.getElementById(id);
    if (whatcanidosection.classList.contains('d-none')) {
      whatcanidosection.classList.remove('d-none');
      e.currentTarget.style.backgroundColor = "#00FF96";
    }
    else {
      whatcanidosection.classList.add('d-none');
      e.currentTarget.style.backgroundColor = "transparent";
    }

  };

  //for like and deslike button
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const handleLike = () => {
    var dislikeform = document.getElementById("dislike-form");
    if (dislikeform.style.display === "block") {
      dislikeform.style.display = "none";
    }
    setLiked(true);
    setDisliked(false);
  };

  const handleDislike = () => {

    console.log('dislike')
    var dislikeform = document.getElementById("dislike-form");
    if (dislikeform.classList.contains("d-none")) {
      dislikeform.classList.remove("d-none");
      setLiked(false);
      setDisliked(true);
    }
    else{
      dislikeform.classList.add("d-none");
      setLiked(false);
      setDisliked(false);
  
    }
    

  };

  //for checkbox button
  const [isIrrelevant, setIsIrrelevant] = useState(false);
  const [isNotFactual, setIsNotFactual] = useState(false);

  

  const handleIrrelevantChange = () => {
    setIsIrrelevant(!isIrrelevant);
  };

  const handleNotFactualChange = () => {
    setIsNotFactual(!isNotFactual);
  };
 

  return (
    <div className="" id="yoyo" style={{}}>
      
      <Button
        onClick={(e)=>{whatcanido(e,'what-can-ido-section')}}
        style={{
          border: "1px solid rgba(42, 142, 99, 0.29)",
        }}
        id="what-can-ido"
        className={"btn  btn-md rounded-4 m-3 chatbutton"}
      >
        <span style={{ color: "#168356" }}>What can I do for you?</span>
      </Button>

      <Button
        style={{ border: "1px solid rgba(42, 142, 99, 0.29)" }}
        className={"btn  btn-md rounded-4 m-3 chatbutton"}
        onClick={(e)=>{whatcanido(e,'how-can-we-talk-section')}}
      >
        <span style={{ color: "#168356" }}>How can we talk?</span>
      </Button>

      <div id="how-can-we-talk-section" className="d-none">
        <div className="d-flex bd-highlight align-items-center px-4  ">
          <img
            src={avatar}
            alt="avatar"
            className="rounded-circle "
            style={{ width: "30px", height: "30px" }}
          />
          <h4
            className=" p-2 flex-grow-1 bd-highlight"
            style={{ color: "#168356" }}
          >
            What can I do?
          </h4>
        </div>
        <div
          className="mx-4 rounded my-2"
          style={{ backgroundColor: "#E5F7EA" }}
        >
          <div className=" px-5 d-flex pt-4 ">
            <img
              src={logo}
              alt="logo"
              className="rounded-circle "
              style={{ width: "50px", height: "50px" }}
            />
            <p
              className=" px-4 flex-grow-1 bd-highlight"
              style={{ fontSize: "16px" }}
            >
              I'm LAIM, Here is how we can talk You can try:
              
              <div>
                <p style={{ color:'#168356' }}>Why should I get the new Starfile 7000 tractor?</p>
                <p style={{ color:'#168356' }}>How much non-residual herbicide will I save using see and spray technology?</p>
                <p style={{ color:'#168356' }}>Should I upgrade my case combine to an axial-flow 250 series?</p>
              </div>
            </p>
            <br/>
            
          </div>
        </div>
      </div>




      <div id="what-can-ido-section" className="d-none">
        <div className="d-flex bd-highlight align-items-center px-4  ">
          <img
            src={avatar}
            alt="avatar"
            className="rounded-circle "
            style={{ width: "30px", height: "30px" }}
          />
          <h4
            className=" p-2 flex-grow-1 bd-highlight"
            style={{ color: "#168356" }}
          >
            What can I do?
          </h4>
        </div>
        <div
          className="mx-4 rounded my-2"
          style={{ backgroundColor: "#E5F7EA" }}
        >
          <div className=" px-5 d-flex pt-4 ">
            <img
              src={logo}
              alt="logo"
              className="rounded-circle "
              style={{ width: "50px", height: "50px" }}
            />
            <p
              className=" px-4 flex-grow-1 bd-highlight"
              style={{ fontSize: "16px" }}
            >
              I’m pretty knowledgeable about row crop agriculture, especially
              machinery and crop management practices. I’m pretty knowledgeable
              about row crop agriculture, especially machinery and crop
              management practices. In the future, I would like to connect and
              learn more about your specific equipment and environment in your
              fields to share specific recommendation to increase your margin
              and yield potential. In the future, I would like to connect and
              learn more about your specific equipment and environment in your
              fields to share specific recommendation to increase your margin
              and yield potential.
            </p>
          </div>
          <div className="d-inline-block d-flex px-5 pb-4">
            <div className="ms-5 ps-4"></div>{" "}
            {/* Add padding between buttons */}
            <button
              onClick={handleLike}
              className={`btn ${liked ? "btn-primary" : "btn-outline-success"}`}
              style={{
                borderColor: liked ? "#168356" : "#168356",
                backgroundColor: liked ? "#168356" : "transparent",
                color: liked ? "#fff" : "#168356",
              }}
            >
              <FontAwesomeIcon icon={faThumbsUp} />
            </button>
            <div className="px-3"></div> {/* Add padding between buttons */}
            <button
              onClick={handleDislike}
              className={`btn ${
                disliked ? "btn-primary" : "btn-outline-danger"
              }`}
              id="dislike"
              style={{
                borderColor: disliked ? "#168356" : "#168356",
                backgroundColor: disliked ? "#168356" : "transparent",
                color: disliked ? "#fff" : "#168356",
              }}
            >
              <FontAwesomeIcon icon={faThumbsDown} />
            </button>
          </div>
        </div>

        <div
          className="mx-4 py-3 rounded my-3 d-none"
          id="dislike-form"
          style={{ backgroundColor: "#E5F7EA" }}
        >
          <h4
            className="px-5"
            style={{
              color: "#168356",
            }}
          >
            What’s wrong with my answer?
          </h4>
          <Form className="px-4">
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="checkbox"
                id="irrelevantCheckbox"
                checked={isIrrelevant}
                onChange={handleIrrelevantChange}
                style={{ display: "none" }}
              />
              <label
                className={`form-check-label btn ${
                  isIrrelevant ? "btn-primary active" : "btn-light"
                }`}
                htmlFor="irrelevantCheckbox"
                style={{
                  backgroundColor: isIrrelevant ? "#168356" : "transparent",
                  borderColor: "#168356",
                  color: isIrrelevant ? "#fff" : "#168356",
                  borderRadius: "20px",
                  padding: "5px 35px",
                }}
              >
                Irrelevant
              </label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="checkbox"
                id="notFactualCheckbox"
                checked={isNotFactual}
                onChange={handleNotFactualChange}
                style={{ display: "none" }}
              />
              <label
                className={`form-check-label btn ${
                  isNotFactual ? "btn-primary active" : "btn-light"
                }`}
                htmlFor="notFactualCheckbox"
                style={{
                  backgroundColor: isNotFactual ? "#168356" : "transparent",
                  borderColor: "#168356",
                  color: isNotFactual ? "#fff" : "#168356",
                  borderRadius: "20px",
                  padding: "5px 35px",
                }}
              >
                Not Factual
              </label>
            </div>

            <div className="mt-3 col-7 mx-4">
              <input
                type="text"
                id="otherInput"
                className="form-control"
                placeholder="Provide Additional Feedback"
                style={{
                  borderRadius: "10px",
                  padding: "15px 30px",
                  backgroundColor: "transparent",
                  color: "#168356",
                  borderColor: "#168356",
                }}
              />
            </div>
          </Form>
        </div>
      </div>
      <div
        className="d-flex
            flex-column
            justify-content-bottom
            align-items-bottom
            px-4 py-2"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
        }}
      >
        <ChatInput />
        <p
          style={{
            color: "#94989E",
            fontSize: "12px",
          }}
          className="m-2"
        >
          Laim may display inaccurate or offensive information that doesn't
          represent Laim views.
        </p>
      </div>
    </div>
  );
}
