import React,{useEffect, useState} from "react";
import Header from "./header";
import Sidebar from './sidebar';
import Footer from "./footer";
import Chat from "./Chat";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ReactModal from 'react-modal';
import Dropdown from "./Dropdown";
import { State, City } from 'country-state-city';
import {toast,ToastContainer} from 'react-toastify';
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
  const auth_token = user.auth_token;
  const navigate = useNavigate();
  const [chat, setchat] = useState([
      
  ]);
  const US = 'United States'
  
  

  const [country, setcountry] = useState("United States")
  const [province, setProvince] = useState('')
  const [city, setcity] = useState('')
  const [showModal, setShowModal] = useState(false);




  const updateUser = async (e) =>{
    e.preventDefault();

    // const axios = require('axios');
let data = JSON.stringify({
  "city": city,
  "state": province,
  "country": "United States"
});



let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: 'https://www.outscore.com/api/update-user',
  headers: { 
    'Content-Type': 'application/json', 
    'Authorization': `Bearer ${auth_token}`,
  },
  data : data
};

console.log(data)
await axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  toast.success("Location updated successfully", {
    position: toast.POSITION.TOP_RIGHT
  });

  console.log(data)
  setcountry("United States")
  setShowModal(false)
  navigate("/dashboard");
})
.catch((error) => {
  console.log(error);
});




  }

  useEffect( ()=>{

    console.log('useeffect')
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'https://www.outscore.com/api/get-user',
      headers: { 
        'Authorization': `Bearer ${auth_token}`
      },
    };

    axios.request(config)
    .then((response) => {
      setcountry(response.data.country)
      setProvince(response.data.state)
      setcity(response.data.city)

    })
    .catch((error) => {
      console.log(error);
    });

    console.log(country,province,city)

   

}
  ,[country])

  useEffect(() => {
    if(user.auth_token === null){
      navigate("/signin");
    }

  }, []);
    return(
      <div className="container-fluid" 
      style={{ 
        minHeight: '100vh',
       }}
      >
      <ToastContainer />
        <Sidebar
        chat={chat}
        setchat={setchat}
        setShowModal={setShowModal}
        country={country}
        state={province}
>
        <div className="dashboard">
          <Header
          setchat={setchat}
          setShowModal={setShowModal}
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
          <ReactModal
        isOpen={showModal}
        contentLabel="Minimal Modal Example"
        className="Modal "
        overlayClassName="Overlay"
        style={{ 
          overlay: {
            borderRadius:'10px',
            backgroundColor: 'white',
            border:'1px solid black',
            position:'absolute',
            zIndex:1000,
            top:'30%',
            left:'50%',
            transform: 'translate(-50%, -25%)',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '80%',
            overflow: 'auto',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '80%',
            overflow: 'auto'
          },
          content: {
            padding:'20px',
          }



         }}
      >
        <div className="d-flex justify-content-end">
          <button className="btn text-danger" onClick={()=>{
            setShowModal(false)
          }}>X</button>
          </div>
          <h2>Enter your location</h2>
          <div className="d-flex justify-content-center">
          
          {/* //make a form with city country and state */}
          <form onSubmit={updateUser}
          style={{ 
            width: '100%',
           }}
          >
            <div className="form-group ">
              <label htmlFor="city" className="mt-3">Country</label>
                <Dropdown
                classnames={"p-2 form-control"}
                selected={country}
                options={[{value: "United States", displayValue: "United States"}]}
                onChange={setcountry}
                >
                
                </Dropdown>


              <label htmlFor="state" className="mt-3">State</label>
                <Dropdown 
                  classnames={"p-2 form-control"} 
                  // s={state}
                  // selected={state}
                  options={State.getStatesOfCountry('US').map(state => ({
                  value: state.name,
                  displayValue: `${state.name} - ${state.isoCode}`
                }))}
                  onChange={setProvince}       
                >
                </Dropdown>

                <label htmlFor="country" className="mt-3">City</label>
                  <input 
                  type="text"
                  className="form-control"
                  id="city"
                  name="city"
                  value={city}
                  onChange={(e)=>{
                    setcity(e.target.value)
                  }
                  }
                  placeholder="Enter your city"
                  />


                  <input type="submit"
                  className=" my-3 btn text-light"
                  style={{ 
                    backgroundColor: '#168356',
                   }}
                  value="Update"
                  />
                </div>
              </form>
            </div>
      </ReactModal>
        </div>
      </Sidebar>
    </div>
    )
}