import React,{useState, useEffect} from 'react'
import { Form } from 'react-bootstrap';
import axios from 'axios';
import FormData from 'form-data';
import { toast,ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector } from 'react-redux';


export default function FeedbackForm({index, chat}) {
    const [isIrrelevant, setIsIrrelevant] = useState(false);
    const [isNotFactual, setIsNotFactual] = useState(false);
    const auth_token = useSelector((state) => state.user.auth_token);

    // useEffect(() => {
    //     const formData = new FormData();
    //     formData.append('feedback', 'true');
    //     formData.append('suggestion', 'this answer is acceptable');
    //     formData.append('question', "How do I find out if the tandem truck I'm looking has no loan against it and has been in no accident.");
    //     formData.append('response', "To determine if a tandem truck has no loan against it and has been in no accidents, you can follow these steps:\n\n1. Obtain the vehicle identification number (VIN) of the tandem truck you are interested in. You can usually find the VIN on the truck's dashboard, driver-side door jamb, or on the registration paperwork.\n\n2. Perform a lien check to verify if the truck has any outstanding loans or liens against it. You can do this by contacting the local Department of Motor Vehicles (DMV) or equivalent agency in your area. Provide them with the VIN and request a lien check. They will be able to tell you if the truck has any active loans or liens.\n\n3. Conduct a vehicle history report to check if the truck has been involved in any accidents. There are various online services that provide detailed vehicle history reports based on the VIN. These reports usually include accident history, title information, odometer readings, and more. Some popular vehicle history report providers include Carfax, AutoCheck, and VinAudit.\n\nBy performing a lien check and obtaining a vehicle history report, you should be able to gather information about the tandem truck's loan status and accident history. Remember to carefully review the reports and verify the information before making any purchasing decisions.");
    
    //     const config = {
    //       method: 'post', // Change method to 'post' as per the provided Axios request
    //       maxBodyLength: Infinity,
    //       url: 'http://www.outscore.com/api/feedback',
    //       headers: { 
    //         'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE2OTA5MDg5ODMsImlhdCI6MTY5MDA0MzEyMywic3ViIjoxM30.gLrl16E89eH8P6t0yRTgAK75APgkFwsmhELIU9K8NAc', 
    //         ...formData.getHeaders()
    //       },
    //       data: formData
    //     };
    
    //    
    //   }, []);

    const handleIrrelevantChange = (e) => {
        setIsIrrelevant(e.target.checked);
        setIsNotFactual(false);
        };

    const handleNotFactualChange = (e) => {
        setIsNotFactual(e.target.checked);
        setIsIrrelevant(false);
        };

    const handleFeedback = async (e) => {
        e.preventDefault();
        const otherInput = document.getElementById("otherInput");
        const feedback = {
        isIrrelevant: isIrrelevant,
        isNotFactual: isNotFactual,
        other: otherInput.value,
        };
        setIsIrrelevant(false);
        setIsNotFactual(false);
        otherInput.value = "";


        toast.error("This functionality is yet to be implemented", {

            position: toast.POSITION.TOP_RIGHT,
            autoClose: 2000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            });

        // var axios = require("axios").default;
        // let data =  new FormData();
        // data.append('feedback', 'true');
        // data.append('suggestion', 'this answer is acceptable');
        // data.append('question', 'How do I  find out if the tandem truck i\'m looking has no loan against it and has been in no accident.');
        // data.append('response', 'To determine if a tandem truck has no loan against it and has been in no accidents, you can follow these steps:\\n\\n1. Obtain the vehicle identification number (VIN) of the tandem truck you are interested in. You can usually find the VIN on the truck\'s dashboard, driver-side door jamb, or on the registration paperwork.\\n\\n2. Perform a lien check to verify if the truck has any outstanding loans or liens against it. You can do this by contacting the local Department of Motor Vehicles (DMV) or equivalent agency in your area. Provide them with the VIN and request a lien check. They will be able to tell you if the truck has any active loans or liens.\\n\\n3. Conduct a vehicle history report to check if the truck has been involved in any accidents. There are various online services that provide detailed vehicle history reports based on the VIN. These reports usually include accident history, title information, odometer readings, and more. Some popular vehicle history report providers include Carfax, AutoCheck, and VinAudit.\\n\\nBy performing a lien check and obtaining a vehicle history report, you should be able to gather information about the tandem truck\'s loan status and accident history. Remember to carefully review the reports and verify the information before making any purchasing decisions.');
        
        // let config = {
        //   method: 'get',
        //   maxBodyLength: Infinity,
        //   url: 'http://www.outscore.com/api/feedback',
        //   headers: { 
        //     'Authorization': `Bearer ${auth_token}`, 
        //     // ...data.getHeaders()
        //   },
        //   data : data
        // };
        
        // axios.request(config)
        // .then((response) => {
        //   console.log(JSON.stringify(response.data));
        // })
        // .catch((error) => {
        //   console.log(error);
        // });
        



        };


  return (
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
    <Form className="px-4" onSubmit={(e)=>{
        handleFeedback(e);
      }}
      method='post'
      >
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

        <input type="submit" className="rounded-3 m-3 chatbutton p-2 " style={{ 
          backgroundColor: '#168356',
         }}/>
      </Form>
    </div>
  )
}
