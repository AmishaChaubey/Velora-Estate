// App.jsx

import { BrowserRouter, Routes, Route } from 'react-router-dom';

//import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";
import AboutPage from "./pages/About";


export default function App() {
  return <>
   <Navbar/>
       <Routes>
          <Route path="/" element={<Home/>} />
          <Route path='/about' element={<AboutPage/>}/>
       
        </Routes>
        </>
}