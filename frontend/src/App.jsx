// import logo from './logo.svg';
// import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Navbar from "./components/Navbar"
import Services from './Pages/Services'
import Category from './Pages/Category'
import Repair from './Pages/Repair'
import Footer from "./Pages/Footer";
import Subcategory from './Pages/Subcategory'

function App() {
  return (
 <BrowserRouter>
  <Navbar/>
  
  <Routes>
    <Route path='/' element= {<Home/>}/>
    <Route path='/services' element= {<Services/>}/>
    <Route path='/category' element= {<Category/>}/>
     <Route path="/category/:name" element={<Subcategory />} />
    <Route path='/contact' element= {<Contact/>}/>
    <Route path='/repairing' element= {<Repair/>}/>
    
  </Routes>
  <Footer/>
 </BrowserRouter>
  );
}

export default App;
