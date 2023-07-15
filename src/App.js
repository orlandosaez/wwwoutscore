import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import SignupPage from "./components/signuppage";
import Forgetpasspage from "./components/forgetpasspage";
import SignInPage from './components/SignInPage'
import Dashboard from "./components/dashboard";
import {Routes, Route} from 'react-router-dom'
import Index from './components/index'

function App() {
  return (


    <Routes>
      <Route path='/' element={<SignInPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route path='/forgetpass' element={<Forgetpasspage />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/index' element={<Index />} />
    </Routes>
  );
}

export default App;
