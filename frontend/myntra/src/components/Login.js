import React, { useRef, useContext } from 'react'
import login_off from '../assets/login500off.webp'
import { useNavigate } from 'react-router-dom';
import { MobileContext, toast } from '../App';
import { API_URL } from '../config/api';

import '../styles/login.scss';



const Login = () => {
  


  const navigate = useNavigate();
  const { setMobileNumber } = useContext(MobileContext);

  const checkboxRef = useRef(null);
  const buttonRef = useRef(null);
  const mobileRef = useRef(null);

  const handleCheckboxChange = () => {
    if (checkboxRef.current && buttonRef.current) {
      if (checkboxRef.current.checked) {
        buttonRef.current.classList.add('l-btn-pink');
        buttonRef.current.classList.remove('l-btn');
      } else {
        buttonRef.current.classList.add('l-btn');
        buttonRef.current.classList.remove('l-btn-pink');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!checkboxRef.current?.checked) {
      toast.error('Please accept terms and conditions', { position: "top-center" });
      return;
    }
    
    const mobilenumber = mobileRef.current.value;
    /*
    if (mobilenumber.length !== 10) {
      toast.error('Please enter valid 10-digit mobile number', { position: "top-center" });
      return;
    }
    */
    setMobileNumber(mobilenumber);
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: mobilenumber })
      });
      const data = await response.json();
      
      if (data.success) {
        toast.info(data.msg || 'OTP sent successfully', { position: "top-center", autoClose: 5000 });
        if (data.debugOtp) {
          toast.info(`Debug OTP: ${data.debugOtp}`, { position: "top-center", autoClose: 10000 });
        }
        navigate('/otp', { state: { userID: data.userID } });
        localStorage.setItem('temptoken', data.token);
      } else {
        toast.error(data.msg || 'Login failed', { position: "top-center" });
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to connect to server', { position: "top-center" });
    }
  };

  return (
    <div className='login-container'>
      <div className='login-input'>
         <img className='off-img' src={login_off} alt='offer-banner'/>

         <div className='l-contents'>
            <p><span className='l-title'>Login</span></p>

      <form className='form-contents' onSubmit={handleSubmit}>
        <div className='mobile-input-wrapper'>
          <span className='mobile-prefix'>+91 |</span>
          <input className='n-inp' type='tel' name='mobileNumber' placeholder='Mobile Number or gmail' ref={mobileRef} />
        </div>
        
        <label className='f-continue'><input type='checkbox' name='termsAccepted' ref={checkboxRef} onChange={handleCheckboxChange}/>  By continuing, I agree to the <span style={{color:'red'}}>Terms of use</span> &<br/> <span style={{color:'red'}}>Privacy policy</span>and i am above 18 years old.</label>
        
          
        <button type='submit' ref={buttonRef} className='l-btn'>CONTINUE</button>
      </form>
      <p>Having trouble loggin in? <span style={{color:'red', cursor:'pointer'}}>Get help</span></p>
         </div>
      
     </div>
    </div>
  )
}

export default Login

// onInput={(e) => e.target.value = e.target.value.slice(0, 10)}
