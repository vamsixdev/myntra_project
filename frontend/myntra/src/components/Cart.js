import React, { useState, useEffect, useContext } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { headercontext } from './Tshirt.js';

import ae from '../assets/ae-cart.png';
import bag from '../assets/bag-cart.webp';
import bhim from '../assets/bhim-cart.png';
import cod from '../assets/cod-cart.png';
import rupay from '../assets/rupay-cart.png';
import dc from '../assets/nb-cart.png';
import mastercard from '../assets/mastercard-card.png';
import visa from '../assets/visa-cart.png';
import paypal from '../assets/paypal-cart.png';
import ssl from '../assets/256ssl-cart.png';
import secure from '../assets/secure-cart.png';

import { MdOutlineClear } from "react-icons/md";
import '../styles/cart.scss';
import axios from 'axios';
import { API_URL, BACKEND_URL } from '../config/api';

const Cart = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setHeader } = useContext(headercontext);
  const [isid, setIsid] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [showDropdownIndex, setShowDropdownIndex] = useState(null);
  const allSizes = ['S', 'M', 'L', 'XL', 'XXL'];
  // const [iscart, setIscart] = useState(true);

  useEffect(() => {
    setHeader(false);
    return () => setHeader(true);
  }, [setHeader]);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('Token');
      if (!token) {
        setIsid(false);
        return;
      }

      try {
        const response = await axios.post(`${API_URL}/get-cart`, {}, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.data.success && response.data.product) {
          const productData = response.data.product;
          
          let fetchedItems = [];
          Object.keys(productData).forEach(cat => {
            if (cat !== 'user_id' && Array.isArray(productData[cat])) {
              fetchedItems = fetchedItems.concat(productData[cat].map(item => ({
                id: item.id,
                cart_item_id: item.cart_item_id,
                size: item.size,
                selected: true,
                category: cat,
                
                data: {
                  brand: item.brand,
                  name: item.name,
                  price: item.price,
                  img: `${BACKEND_URL}${item.imageurl}`
                },
                availableSizes: ['S', 'M', 'L', 'XL', 'XXL']
              })));
            }
          });

          if (fetchedItems.length === 0) {
             setIsid(false);
             setCartItems([]);
          } else {
             setIsid(true);
             setCartItems(fetchedItems);
          }
        }
      } catch (err) {
         console.error('Error fetching cart', err);
         setIsid(false);
      }
    };

    init();
  }, [id, searchParams]);

  const handleSelectAll = (checked) => {
    setCartItems(cartItems.map(item => ({ ...item, selected: checked })));
  };

  const handleSelectItem = (index, checked) => {
    const newItems = [...cartItems];
    newItems[index].selected = checked;
    setCartItems(newItems);
  };

  const handleSizeChange = (index, newSize) => {
    const newItems = [...cartItems];
    newItems[index].size = newSize;
    setCartItems(newItems);
  };

  

  const selectedCount = cartItems.filter(item => item.selected).length;
  const totalCount = cartItems.length;
  const allSelected = selectedCount === totalCount && totalCount > 0;

  const totalMRP = cartItems.filter(item => item.selected).reduce((acc, item) => {
    const priceStr = item.data.price ? item.data.price.toString() : "0";
    const price = parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
    return acc + price;
  }, 0);
   
  let token = localStorage.getItem('Token');
    
  const handleOrder = () => {
    if (selectedCount > 0 && token) {
      const selectedItemIds = cartItems.filter(item => item.selected).map(item => item.cart_item_id);
      navigate('/address', { state: { totalMRP, selectedCount, selectedItemIds } });
    } else if (selectedCount > 0 && !token) {
      navigate('/login');
    } else if (selectedCount === 0) {
      alert('please select your item');
      return;
    }
  };

   const handleRemove = async (cartItemId, index) => {
       try {
           const token = localStorage.getItem('Token');
           
            await axios.delete(`${API_URL}/deleteitem/${cartItemId}`, {
               headers: { 
                   "Content-Type": "application/json",
                   "Authorization": `Bearer ${token}`
               }
           });

           const newItems = [...cartItems];
           newItems.splice(index, 1);
           setCartItems(newItems);
       } catch (error) {
           console.error("Error deleting item:", error);
       }
   };


  return (
    <div className='cart-contents'>
      {!isid && <div>
        <img className='bag-img' src={bag} alt='bag-miss' />
        <h4>Hey, it feels so light</h4>
        <p>There's nothing in your bag. Let's add some items.</p>
        <button className='c-btn' onClick={() => navigate('/')}>ADD ITEMS</button>

        <div className='cart-footer'>
          <div className='c-img'>
            <img className='img' src={ssl} alt='missing' />
            <img className='img' src={visa} alt='missing' />
            <img className='img' src={mastercard} alt='missing' />
            <img className='img' src={ae} alt='missing' />
            <img className='img' src={dc} alt='missing' />
            <img className='img' src={cod} alt='missing' />
            <img className='img' src={rupay} alt='missing' />
            <img className='img' src={paypal} alt='missing' />
            <img className='img' src={bhim} alt='missing' />
            <div className='contact-cart'>
              <p onClick={() => navigate('/contactus')}>Need help? Contact Us</p>
            </div>
          </div>
        </div>
      </div>}

      {isid && <div>
        <header className='cart-header'>
          <div>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png"
              alt="Myntra"
            />
          </div>
          <div className="stepper">
            <p className="stepper-text"><span className="active">BAG</span>-----------<span>ADDRESS</span>-----------<span>PAYMENT</span></p>
          </div>
          <div>
            <label><img style={{ width: "30px" }} src={secure} alt='missing' />1 0 0 % S E C U R E</label>
          </div>
        </header>

        <div className='cont-sec'>
          <div>
            <div className='check-delivery'>
              <p>Check delivery time and services</p>
              <button className='code-btn'>ENTER PIN CODE</button>
            </div>

            <div className='selec-sec'>
              <label>
                <input 
                  type='checkbox' 
                  checked={allSelected} 
                  onChange={(e) => handleSelectAll(e.target.checked)} 
                />
                {selectedCount}/{totalCount} SELECTED <span>REMOVE</span> | <span>MOVE TO WISHLIST</span>
              </label>
            </div>

            {cartItems.map((item, index) => (
              
              <div className='cart-card' key={index}>
                
                <div className='img-container'>
                  <input 
                    type='checkbox' 
                    checked={item.selected} 
                    onChange={(e) => handleSelectItem(index, e.target.checked)} 
                  />
                  <img src={item.data.img} alt='missing'/>
                </div>
             
             
                <div className='cart-content'>
                  <p>{item.data.brand}</p>
                  <p>{item.data.name}</p>
                  <p>Rs. {item.data.price}</p>

                  <div className='size-selector'>
                    <div className='size-display' onClick={() => setShowDropdownIndex(showDropdownIndex === index ? null : index)}>
                      <span>Size: {item.size}</span>
                      <span className='dropdown-arrow'>{showDropdownIndex === index ? '▲' : '▼'}</span>
                    </div>
                    {showDropdownIndex === index && (
                      <div className='size-dropdown'>
                        {allSizes.map(size => {
                          const isAvailable = item.availableSizes.includes(size);
                          return (
                            <div
                              key={size}
                              className={`size-option ${!isAvailable ? 'unavailable' : ''} ${size === item.size ? 'selected' : ''}`}
                              onClick={() => {
                                if (isAvailable) {
                                  handleSizeChange(index, size);
                                  setShowDropdownIndex(null);
                                }
                              }}
                            >
                              {size}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <p><span style={{ fontWeight: "bold" }}>14 days</span> return available</p>
                </div>
                 <div onClick={() => {handleRemove(item.cart_item_id, index);}} className='clear-btn'>
                      <MdOutlineClear style={{marginRight: "-8rem", cursor: "pointer"}}/>
                    </div>
              </div>
            ))}

            <div className='login-sec'>
              <p style={{ fontWeight: "bold", marginTop: "0.3rem" }}>Login to see existing items in bag and wishlist</p>
              <button className='log-btn'>LOGIN NOW</button>
            </div>

          </div>

          <hr style={{ position: "absolute", top: "64px", marginLeft: "22rem", width: "1px", height: "74vh", border: "1px solid lightgray" }} />

          <div className='order-sec'>
            <p>COUPONS</p>
            <div className='coupon-sec'>
              <p style={{ fontWeight: "bold" }}>Apply Coupons</p>
              <button className='coup-btn'>APPLY</button>
            </div>
            <p><span style={{ color: "pink" }}>Login</span> to get upto 300 OFF on first order</p>
            <hr style={{ width: "65%", marginLeft: "5rem" }} />

            <p>SUPPORT TRANSFORMATIVE SOCIAL WORK IN INDIA</p>
            <label><input type='checkbox' /> Donate and make a difference</label>
            <div className='don-sec'>
              <button className='don-btn'>10</button>
              <button className='don-btn'>20</button>
              <button className='don-btn'>50</button>
              <button className='don-btn'>100</button>
            </div>
            <p style={{ color: "pink" }}>Know More</p>
            <hr style={{ width: "65%", marginLeft: "5rem" }} />

            <p>PRICE DETAILS({selectedCount} Item{selectedCount !== 1 && 's'})</p>
            <div className='mrp-sec'>
              <p>Total MRP</p>
              <p>Rs. {totalMRP}</p>
            </div>
            <hr style={{ width: "65%", marginLeft: "5rem" }} />
            <div className='total-sec'>
              <p style={{ fontWeight: "bold" }}>Total Amount</p>
              <p>Rs. {totalMRP}</p>
            </div>

            <p>By placing the order, you agree to Myntra's <span>Terms of Use</span><br /> and Privacy Policy</p>
            <button className='order-btn' onClick={() => handleOrder()}>PLACE ORDER</button>
          </div>
        </div>
      </div>}
    </div>
  )
}

export default Cart;
