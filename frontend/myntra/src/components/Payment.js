import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { headercontext } from './Tshirt.js';
import { footcontext } from './Header.js';
import axios from 'axios';
import ae from '../assets/ae-cart.png';
import bhim from '../assets/bhim-cart.png';
import cod from '../assets/cod-cart.png';
import rupay from '../assets/rupay-cart.png';
import dc from '../assets/nb-cart.png';
import mastercard from '../assets/mastercard-card.png';
import visa from '../assets/visa-cart.png';
import paypal from '../assets/paypal-cart.png';
import ssl from '../assets/256ssl-cart.png';
import secure from '../assets/secure-cart.png';
import { FaStar, FaMoneyBillWave, FaCreditCard, FaWallet, FaRegClock, FaUniversity, FaInfoCircle } from 'react-icons/fa';
import { MdOutlineLocalOffer } from 'react-icons/md';
import { API_URL } from '../config/api';

import '../styles/payment.scss';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalMRP = 1399, discount = 740, platformFee = 23, totalAmount = 682, selectedCount = 1, selectedItemIds = [], address = {} } = location.state || {};
  const { setHeader } = useContext(headercontext);
  const { setFooter } = useContext(footcontext);
  const [selectedMode, setSelectedMode] = useState('Recommended');
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedWallet, setSelectedWallet] = useState('');
  const [selectedRecommended, setSelectedRecommended] = useState('cod');

  useEffect(() => {
    setHeader(false);
    setFooter(false);
    return () => {
      setHeader(true);
      setFooter(true);
    };
  }, [setHeader, setFooter]);

  const paymentModes = [
    { id: 'Recommended', icon: <FaStar />, label: 'Recommended' },
    { id: 'Cash On Delivery', icon: <FaMoneyBillWave />, label: 'Cash On Delivery' },
    { id: 'UPI', icon: <span className="upi-icon">UPI</span>, label: 'UPI (Pay via any App)' },
    { id: 'Credit/Debit Card', icon: <FaCreditCard />, label: 'Credit/Debit Card', offer: '9 Offers' },
    { id: 'Wallets', icon: <FaWallet />, label: 'Wallets', offer: '1 Offer' },
    { id: 'Pay Later', icon: <FaRegClock />, label: 'Pay Later' },
    { id: 'EMI', icon: <FaCreditCard />, label: 'EMI', offer: '4 Offers' },
    { id: 'Net Banking', icon: <FaUniversity />, label: 'Net Banking' },
  ];

  const banks = [
    { id: 'axis', name: 'Axis Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cce/Axis_Bank_logo.svg/1200px-Axis_Bank_logo.svg.png' },
    { id: 'hdfc', name: 'HDFC Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/HDFC_Bank_Logo.svg/512px-HDFC_Bank_Logo.svg.png' },
    { id: 'icici', name: 'ICICI Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/ICICI_Bank_Logo.svg/512px-ICICI_Bank_Logo.svg.png' },
    { id: 'kotak', name: 'Kotak', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Kotak_Mahindra_Bank_logo.svg/512px-Kotak_Mahindra_Bank_logo.svg.png' },
    { id: 'sbi', name: 'SBI', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SBI-logo.svg/512px-SBI-logo.svg.png' }
  ];

  const wallets = [
    { id: 'mobikwik', name: 'Mobikwik', subtext: 'Link Account', subtextClass: 'link-account', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/MobiKwik_Logo.png/512px-MobiKwik_Logo.png' },
    { id: 'airtel', name: 'Airtel Payments Bank', subtext: 'Airtel Payments Bank is currently facing high failure rate.', subtextClass: 'warning-text', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Airtel_Payments_Bank_logo.svg/512px-Airtel_Payments_Bank_logo.svg.png' },
    { id: 'payzapp', name: 'PayZapp', logo: 'https://cdn.iconscout.com/icon/free/png-256/payzapp-1-698881.png' },
    { id: 'olamoney', name: 'OlaMoney (Wallet + Postpaid)', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Ola_Cabs_logo.svg/512px-Ola_Cabs_logo.svg.png' }
  ];

  const handlePayNow = async () => {
    if (!selectedBank && selectedMode === 'Net Banking') {
      alert("Please select a bank");
      return;
    }

    if (!address || Object.keys(address).length === 0) {
      alert("No address found. Please select an address.");
      return;
    }

    if (!selectedItemIds || selectedItemIds.length === 0) {
      alert("No items selected for purchase.");
      return;
    }

    try {
      const token = localStorage.getItem('Token');
      const response = await axios.post(`${API_URL}/create-booking`, {
        cart_item_ids: selectedItemIds,
        address
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        alert("Order placed successfully!");
        navigate('/');
      } else {
        alert(response.data.msg || "Failed to place order");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className='payment-container'>
      <header className='checkout-header'>
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png" alt="Myntra" style={{ cursor: 'pointer' }} onClick={() => navigate('/')} />
        </div>
        <div className="stepper">
          <p><span>BAG</span>-----------<span>ADDRESS</span>-----------<span className="active">PAYMENT</span></p>
        </div>
        <div>
          <label><img style={{ width: "30px", marginRight: '5px' }} src={secure} alt='secure' />1 0 0 % S E C U R E</label>
        </div>
      </header>

      <div className="main-content">
        <div className="left-column">
          <div className="bank-offer-box">
            <div className="offer-header">
              <MdOutlineLocalOffer className="offer-icon" />
              <span className="offer-title">Bank Offer</span>
            </div>
            <p className="offer-desc">7.5% Assured Cashback* on a minimum spend of ₹100. T&C</p>
            <span className="show-more">Show More <span>v</span></span>
          </div>

          <h3 className="payment-mode-title">Choose Payment Mode</h3>

          <div className="payment-options-layout">
            <div className="payment-sidebar">
              {paymentModes.map(mode => (
                <div
                  key={mode.id}
                  className={`payment-tab ${selectedMode === mode.id ? 'active' : ''}`}
                  onClick={() => setSelectedMode(mode.id)}
                >
                  <span className="tab-icon">{mode.icon}</span>
                  <span className="tab-label">{mode.label}</span>
                  {mode.offer && <span className="tab-offer">{mode.offer}</span>}
                </div>
              ))}
            </div>

            <div className="payment-content">
              {selectedMode === 'Recommended' && (
                <div className="recommended-section">
                  <h4>Recommended Payment Options</h4>
                  <div className="recommended-option active">
                    <div className="option-header">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="recommended"
                          value="cod"
                          checked={selectedRecommended === 'cod'}
                          onChange={() => setSelectedRecommended('cod')}
                        />
                        <span className="option-name">Cash on Delivery (Cash/UPI)</span>
                      </label>
                      <div className="option-icon">
                        <FaMoneyBillWave />
                      </div>
                    </div>
                    <div className="option-details">
                      <p>For this option, there is a fee of ₹ 10. You can Pay online to avoid this.</p>
                      <button className="pay-now-btn" onClick={handlePayNow}>Place Order</button>
                    </div>
                  </div>
                </div>
              )}

              {selectedMode === 'Wallets' && (
                <div className="wallets-section">
                  <h4>Select wallet to pay</h4>
                  <div className="wallet-list">
                    {wallets.map(wallet => (
                      <label key={wallet.id} className="wallet-option">
                        <input
                          type="radio"
                          name="wallet"
                          value={wallet.id}
                          checked={selectedWallet === wallet.id}
                          onChange={() => setSelectedWallet(wallet.id)}
                        />
                        <div className="wallet-logo-placeholder">
                          <img src={wallet.logo} alt={wallet.name} />
                        </div>
                        <div className="wallet-info">
                          <span className="wallet-name">{wallet.name}</span>
                          {wallet.subtext && <span className={`wallet-subtext ${wallet.subtextClass}`}>{wallet.subtext}</span>}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {selectedMode === 'Credit/Debit Card' && (
                <div className="card-section">
                  <h4>CREDIT/ DEBIT CARD</h4>

                  <div className="card-offer">
                    <div className="card-offer-icon">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Mastercard-logo.png/512px-Mastercard-logo.png" alt="Card" />
                    </div>
                    <div className="card-offer-text">
                      <p className="offer-title">7.5% Assured Cashback*</p>
                      <p className="offer-desc">on a minimum spend of ₹100. T&C</p>
                    </div>
                  </div>

                  <div className="dots-indicator">
                    <span className="dot active"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                  </div>

                  <p className="card-instruction">
                    Please Ensure your card can be used for online transactions. <span className="know-more">Know More</span>
                  </p>

                  <div className="card-form">
                    <div className="input-group card-number-group">
                      <input type="text" placeholder="Card Number" />
                      <FaCreditCard className="input-icon" />
                    </div>
                    <div className="input-group">
                      <input type="text" placeholder="Name on card" />
                    </div>
                    <div className="row-inputs">
                      <div className="input-group half-width">
                        <input type="text" placeholder="Valid Thru (MM/YY)" />
                      </div>
                      <div className="input-group half-width cvv-group">
                        <input type="password" placeholder="CVV" />
                        <FaInfoCircle className="input-icon" />
                      </div>
                    </div>
                  </div>

                  <button className="pay-now-btn" onClick={handlePayNow}>Pay Now</button>
                </div>
              )}

              {selectedMode === 'Net Banking' && (
                <div className="net-banking-section">
                  <h4>Net Banking</h4>
                  <div className="bank-list">
                    {banks.map(bank => (
                      <label key={bank.id} className="bank-option">
                        <input
                          type="radio"
                          name="bank"
                          value={bank.id}
                          checked={selectedBank === bank.id}
                          onChange={() => setSelectedBank(bank.id)}
                        />
                        <div className="bank-logo-placeholder">
                          <img src={bank.logo} alt={bank.name} />
                        </div>
                        <span className="bank-name">{bank.name}</span>
                      </label>
                    ))}
                  </div>

                  <div className="other-banks-dropdown">
                    <select>
                      <option value="">Other Banks</option>
                      <option value="pnb">Punjab National Bank</option>
                      <option value="bob">Bank of Baroda</option>
                    </select>
                  </div>

                  <button className="pay-now-btn" onClick={handlePayNow}>PAY NOW</button>
                </div>
              )}

              {selectedMode !== 'Net Banking' && selectedMode !== 'Recommended' && selectedMode !== 'Wallets' && selectedMode !== 'Credit/Debit Card' && (
                <div className="other-mode-section">
                  <p>Proceed to pay with {selectedMode}</p>
                  <button className="pay-now-btn" onClick={handlePayNow}>PAY NOW</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="right-column">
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

          <p className="terms-text">
            By placing the order, you agree to Myntra's <span className="pink-text">Terms of Use</span> and <span className="pink-text">Privacy Policy</span>
          </p>
        </div>
      </div>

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
    </div>
  );
};

export default Payment;
