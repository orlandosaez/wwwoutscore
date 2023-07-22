import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import SignupPage from "./components/signuppage";
import Forgetpasspage from "./components/forgetpasspage";
import SignInPage from "./components/SignInPage";
import Dashboard from "./components/dashboard";
import Faq from "./components/faq";
import { Routes, Route, useNavigate } from "react-router-dom";
import Index from "./components/index";
import ResetpassPage from "./components/resetpasspage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { userActions } from "./components/Redux/userslice";
import { useSelector } from "react-redux";


function App() {
  const dispatch = useDispatch();
  const auth_token = useSelector((state) => state.user.auth_token);

  useEffect(() => {
    setTimeout(() => {
      dispatch(userActions.forgetUserInfo());
    }, 3600000); 
  }, []);
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/forgetpass" element={<Forgetpasspage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/reset-password/:token" element={<ResetpassPage />} />
    </Routes>
  );
}

export default App;
