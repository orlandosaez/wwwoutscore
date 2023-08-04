import React, { useState, useEffect } from "react";
import { Form } from "react-bootstrap";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { connect, useSelector } from "react-redux";

export default function FeedbackForm({
  index,
  chat,
  setchat,
  setdisliked,
  feedbackSubmitted,
}) {
  const [isIrrelevant, setIsIrrelevant] = useState(false);
  const [isNotFactual, setIsNotFactual] = useState(false);
  const [responseReceived, setResponseReceived] = useState(false);
  const auth_token = useSelector((state) => state.user.auth_token);

  const handleIrrelevantChange = (e) => {
    setIsIrrelevant(!isIrrelevant);
    setIsNotFactual(false);
  };

  const handleNotFactualChange = (e) => {
    setIsNotFactual(!isNotFactual);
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

    let data = JSON.stringify({
      feedback: false,
      suggestion: JSON.stringify(feedback),
      question: chat[index - 1].message,
      response: chat[index].message,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://www.outscore.com/api/feedback",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth_token}`,
      },
      data: data,
    };

    let form = document.getElementById(`dislike-form-${index}`);
    let button = document.getElementById(`dislikebutton-${index}`);
    await axios
      .request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
        document
          .getElementById(`dislike-form-${index}`)
          .classList.add("d-none");
        toast.success("Feedback Submitted Successfully", {
          position: toast.POSITION.TOP_RIGHT,
        });

        button.onclick = () => {};

        //remove dislike form from dom

        
        form.classList.add("d-none");
        // button.style.backgroundColor = "transparent";
        // button.style.color = '#168356'

        setdisliked(false);
        setResponseReceived(true); // update state variable to prevent feedback form from opening again

        if (feedbackSubmitted) {
          feedbackSubmitted(); // call feedbackSubmitted function if it exists
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // if response has been received, don't render the feedback form
  if (responseReceived) {
    return null;
  }

  return (
    <div
      className={"mx-4 py-3 rounded my-3 d-none"}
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
      <Form
        className="px-2"
        onSubmit={(e) => {
          handleFeedback(e);
        }}
        method="post"
      >
        <div className=" form-check form-check-inline">
          <input
            className=" form-check-input"
            type="checkbox"
            id="irrelevantCheckbox"
            checked={isIrrelevant}
            // onChange={handleIrrelevantChange}
            style={{ display: "none" }}
          />
          <label
            className={` form-check-label btn ${
              isIrrelevant ? "btn-primary active" : "btn-light"
            }`}
            onClick={handleIrrelevantChange}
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
            // onChange={handleNotFactualChange}
            style={{ display: "none" }}
          />
          <label
            className={`form-check-label btn ${
              isNotFactual ? "btn-primary active" : "btn-light"
            }`}
            onClick={handleNotFactualChange}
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

        <div className="mt-3 col-sm-12 col-md-7   mx-4">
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

        <div
          className="col col-md-4 col-sm-12 feedbackbtn"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <input
            type="submit"
            className=" text-light rounded-3 m-3 chatbutton p-2 "
            style={{
              backgroundColor: "#168356",
            }}
          />
        </div>
      </Form>
    </div>
  );
}