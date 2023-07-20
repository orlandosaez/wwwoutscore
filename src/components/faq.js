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
    <div className="dashboard" style={{ background: "#168356" }}>
      <div className="container-fluid p-md-5 p-sm-0">
        <IndexHeader />
        <br />
        <br />
        <div className="content rounded-5" style={style.dashboardcontent}>
          <div className="row ">
            <div className="" style={{ height: "100%" }}>
              <br />
              <div className="accordion" id="myAccordion">
                <div className="accordion-item border-start-0 border-end-0 border-top-0">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapseOne"
                    >
                        <div className="col-11">
                      Meet Liam: your digital agronomy collaborator?
                      </div>
                      <div col-1>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="9"
                        viewBox="0 0 16 9"
                        fill="none"
                      >
                        <path className="faq-icon" d="M1 1L8 8L15 1" stroke="white" />
                      </svg></div>
                    </button>
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        HTML stands for HyperText Markup Language. HTML is the
                        standard markup language for describing the structure of
                        web pages.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-start-0 border-end-0 border-top-0">
                  <h2 className="accordion-header" id="headingtwo">
                    <button
                      type="button"
                      className="accordion-button collapsed text-white "
                      data-toggle="collapse"
                      data-target="#collapsetwo"
                    >
                        <div className="col-11">
                      Meet Liam: your digital agronomy collaborator?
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
                      </svg></div>
                    </button>
                  </h2>
                  <div
                    id="collapsetwo"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body p-4">
                      <p>
                        HTML stands for HyperText Markup Language. HTML is the
                        standard markup language for describing the structure of
                        web pages.{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button
                      type="button"
                      className="accordion-button collapsed"
                      data-toggle="collapse"
                      data-target="#collapseThree"
                    >
                      3Meet Liam: your digital agronomy collaborator?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    data-parent="#myAccordion"
                  >
                    <div className="card-body">
                      <p>
                        CSS stands for Cascading Style Sheet. CSS allows you to
                        specify various style properties for a given HTML
                        element such as colors, backgrounds, fonts etc.{" "}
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
        <IndexFooter />
      </div>
    </div>
  );
};

export default Faq;
