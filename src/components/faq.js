import React, { useEffect } from "react";
import IndexHeader from "./indexHeader";
import IndexFooter from "./indexFooter";
import { Accordion, Card, Button } from "react-bootstrap";
import { style } from "../js/style";
import "./style.css";

const Faq = () => {
  useEffect(() => {
    // Add event listeners to handle accordion toggle behavior
    const accordionButtons = document.querySelectorAll(".accordion-button");
    accordionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        button.classList.toggle("collapsed");
        const collapseTarget = document.querySelector(button.dataset.target);
        const isOpen = collapseTarget.classList.contains("show");
        if (isOpen) {
          collapseTarget.classList.remove("show");
        } else {
          collapseTarget.classList.add("show");
        }
      });
    });
  }, []);

  return (
    <div className="dashboard" style={{ background: "#168356",minHeight:'100vh' }}>
      <div style={{ 
        minHeight: "90vh",
       }}>
      <div className="container-fluid p-md-5 p-sm-0">
        <IndexHeader />
        <br />
        <br />
        <div className="content rounded-5" style={style.dashboardcontent}>
          <div className="row ">
            <div className="" style={{ height: "100%" }}>
              <br />
              <div className="accordion" id="myAccordion">
                <div
                  className="accordion-item border-start-0 border-end-0 border-top-0"
                  style={{ borderColor: "#628975" }}
                >
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapseOne"
                    >
                      <div className="col-11">What is LIAM?</div>
                      <div col-1>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="9"
                          viewBox="0 0 16 9"
                          fill="none"
                        >
                          <path
                            className="faq-icon"
                            d="M1 1L8 8L15 1"
                            stroke="white"
                          />
                        </svg>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        LIAM stands for Leadership in Agronomy Management, and
                        it is your digital agronomy collaborator, bringing new
                        ideas to reveal yield potential and increasing the
                        efficacy of your field productivity.
                        <br />
                        <br />
                        It is built on an OpenAI-based Natural Language Model
                        and includes four key components for row crop
                        agriculture: crop phenology, market and equipment data,
                        machine data with agronomy inputs, and environmental
                        data such as weather and imaging.
                        <br />
                        <br />
                        LIAM is now an experiment that combines some market and
                        equipment information not found in open models like
                        ChatGPT. LIAM will connect to data on your farm in the
                        future to assist relevant agronomy and crop management
                        decisions via the most user-friendly interface
                        accessible today.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="accordion-item border-start-0 border-end-0 border-top-0"
                  style={{ borderColor: "#628975" }}
                >
                  <h2 className="accordion-header" id="headingtwo">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapsetwo"
                    >
                      <div className="col-11">
                        Does LIAM give accurate responses?
                      </div>
                      <div col-1>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="9"
                          viewBox="0 0 16 9"
                          fill="none"
                        >
                          <path d="M1 1L8 8L15 1" stroke="white" />
                        </svg>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="collapsetwo"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        LIAM is an experimental program, and some of its
                        responses may be incorrect. As a result, make certain
                        you double-check the information given. LIAM has a
                        feedback mechanism to ensure that this tool improves
                        with each use.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="accordion-item border-start-0 border-end-0 border-top-0"
                  style={{ borderColor: "#628975" }}
                >
                  <h2 className="accordion-header" id="headingthree">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapsethree"
                    >
                      <div className="col-11">
                        Why is LIAM aware of what I said earlier in the
                        conversation?
                      </div>
                      <div col-1>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="9"
                          viewBox="0 0 16 9"
                          fill="none"
                        >
                          <path
                            className="faq-icon"
                            d="M1 1L8 8L15 1"
                            stroke="white"
                          />
                        </svg>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="collapsethree"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        LIAM can save the context of the conversation and learn
                        about your intentions. In the future, LIAM will suggest
                        questions to ask in order to make every
                        interaction simple and useful.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="accordion-item border-start-0 border-end-0 border-top-0"
                  style={{ borderColor: "#628975" }}
                >
                  <h2 className="accordion-header" id="headingfour">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapsefour"
                    >
                      <div className="col-11">
                        What data is collected? How is it used?
                      </div>
                      <div col-1>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="9"
                          viewBox="0 0 16 9"
                          fill="none"
                        >
                          <path
                            className="faq-icon"
                            d="M1 1L8 8L15 1"
                            stroke="white"
                          />
                        </svg>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="collapsefour"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        LIAM only knows your login credentials, farm location,
                        and conversation history. Location is critical for
                        understanding weather and other environmental
                        information pertinent to your farm. in the future, LIAM
                        will save farm information such as yield, as-planted,
                        and spray maps, at your request, to deliver strong crop
                        management insights. Without your explicit permission,
                        no personal information will be transferred or sold to
                        anybody.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="accordion-item border-start-0 border-end-0 border-top-0"
                  style={{ borderColor: "#628975" }}
                >
                  <h2 className="accordion-header" id="headingfive">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapsefive"
                    >
                      <div className="col-11">Who is the man behind LIAM?</div>
                      <div col-1>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="9"
                          viewBox="0 0 16 9"
                          fill="none"
                        >
                          <path
                            className="faq-icon"
                            d="M1 1L8 8L15 1"
                            stroke="white"
                          />
                        </svg>
                      </div>
                    </button>
                  </h2>
                  <div
                    id="collapsefive"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        LIAM was founded and is supported by a small group of
                        Central Illinois row crop growers.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                
              </div>
              <br />
            </div>
          </div>
        </div>
        <br />
        <br />
        
      </div>
      
      </div>
      <IndexFooter />
    </div>
  );
};

export default Faq;
