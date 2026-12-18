import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";
import Hashtag from "./pages/Hashtag.js";
import {Route, Routes} from 'react-router-dom';

import './App.css';

function App() {
  return (
    <>
    {/* <Login /> */}
     <Routes>
      <Route path="login" element={<Login />} />
       <Route path="dashboard" element={<Dashboard />} />
       <Route path="hashtag" element={<Hashtag />} />
    </Routes>
   
    </>
    
  );
}

export default App;
