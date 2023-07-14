import React from "react";
import Header from "./header";
import Sidebar from './sidebar';
import Footer from "./footer";
export default function dashboard(){
    return(
      <Sidebar >
        <div className="dashboard">
      <Header />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3">
           
            
          </div>
          <div className="col-md-9">
            {/* Main content */}
            <h1>Main Content</h1>
          </div>
        </div>
      </div>
      <Footer />
    </div>
    </Sidebar>
    )
}