import React, { useState,useEffect } from "react";
import ChatInput from "./ChatInput";
import Button from "./button";
import avatar from "../assest/img/avatar.png";
import logo from "../assest/img/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faThumbsDown } from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux/es/hooks/useSelector";
import axios from "axios";
import {toast } from "react-toastify";
import FormData from "form-data";
import FeedbackForm from "./FeedbackForm";

export default function Chat({chat,setchat}) {


  const auth_token = useSelector((state) => state.user.auth_token);
    //for like and deslike button
    const [liked, setLiked] = useState(false);
    const [disliked, setDisliked] = useState(false);
    const [whatcanidosec, setWhatcanidosec] = useState(false);
    const [howcanwetalk, setHowcanwetalk] = useState(false);
    const [message, setMessage] = useState('');
    const [reRender, setreRender] = useState(false);
    
    const [isIrrelevant, setIsIrrelevant] = useState(false);
    const [isNotFactual, setIsNotFactual] = useState(false);
    
    const [isLoading, setisLoading] = useState(false);

    let data = new FormData();


    useEffect(()=>{
      var div = document.getElementById('yoyo');
      div.scrollTop = div.scrollHeight;
    },[isLoading,chat])
    
   
  
    

    const handleSendMessage = async (e) => {

        e.preventDefault();
        // console.log(e.target.textContent)
        setMessage(e.target.textContent);
        data.append('question', e.target.textContent);
        console.log(data)

        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: 'https://www.outscore.com/api/agronomyBot',
          headers: { 
            'Authorization': `Bearer ${auth_token}`, 
          },
          data : data
        };

        if(auth_token === null){
            toast.error("Please Login First", {
                position: toast.POSITION.TOP_RIGHT,
                
                });

            return;
        }

        setchat([...chat, { type:'req',message: e.target.textContent }]);
        setMessage('');
        setisLoading(true);
        await 
        axios.request(config)
        .then((response) => {
          let responseType = 'text';
          try {
              if(JSON.parse(response.data.responce).response){
                  responseType = JSON.parse(response.data.responce).type;
              }
          } catch (error) {
              
          }
          setchat((prevChat) => [...prevChat, { type: 'res', message: response.data.responce, responseType: responseType }]);
          })
          
        .catch((error) => {
          console.log(error);
          toast.error('Something went wrong', {
            position: toast.POSITION.TOP_RIGHT,
          }
          );
        }).finally(()=>{
            setisLoading(false);
        });
        
    };



  useEffect(()=>{

  },[whatcanidosec,howcanwetalk]);

  const handleLike = async (e, index) => {
    let button = document.getElementById(`likebutton-${index}`);
  
    

    

    if(button.style.color === 'rgb(255, 255, 255)'){
      button.style.backgroundColor = "transparent";
      button.style.color = '#168356'

    }
    else{
      button.style.backgroundColor = "#168356";
      button.style.color = '#fff';
      let data = JSON.stringify({
        "feedback": true,
        "suggestion": "null",
        "question": chat[index-1].message,
        "response": chat[index].message
      });
  
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: 'https://www.outscore.com/api/feedback',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${auth_token}`
        },
        data : data
      };
  
      await axios.request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        document.getElementById(`dislike-form-${index}`).classList.add('d-none');
        toast.success('Feedback Submitted Successfully', {
          position: toast.POSITION.TOP_RIGHT,
        }
       
        );
        // button.style.backgroundColor = "transparent";
        // button.style.color = '#168356'
        
      })
      .catch((error) => {
        console.log(error);
        toast.error('Something went wrong', {
          position: toast.POSITION.TOP_RIGHT,
        }
        );
        // button.style.backgroundColor = "transparent";
        // button.style.color = '#168356'
  
      });    
      // setLiked(true);
      setDisliked(false);

    }
     

    
  };
  

  const handleDislike = (e,index) => {
    console.log(e.currentTarget.style.color)

    let form  = document.getElementById(`dislike-form-${index}`);
    let button = document.getElementById(`dislikebutton-${index}`);

if(form !== null){
  

  e.preventDefault();
  if(form.classList.contains('d-none')){
    form.classList.remove('d-none');
    button.style.backgroundColor = "#168356";
    button.style.color = '#fff'
  }
  else{
    form.classList.add('d-none')
    button.style.backgroundColor = "transparent";
    button.style.color = '#168356'
  }
  setDisliked(true);
  var div = document.getElementById('yoyo');
  div.scrollTop = div.scrollHeight;
  setchat(chat)
}
  };



  

  const handleIrrelevantChange = () => {
    setIsIrrelevant(!isIrrelevant);
  };

  const handleNotFactualChange = () => {
    setIsNotFactual(!isNotFactual);
  };
 

  return (
    <>
    <div className="overflow-auto d-flex flex-column bd-hightlight scrolledToBottom"  id="yoyo" style={{height:"78vh"}}>
      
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
          <div className=" chatResponse ">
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
                <p style={{ color:'#168356' }} onClick={(e)=>{
                  handleSendMessage(e);
                }}>Why should I get the new Starfile 7000 tractor?</p>
                <p style={{ color:'#168356' }} onClick={(e)=>{
                  setMessage('How much non-residual herbicide will I save using see and spray technology?');
                  handleSendMessage(e);
                }}>How much non-residual herbicide will I save using see and spray technology?</p>
                <p style={{ color:'#168356' }} onClick={(e)=>{
                  setMessage('Should I upgrade my case combine to an axial-flow 250 series?');
                  handleSendMessage(e);
                }}>Should I upgrade my case combine to an axial-flow 250 series?</p>
              </div>
            </p>
            <br/>
            
          </div>
        </div>
      </div>




      <div id="what-can-ido-section" className={whatcanidosec ? '' : 'd-none'}>
        <div className="chatResponse  ">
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
          <div className=" chatResponse">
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
              I’m pretty knowledgeable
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
          <div className="chatResponse">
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
              
              {
                item.responseType === 'text' ? item.message : item.responseType === 'list' ? <>
                {/* <p>{JSON.parse(item.message).response}</p> */}
                <ol>
                  {
                    // console.log(JSON.parse(item.message).response)
                    JSON.parse(item.message).response.steps.map((step,ind)=>{
                      return (
                        <p key={ind}>{step}</p>
                      )
                    })
                  }
                </ol>
                </> : 
                <>
                <table style={{ 
                  borderCollapse: "collapse",
                  border: "2px solid #168356",
                  width: "100%",
                 }}
                 >
                  <thead>
                    <tr style={{ 
                      borderCollapse: "collapse",
                      border: "2px solid #168356",
                      width: "100%",
                     }}>
                      {item.headers.map((head)=>{
                        return (
                          <th
                          style={{ 
                            borderCollapse: "collapse",
                            border: "2px solid #168356",
                           }}
                           className="p-2"
                          >{head}</th>
                        )
                      })}
                      </tr>
                  </thead>
                      <tbody>
                        {
                          item.rows.map((row)=>{
                            return (
                              <tr style={{ 
                                borderCollapse: "collapse",
                                border: "2px solid #168356",
                               }}>
                                {
                                  row.map((col)=>{
                                    return (
                                      <td style={{ 
                                        borderCollapse: "collapse",
                                        border: "2px solid #168356",

                                       }}
                                       className="p-2">{col}</td>
                                    )
                                  }
                                  )
                                }
                              </tr>
                            )
                          })
                        }
                      </tbody> 
                </table>
                </>
              }
            </p>
          </div>
          <div className="d-inline-block d-flex px-5 pb-4">
            <div className="ms-5 ps-4"></div>{" "}
            <button
              id={`likebutton-${index}`}
              onClick={(e)=>{handleLike(e,index)}}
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
              id={`dislikebutton-${index}`}
              onClick={(e)=>{
                handleDislike(e,index);
                setreRender(!reRender);
                
              }}
              className={`btn ${
                disliked ? "btn-primary" : "btn-outline-danger"
              }`}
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

        <FeedbackForm index={index} 
        chat={ chat }
        setchat={setchat}
        setdisliked={setDisliked}
          />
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
      setisLoading={setisLoading}
      isLoading={isLoading}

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
