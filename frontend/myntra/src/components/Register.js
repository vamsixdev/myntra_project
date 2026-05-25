import React, { useEffect, useContext } from 'react'
import login_off from '../assets/login500off.webp';
import { useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react';
import { toast } from '../App.js';
import { footcontext } from './Header.js';
import { API_URL } from '../config/api';

import '../styles/Register.scss';



const Register = () => {
   const { setFooter } = useContext(footcontext);
   const navigate = useNavigate();
   const [checked, setChecked] = useState(false);
   const inpref = useRef(null);

   useEffect(() => {
     setFooter(false);
     return () => setFooter(true);
   }, [setFooter]);

   const handleSubmit = async(e) => {
     e.preventDefault();

    if(checked === false) {
     toast.error("please agree to terms and conditions", { position: "top-center"});
     return;
    }
  
    const mobilenumber = inpref.current.value;
    
    /*
    if(mobilenumber.length !== 10){
      toast.error("please enter valid mobile number", {position: "top-center"});
      return;
    }
     */
    
    try{
      const response = await fetch(`${API_URL}/register`, {
        method: "post",
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify({input: mobilenumber})
      });
      const data = await response.json();
      console.log("data:", data);

      if(data.success){
        toast.info("registered successfully", {position: "top-center"});
        navigate('/login');
      } else {
        toast.error("failed to register user", {position: "top-center"});
      }
    } catch (e) {
       console.log("error occured", e);
       toast.error("failed to connect server", {position: "top-center"});
    }
   }


  return (
    <div className='register-container'>
      <div className='register-input'>
         <img className='off-img' src={login_off} alt='off-img'/>
      
         <div className='r-contents'>
            <h3 style={{textAlign: "left"}}><span style={{color: "red"}}>Register </span>for a New Account</h3>

          <form className='form-contents' onSubmit={handleSubmit}>
               <div className='inp-wrapper'>
                   <span className='mobile-prefix'> +91 |  </span>
                   <input style={{border: "none", outline: "none"}} className='n-input' type='tel' ref={inpref} placeholder=' enter mobile number or gmail'/>
               </div>
                
                <label className='f-continue'><input type='checkbox' name='termsAccepted' onChange={(e) => {e.target.checked === true?setChecked(true): setChecked(false)}}/>  By continuing, I agree to the <span style={{color:'red'}}>Terms of use</span> &<br/> <span style={{color:'red'}}>Privacy policy</span>and i am above 18 years old.</label> 
   
                <button type='submit' className='r-btn'>Continue</button>
                <p>Alredy have an Account? <span style={{color: "red", cursor: "pointer"}} onClick={() => navigate('/login')}>Login</span></p>
          </form>

         </div>
      </div>
     

    </div>
  )
}

export default Register
