import React,{useEffect} from "react";
import Header from "./header";
import Sidebar from './sidebar';
import Footer from "./footer";
import Chat from "./Chat";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export default function Dashboard(){
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if(user.auth_token === null){
      navigate("/signin");
    }

  }, []);
    return(
      <div className="container-fluid">
        <Sidebar >
        <div className="dashboard">
          <Header />
          <div className="container-fluid">
            <div className="row">
              <Chat/>
            </div>
          </div>
          <Footer />
        </div>
      </Sidebar>
    </div>
    )
}