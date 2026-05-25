import React, { useContext, useState, useEffect, useRef } from 'react'
import otpimg from '../assets/otp_verify.jpg';
import { MobileContext, toast } from '../App';
import { useLocation, useNavigate } from 'react-router-dom';
import { footcontext } from './Header';
import { API_URL } from '../config/api';

import '../styles/otp.scss';

const Otp = () => {
  const { setFooter } = useContext(footcontext);
  const [countdown, setCountdown] = useState(30);
  
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const { mobileNumber } = useContext(MobileContext);
  const inputRefs = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();
  const userID = location.state?.userID;


  useEffect(() => {
    setFooter(false); 
    return () => setFooter(true)
  }, [setFooter]);

  const handleChange = (element, index) => {
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    
    if (element.value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleResend = () => {
    setCountdown(30);
    resendotp();
  };

  const verifyOtp = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) return;

    try {
      const response = await fetch(`${API_URL}/verify-otp`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('temptoken')}`
        },
        body: JSON.stringify({ userID, otp: otpValue })
      });
      const data = await response.json();
      
      if (data.success) {
        toast.success('OTP Verified Successfully!', { position: "top-center" });
         localStorage.setItem('Token', data.token);
        localStorage.removeItem('temptoken');
        setTimeout(() => navigate('/'), 1000); 
      } else {
        toast.error('Invalid OTP. Please try again.', { position: "top-center" });
        setOtp(new Array(6).fill(''));
        // localStorage.removeItem('temptoken');
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      toast.error('Error verifying OTP', { position: "top-center" });
    }
  };

  const resendotp = async() => {
    try{
      const response = await fetch(`${API_URL}/resend-otp?userID=${userID}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('temptoken')}`
        }
      });
      const data = await response.json();

      if(data.success) {
        toast.info(data.msg || 'OTP resent successfully', { position: "top-center", autoClose: 5000});
        if (data.debugOtp) {
          toast.info(`Debug OTP: ${data.debugOtp}`, { position: "top-center", autoClose: 10000});
        }
      } else {
        toast.error('Invalid otp, please try again.', { position: "top-center"});
         setOtp(new Array(6).fill(''));
         inputRefs.current[0]?.focus();
      }
      
    } catch(e) {
      toast.error('Error resending OTP, try again', { position: "top-center"});
    }
  }



  useEffect(() => {
    if (otp.every(digit => digit !== '')) {
      verifyOtp();
    }
  }, [otp]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  return (
    <div className='otp-container'>
      <div className='otp-contents'>
            <img className='otp-img' src={otpimg} alt='img-missing'/>
        <div className='in-contents'>
            <h3 className='otp-title'>Verify with OTP</h3>
           <p className='sentto'>sent to {mobileNumber}</p>
           

          <div className="otp-inputs" style={{display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem'}}>
            {otp.map((data, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                maxLength={1}
                value={data}
                onChange={e => handleChange(e.target, index)}
                onKeyDown={e => handleKeyDown(e, index)}
                style={{width: '40px', height: '40px', textAlign: 'center', fontSize: '1.2rem'}}
              />
            ))}
          </div>

          {countdown === 0 ? <button className='otp-btn' onClick={handleResend}>RESEND OTP</button> : <p>Resend OTP in : {countdown}</p>}

          <p>Login using <span style={{color: "red", marginTop: "2rem"}}>Password</span></p>
          <p>Having trouble logging in?<span style={{color: "red"}}>Get help</span></p>
        </div>
          
            
      </div>
    

    </div>
  )
}

export default Otp
