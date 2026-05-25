import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { headercontext } from './Tshirt.js';
import { footcontext } from './Header.js';
import secure from '../assets/secure-cart.png';
import ae from '../assets/ae-cart.png';
import bhim from '../assets/bhim-cart.png';
import cod from '../assets/cod-cart.png';
import rupay from '../assets/rupay-cart.png';
import dc from '../assets/nb-cart.png';
import mastercard from '../assets/mastercard-card.png';
import visa from '../assets/visa-cart.png';
import paypal from '../assets/paypal-cart.png';
import ssl from '../assets/256ssl-cart.png';
import { API_URL } from '../config/api';

import '../styles/address.scss';

const Address = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalMRP = 1399, selectedCount = 1, selectedItemIds = [] } = location.state || {};
  
  const discount = totalMRP > 0 ? (location.state ? Math.floor(totalMRP * 0.1) : 740) : 0;
  const platformFee = totalMRP > 0 ? 23 : 0;
  const totalAmount = totalMRP - discount + platformFee;

  const { setHeader } = useContext(headercontext);
  const { setFooter } = useContext(footcontext);
  
  const [addressType, setAddressType] = useState('Home');
  const [isDefault, setIsDefault] = useState(false);
  const [isAddressSaved, setIsAddressSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pinCode: '',
    houseNo: '',
    town: '',
    locality: '',
    city: '',
    state: ''
  });

  const [savedAddressData, setSavedAddressData] = useState(null);

  useEffect(() => {
    setHeader(false);
    setFooter(false);
    return () => {
      setHeader(true);
      setFooter(true);
    };
  }, [setHeader, setFooter]);

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const token = localStorage.getItem('Token');
        if (!token) return;

        const response = await fetch(`${API_URL}/addresses`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();
        if (data.success && data.addresses && data.addresses.length > 0) {
          // just taking the first one for now or default
          const address = data.addresses[0];
          setSavedAddressData(address);
          setIsAddressSaved(true);
        }
      } catch (error) {
        console.error('Failed to fetch address', error);
      }
    };

    fetchAddress();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveAddress = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const token = localStorage.getItem('Token');
      if (!token) {
        setErrorMsg('Please login to save address');
        setLoading(false);
        return;
      }

      const payload = {
        ...formData,
        addressType,
        isDefault
      };

      const formDataToSend = new FormData();
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      formDataToSend.append('addressFile', blob, 'address.json');

      const response = await fetch(`${API_URL}/address`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      const data = await response.json();

      if (data.success) {
        setSavedAddressData(data.address);
        setIsAddressSaved(true);
      } else {
        setErrorMsg(data.msg || 'Failed to save address');
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Server error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="address-container">
      <header className='checkout-header'>
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png" alt="Myntra" style={{cursor: 'pointer'}} onClick={() => navigate('/')}/>
        </div>
        <div className="stepper">
          <p><span>BAG</span>-----------<span className="active">ADDRESS</span>-----------<span>PAYMENT</span></p>
        </div>
        <div>
          <label><img style={{ width: "30px" }} src={secure} alt='secure' />1 0 0 % S E C U R E</label>
        </div>
      </header>

      <div className="main-content">
        <div className="left-column">
          {!isAddressSaved ? (
            <div className="form-section">
              <h4>CONTACT DETAILS</h4>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Name*" className="input-field" />
              <input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="Mobile No*" className="input-field" />

              <h4 className="mt-4">ADDRESS</h4>
              <input type="text" name="pinCode" value={formData.pinCode} onChange={handleInputChange} placeholder="Pin Code*" className="input-field" />
              
              <input type="text" name="houseNo" value={formData.houseNo} onChange={handleInputChange} placeholder="House Number/Tower/Block*" className="input-field" />
              <p className="hint-text">*House Number will allow a doorstep delivery</p>
              
              <input type="text" name="town" value={formData.town} onChange={handleInputChange} placeholder="Address (town, building, street)*" className="input-field" />
              <p className="hint-text">*Please update society/apartment details</p>
              
              <input type="text" name="locality" value={formData.locality} onChange={handleInputChange} placeholder="Locality / Town*" className="input-field" />
              
              <div className="row-inputs">
                <input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="City / District*" className="input-field half-width" />
                <input type="text" name="state" value={formData.state} onChange={handleInputChange} placeholder="State*" className="input-field half-width" />
              </div>

              <h4 className="mt-4">ADDRESS TYPE</h4>
              <div className="address-type-group">
                <label className={addressType === 'Home' ? 'active-radio' : ''}>
                  <input 
                    type="radio" 
                    name="addressType" 
                    value="Home" 
                    checked={addressType === 'Home'} 
                    onChange={(e) => setAddressType(e.target.value)} 
                  />
                  Home
                </label>
                <label className={addressType === 'Office' ? 'active-radio' : ''}>
                  <input 
                    type="radio" 
                    name="addressType" 
                    value="Office" 
                    checked={addressType === 'Office'} 
                    onChange={(e) => setAddressType(e.target.value)} 
                  />
                  Office
                </label>
              </div>

              <div className="default-address-checkbox">
                <label>
                  <input 
                    type="checkbox" 
                    checked={isDefault} 
                    onChange={(e) => setIsDefault(e.target.checked)} 
                  />
                  Make this as my default address
                </label>
              </div>
              
              {errorMsg && <p style={{color: 'red', marginTop: '10px'}}>{errorMsg}</p>}
            </div>
          ) : (
            <div className="saved-address-section">
              <div className="saved-header">
                <h3>Select Delivery Address</h3>
                <button className="add-new-btn" onClick={() => setIsAddressSaved(false)}>ADD NEW ADDRESS</button>
              </div>

              <p className="default-label">DEFAULT ADDRESS</p>

              <div className="address-card selected">
                <div className="card-top">
                  <input type="radio" checked readOnly className="select-radio" />
                  <span className="user-name">{savedAddressData?.name}</span>
                  <span className="address-badge">{savedAddressData?.address_type ? savedAddressData.address_type.toUpperCase() : ''}</span>
                </div>
                
                <div className="card-body">
                  <p>{savedAddressData?.house_no}, {savedAddressData?.town}, {savedAddressData?.locality}</p>
                  <p>{savedAddressData?.city}, {savedAddressData?.state} - {savedAddressData?.pin_code}</p>
                  
                  <p className="mobile-text">Mobile: <span className="bold-mobile">{savedAddressData?.mobile}</span></p>
                  <ul className="bullet-point">
                    <li>Pay on Delivery not available</li>
                  </ul>

                  <div className="card-actions">
                    <button className="action-btn">REMOVE</button>
                    <button className="action-btn" onClick={() => setIsAddressSaved(false)}>EDIT</button>
                  </div>
                </div>
              </div>

              <div className="add-new-dashed" onClick={() => setIsAddressSaved(false)}>
                + Add New Address
              </div>
            </div>
          )}
        </div>

        <div className="right-column">
          {isAddressSaved && (
            <div className="delivery-estimates">
              <p className="estimates-title">DELIVERY ESTIMATES</p>
              <div className="estimate-card">
                <div className="placeholder-img"></div>
                <p>Estimated delivery by <strong>13 Apr 2026</strong></p>
              </div>
            </div>
          )}

          <p className="price-header">PRICE DETAILS ({selectedCount} Item{selectedCount !== 1 && 's'})</p>
          
          <div className="price-row">
            <span>Total MRP</span>
            <span>₹{totalMRP}</span>
          </div>
          <div className="price-row">
            <span>Discount on MRP</span>
            <span className="discount">- ₹{discount} <span className="know-more">Know More</span></span>
          </div>
          <div className="price-row">
            <span>Platform Fee <span className="know-more">Know More</span></span>
            <span>₹{platformFee}</span>
          </div>
          
          <hr className="price-divider" />
          
          <div className="price-row total-row">
            <span>Total Amount</span>
            <span>₹{totalAmount}</span>
          </div>

          {isAddressSaved && (
            <button className="continue-btn" onClick={() => navigate('/payment', { state: { totalMRP, discount, platformFee, totalAmount, selectedCount, selectedItemIds, address: savedAddressData } })}>
              CONTINUE
            </button>
          )}
        </div>
      </div>

      {!isAddressSaved ? (
        <div className="sticky-footer">
          <div className="footer-content">
            <button className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
            <button className="save-btn" onClick={handleSaveAddress} disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
          </div>
        </div>
      ) : (
        <div className="checkout-footer-simple">
          <div className="payment-logos">
            <img src={ssl} alt='ssl' />
            <img src={visa} alt='visa' />
            <img src={mastercard} alt='mastercard' />
            <img src={ae} alt='ae' />
            <img src={dc} alt='dc' />
            <img src={cod} alt='cod' />
            <img src={rupay} alt='rupay' />
            <img src={paypal} alt='paypal' />
            <img src={bhim} alt='bhim' />
          </div>
          <div className="contact-help">
            <span>Need Help ? Contact Us</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Address;
