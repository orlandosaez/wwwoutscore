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
  

  const [country, setcountry] = useState("United States")
  const [state, setstate] = useState('AK')
  const [city, setcity] = useState('Anchorage')
  const [showModal, setShowModal] = useState(false);


  


  const updateUser = async (e) =>{
    e.preventDefault();

    // const axios = require('axios');
let data = JSON.stringify({
  "city": city,
  "state": state,
  "country": country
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

await axios.request(config)
.then((response) => {
  console.log(JSON.stringify(response.data));
  toast.success("Location updated successfully", {
    position: toast.POSITION.TOP_RIGHT
  });

  
  setShowModal(false)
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
      setcountry("US")
      setstate(response.data.state)
      setcity(response.data.city)

    })
    .catch((error) => {
      console.log(error);
    });

    console.log(country,state,city)

   

}
  ,[])

  useEffect(() => {
    if(user.auth_token === null){
      navigate("/signin");
    }

  }, []);
    return(
      <div className="container-fluid">
      <ToastContainer />
        <Sidebar
        chat={chat}
        setchat={setchat}
        setShowModal={setShowModal}
        country={country}
        state={state}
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
            // backgroundColor: 'rgba(0,0,0,0.5)',
            // color: 'white',
            // top: '50%',
            // left: '50%',
            // right: 'auto',
            // bottom: 'auto',
            // width: '50%',
            // height: '50%',
            // marginRight: '-50%',
            // transform: 'translate(-50%, -50%)',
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
          <form onSubmit={updateUser}>
            <div className="form-group">
              <label htmlFor="city">Country</label>
                <Dropdown
                classnames={"p-2 form-control"}
                selected={country}
                options={[{value: "United States", displayValue: "United States"}]}
                onChange={setcountry}
                >
                
                </Dropdown>


              <label htmlFor="state">state</label>
                <Dropdown 
                  classnames={"p-2 form-control"} 
                  // s={state}
                  options={State.getStatesOfCountry(country).map(state => ({
                  value: state.isoCode,
                  displayValue: `${state.name} - ${state.isoCode}`
                }))}
                  onChange={setstate}       
                >
                </Dropdown>

                <label htmlFor="country">City</label>
                  <Dropdown 
                  classnames={"p-2 form-control"} 
                  // selected={city}
                  options={City.getCitiesOfState(country, state).map(city => ({
                    value: city.name,
                    displayValue: city.name
                }))}
                  onChange={setcity}
                >
                </Dropdown>


                  <input type="submit"
                  className=" m-3 btn text-light"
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