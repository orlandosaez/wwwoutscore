import React from "react";
import Header from "./header";
import Sidebar from './sidebar';
import Footer from "./footer";
import Chat from "./Chat";
import { Routes, Route } from "react-router-dom";
export default function dashboard(){
    return(
      <Sidebar >
        <div className="dashboard">
      <Header />
      <div className="container-fluid">
        <div className="row">
          
          
            {/* Main content */}
            <Chat/>
          
        </div>
      </div>
      <Footer />
    </div>
    </Sidebar>
    )
}