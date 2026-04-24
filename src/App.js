import Landing from "./Pages/Landing";
import { Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Forgot from "./Pages/Forgot";
import Home from "./Pages/Home";







function App() {

 


  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/home" element= {<Home/>}/>
      </Routes>
    </>
  );
}

export default App;
