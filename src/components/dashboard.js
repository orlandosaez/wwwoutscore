import React,{useEffect, useState} from "react";
import Header from "./header";
import Sidebar from './sidebar';
import Footer from "./footer";
import Chat from "./Chat";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export function logout(auth_token) {
  const config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://www.outscore.com/api/logout',
    headers: {
      Authorization:
        `Bearer ${auth_token}`,
    },
  };

  axios
    .request(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      window.location.href = "/signin";
    })
    .catch((error) => {
      console.log(error);
    });
}
export default function Dashboard(){
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [chat, setchat] = useState([
      
  ]);

  useEffect(() => {
    if(user.auth_token === null){
      navigate("/signin");
    }

  }, []);
    return(
      <div className="container-fluid">
        <Sidebar
        chat={chat}
        setchat={setchat}

         >
        <div className="dashboard">
          <Header
          setchat={setchat}
           />
          <div className="container-fluid">
            <div className="row">
              <Chat 
              chat={chat}
              setchat={setchat}
              />
            </div>
          </div>
          <Footer />
        </div>
      </Sidebar>
    </div>
    )
}