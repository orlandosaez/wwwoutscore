import React, { useState,useEffect, useSyncExternalStore } from "react";
import { Form } from "react-bootstrap";
import ChatInput from "./ChatInput";
import Button from "./button";
import avatar from "../assest/img/avatar.png";
import logo from "../assest/img/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faThumbsDown } from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux/es/hooks/useSelector";
import axios from "axios";

export default function Chat() {
    //for like and deslike button
    const [liked, setLiked] = useState(false);
    const [disliked, setDisliked] = useState(false);
    const [whatcanidosec, setWhatcanidosec] = useState(false);
    const [howcanwetalk, setHowcanwetalk] = useState(false);
    const [chat, setchat] = useState([
      
  ]);
      //for checkbox button
    const [isIrrelevant, setIsIrrelevant] = useState(false);
    const [isNotFactual, setIsNotFactual] = useState(false);

    const data = useSelector(
      (state) => state.user
    );
  useEffect(()=>{

  },[whatcanidosec,howcanwetalk]);

  const handleLike = (e, id) => {
    // write rest of the writing logic here
  
    console.log(e.currentTarget.style.backgroundColor);
    document.getElementById(id).classList.add('d-none');
  
    // Get the computed background color
    const computedColor = window.getComputedStyle(e.currentTarget).backgroundColor;
  
    if (computedColor === "rgb(22, 131, 86)") {
      console.log('if');
      e.currentTarget.style.backgroundColor = "transparent";
      e.currentTarget.style.color = '#168356';
    } else {
      console.log('else');
      e.currentTarget.style.backgroundColor = "#168356";
      e.currentTarget.style.color = '#fff';
    }
  
    setLiked(true);
    setDisliked(false);
  };
  

  const handleDislike = (e,id) => {
    console.log(e.currentTarget.style.color)
    e.preventDefault();
    if(document.getElementById(id).classList.contains('d-none')){
      document.getElementById(id).classList.remove('d-none')
      e.currentTarget.style.backgroundColor = "#168356";
      e.currentTarget.style.color = '#fff'
    }
    else{
      document.getElementById(id).classList.add('d-none')
      e.currentTarget.style.backgroundColor = "transparent";
      e.currentTarget.style.color = '#168356'
    }
    setDisliked(true);
  };



  

  const handleIrrelevantChange = () => {
    setIsIrrelevant(!isIrrelevant);
  };

  const handleNotFactualChange = () => {
    setIsNotFactual(!isNotFactual);
  };
 

  return (
    <>
    <div className="overflow-auto d-flex flex-column bd-hightlight"  id="yoyo" style={{height:"78vh"}}>
      
      <div className="container-fluid">
      <Button
        onClick={(e)=>{
            setWhatcanidosec(!whatcanidosec);
            setHowcanwetalk(false)
            setDisliked(false);
            setLiked(false);
          }
        }
        style={{
          border: "1px solid rgba(42, 142, 99, 0.29)",
          backgroundColor : whatcanidosec ? "#00FF96" : "transparent"
        }}
        id="what-can-ido"
        className={"btn col-12 col-md-3  btn-md rounded-4 m-3 chatbutton"}
      >
        <span style={{ color: "#168356" }}>What can I do for you?</span>
      </Button>

      <Button
        style={{ border: "1px solid rgba(42, 142, 99, 0.29)",
        backgroundColor : howcanwetalk ? "#00FF96" : "transparent" }}
        className={"btn  btn-md rounded-4 col-12 col-md-3 m-3 chatbutton"}
        onClick={(e)=>{
            setHowcanwetalk(!howcanwetalk);
            setWhatcanidosec(false)
          }
        }
      >
        <span style={{ color: "#168356" }}>How can we talk?</span>
      </Button>
      </div>

      <div id="how-can-we-talk-section" className={howcanwetalk ? '' : 'd-none'}>
        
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
              I'm LIAM, Here is how we can talk You can try:
              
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




      <div id="what-can-ido-section" className={whatcanidosec ? '' : 'd-none'}>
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
              onClick={(e)=>{handleDislike();}}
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
          className={'mx-4 py-3 rounded my-3'+(disliked ? '' : ' d-none')}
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

      
      {
        chat.map((item,index)=>{

          if(item.type === 'req'){
            return (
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
                {item.message}
              </h4>
            </div>
            )
          }
          else{
            return (
              <>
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
              {item.message}
            </p>
          </div>
          <div className="d-inline-block d-flex px-5 pb-4">
            <div className="ms-5 ps-4"></div>{" "}
            <button
              id="likebutton"
              onClick={(e)=>{handleLike(e,`dislike-form-${index}`)}}
              className={`btn ${liked ? "btn-primary" : "btn-outline-success"}`}
              style={{
                borderColor: "#168356",
                backgroundColor: "transparent",
                color: "#168356",
              }}
            >
              <FontAwesomeIcon icon={faThumbsUp} />
            </button>
            <div className="px-3"></div> 
            <button
              id='dislikebutton'
              onClick={(e)=>{handleDislike(e,`dislike-form-${index}`);}}
              className={`btn ${
                disliked ? "btn-primary" : "btn-outline-danger"
              }`}
              id="dislike"
              style={{
                borderColor: "#168356",
                backgroundColor: "transparent",
                color:"#168356",

              }}
            >
              <FontAwesomeIcon icon={faThumbsDown} />
            </button>
          </div>
        </div>

        <div
          className={'mx-4 py-3 rounded my-3 d-none'}
          id={`dislike-form-${index}`}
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
              </>
            )
          }
        }
        )
      }


      
      
    </div>
    <div
    className="d-flex col-12
        flex-column
        bd-highlight
        mt-auto
        justify-content-bottom
        px-4 py-2"
    style={{
      bottom: 0,
      width: "100%",
    }}
  >
    <ChatInput 
      chat = {chat}
      setchat={setchat}
    />
    <p
      style={{
        color: "#94989E",
        fontSize: "12px",
      }}
      className="m-2"
    >
      LIAM is an experiment and may display innacurate information.
    </p>
  </div>
  </>
  );
}
