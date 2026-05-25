import React, { useState, createContext } from 'react';
import './styles/App.scss';
import './styles/Header.scss';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header, { footcontext } from './components/Header';
import { headercontext } from './components/Tshirt.js';
// import footercontext from './components/Login.js';
import Home from './components/Home';
import Men from './components/Men';
import Women from './components/Women';
import Womenkurtas from './components/Womenkurtas.js';
import Kids from './components/Kids';
import Homeutility from './components/Homeutilities';
import Beauty from './components/Beauty';
import Genz from './components/Genz';
import Studio from './components/Studio';


import Mentshirt from './components/Mentshirt';
import Tshirt from './components/Tshirt.js';

import Register from './components/Register.js';
import Login from './components/Login';
import Otp from './components/Otp.js';
import Wishlist from './components/Wishlist';
import Cart, { CartProvider } from './components/Cart';
import Address from './components/Address';
import Payment from './components/Payment.js';
import Footer from './components/Footer';

export const MobileContext = createContext();

export { toast };

function App() {
  const [header, setHeader] = useState(true);
  const [footer, setFooter] = useState(true);
  
  const [mobileNumber, setMobileNumber] = useState('');


  return (
    <div className="App">
      <ToastContainer />
      <MobileContext.Provider value={{ mobileNumber, setMobileNumber }}>
        <headercontext.Provider value={{header, setHeader}}>
        <footcontext.Provider value={{ footer, setFooter }}>
          
          <Router>
            <Header />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/men" element={<Men/>} />
                <Route path='/men-tshirts/:pageContents?' element={<Mentshirt/>}/>
                <Route path='/tshirt/:id' element={<Tshirt/>}/>
                
                <Route path="/women" element={<Women/>} />
                <Route path='/women-kurtas/:pageContents?' element={<Mentshirt/>}/>
                <Route path="/kids" element={<Kids/>} />
                <Route path="/homeutility" element={<Homeutility/>} />
                <Route path="/beauty" element={<Beauty/>} />
                <Route path='/genz' element={<Genz/>}/>
                <Route path="/studio" element={<Studio/>} />
                
                <Route path="/profile" element={<div className="p-5"><h1>My Profile</h1></div>} />
                <Route path='/register-user' element={<Register/>}/>
                <Route path='/login' element={<Login/>}/>
                <Route path='/otp' element={<Otp/>}/>
                <Route path="/wishlist" element={<Wishlist/>} />
                <Route path="/bag/:id?" element={<Cart/>} />
                <Route path="/address" element={<Address/>} />
                <Route path='/payment' element={<Payment/>}/>
                
              </Routes>
              <Footer />
          </Router>
          
        </footcontext.Provider>
        </headercontext.Provider>
      </MobileContext.Provider>
    </div>
  );
}

export default App;