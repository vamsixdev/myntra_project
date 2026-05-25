import React, { useState, useEffect, createContext, useContext } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL, BACKEND_URL } from '../config/api';
import '../styles/tshirt.scss';
import { Offcanvas, OffcanvasHeader, OffcanvasBody } from 'reactstrap';

import how_to_measure from '../assets/how-to-measure.png'



export const headercontext = createContext();
const Tshirt = () => {
  const {setHeader} = useContext(headercontext);
  const { id } = useParams();
  const [images, setImages] = useState([]);
  const [tshirtData, setTshirtData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isactive, setIsactive] = useState(true);
  const [isactive2, setIsactive2] = useState(false);
  const [clicked, setClicked] = useState('');
  const [istable, setIstable] = useState(true);
  const [ismeasure, setIsmeasure] =  useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const type = new URLSearchParams(location.search).get("type");

  const handleActive = () => {
    setIsactive(true);
    setIsactive2(false);
    setIstable(true);
    setIsmeasure(false);
  };
  const handleActive2 = () => {
    setIsactive(false);
    setIsactive2(true);
    setIsmeasure(true);
    setIstable(false);
  }

  const handleSize = (str) => {
    setClicked(str)
  }

  const handleCart = async () => {

    if(clicked === '') {
      return;
    }
    
    const token = localStorage.getItem('Token');
    if (!token) {
        alert('Please login to add item to bag');
        navigate('/login');
        return;
    }

    try {
      const formData = new FormData();
      formData.append('product_id', id);
      formData.append('size', clicked.toUpperCase());
      formData.append('category', type === 'kurta' ? 'kurta' : 'tshirt');
      formData.append('name', type === 'kurta' ? 'Printed fit and flare dress' : 'Men Moisture Wicking Solid Round Neck T-shirt');
      formData.append('brand', type === 'kurta' ? 'KALINI' : 'CULT');
      formData.append('price', clicked === 'xl' || clicked === 'xxl' ? '699' : '679');

      // Find the first actual image
      const firstImage = images.find(img => !img.endsWith('.mp4')) || images[0];
      
      if (firstImage) {
        // Strip the localhost:5000 prefix so it matches the DB structure
        const relativePath = firstImage.replace(BACKEND_URL, '');
        formData.append('image_url', relativePath);
        
        try {
          const imageResponse = await fetch(firstImage);
          if (imageResponse.ok) {
            const imageBlob = await imageResponse.blob();
            // Force a valid mime type if possible, or just let the backend fallback to image_url
            const fileBlob = new Blob([imageBlob], { type: 'image/jpeg' });
            formData.append('image', fileBlob, `${type === 'kurta' ? 'kurta' : 'tshirt'}-${id}.jpg`);
          }
        } catch (fetchErr) {
          console.warn("Could not fetch image to blob, falling back to image_url string", fetchErr);
        }
      }

      const response = await axios.post(`${API_URL}/add-to-bag`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      alert('Item added to cart successfully!');
    } catch (e) {
      console.error('Failed to add to cart', e);
      alert('Failed to add item to bag: ' + (e.response?.data?.msg || e.message));
    }
  };

  const allSizes = ['s', 'm', 'l', 'xl', 'xxl'];

  const isSizeAvailable = (size) => {
    if (!tshirtData || !tshirtData.sizes) return false;
    let tshirtSizes = tshirtData.sizes;
    if (typeof tshirtSizes === 'string') {
      tshirtSizes = tshirtSizes.split(',').map(s => s.trim().toLowerCase());
    } else if (Array.isArray(tshirtSizes)) {
      tshirtSizes = tshirtSizes.map(s => s.toLowerCase());
    }
    return tshirtSizes.includes(size);
  };

const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');

  const toggleOffcanvas = () => {
    setOffcanvasOpen(!offcanvasOpen);
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const endpoint = type === 'kurta' 
          ? `${API_URL}/get-kurta-images/${id}`
          : `${API_URL}/get-tshirt-images/${id}`;
        const response = await axios.get(endpoint);
        
        if (response.data.success) {
          setImages(response.data.data);
          setTshirtData({ sizes: response.data.sizes });
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, type]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className='tshirt-container'>
      <div className='left-container'>
        <p className='left-txt'>{type === 'kurta' ? 'Home/Clothing/Women Clothing/Kurtas/KALINI Kurtas More by KALINI' : 'Home/Clothing/Men Clothing/Tshirts/CULT Tshirts More by CULT'}</p>
       
         <div className='tshirt-images'>
           {(type === 'kurta' ? images : images.slice(1)).map((url, index) => (
              url.endsWith('.mp4') ? (
              <video className='vi-img' key={index} src={url} controls autoPlay muted loop />
               ) : (
              <img className='tsh-img' key={index} src={url} alt={`${type === 'kurta' ? 'Kurta' : 'Tshirt'} view ${index + 1}`} />
            )
          ))}
        </div>
      </div>

      <div className='right-container'>

        <h3>{type === 'kurta' ? 'KALINI' : 'CULT'}</h3>
        <p className='tsh-des'>{type === 'kurta' ? 'Printed fit and flare dress' : 'Men Moisture Wicking Solid Round Neck T-shirt'}</p>
       <button className='r-btn'>4.5 | <span>839 Ratings</span></button>
       <hr/>
       {(clicked === 's' || clicked === 'm' || clicked === 'l') ?<h4>₹679 MRP ₹1299 <span style={{color: "orange"}}>(Rs. 620 OFF)</span></h4>: clicked === 'xl' || clicked === 'xxl'? <h4>₹699 MRP ₹1299 <span style={{color: "orange"}}>(Rs. 620 OFF)</span></h4>: null}
      


       <p style={{color: "green"}}>inclusive of all taxes</p>
       <p>MORE COLOR</p>
        
         {type !== 'kurta' && images.length > 0 && (
          images[0].endsWith('.mp4') ? (
            <video src={images[0]} controls autoPlay muted loop />
          ) : (
            <img src={images[0]} alt="Tshirt main view" />
          )
        )}

       <div className='size-container'>
         <p>SELECT SIZE</p>
       <p className="size-chart-btn" onClick={toggleOffcanvas}>SIZE CHART</p>
       </div>

<div className='btns'>
          <button 
            className={clicked === 's' ? "hili-btn" : isSizeAvailable('s') ? "size-btn" : "size-btn disabled"} 
            onClick={() => isSizeAvailable('s') && handleSize('s')}
            disabled={!isSizeAvailable('s')}
          >S</button>
        <button 
          className={clicked === 'm' ? "hili-btn" : isSizeAvailable('m') ? "size-btn" : "size-btn disabled"}
          onClick={() => isSizeAvailable('m') && handleSize('m')}
          disabled={!isSizeAvailable('m')}
        ><span style={{fontWeight: "bold"}}>M</span>Rs.679</button>
        <button 
          className={clicked === 'l' ? "hili-btn" : isSizeAvailable('l') ? "size-btn" : "size-btn disabled"}
          onClick={() => isSizeAvailable('l') && handleSize('l')}
          disabled={!isSizeAvailable('l')}
        ><span style={{fontWeight: "bold"}}>L</span> Rs.679</button>
        <button 
          className={clicked === 'xl' ? "hili-btn" : isSizeAvailable('xl') ? "size-btn" : "size-btn disabled"}
          onClick={() => isSizeAvailable('xl') && handleSize('xl')}
          disabled={!isSizeAvailable('xl')}
        ><span style={{fontWeight: "bold"}}>XL</span> Rs.699</button>
        <button 
          className={clicked === 'xxl' ? "hili-btn" : isSizeAvailable('xxl') ? "size-btn" : "size-btn disabled"}
          onClick={() => isSizeAvailable('xxl') && handleSize('xxl')}
          disabled={!isSizeAvailable('xxl')}
        ><span style={{fontWeight: "bold"}}>XXL</span> Rs.699</button>
        </div>
      <div className='c-btns'>
        <button className='cart-btn' onClick={() => handleCart()}>ADD TO BAG</button>
      <button className='wish-btn'>Wishlist</button>
      </div>

      <hr/>
      
      </div>

      <Offcanvas
  isOpen={offcanvasOpen}
  toggle={toggleOffcanvas}
  direction="end"
  className="size-offcanvas"
>
  <OffcanvasHeader toggle={toggleOffcanvas}>
    Size Chart
  </OffcanvasHeader>

  <OffcanvasBody>

    <div className="size-tabs">
      <p className={isactive ? "active-tab": "inact-tab"} onClick={() => handleActive()}>Size Chart</p>
      <p className={isactive2? "active-tab":"inact-tab"} onClick={() => handleActive2()} >How to measure</p>
    </div>

   {istable && <table className="size-table">
      <thead>
        <tr>
          <th></th>
          <th>Size</th>
          <th>Chest (in)</th>
          <th>Front Length (in)</th>
          <th>Across Shoulder (in)</th>
        </tr>
      </thead>

      <tbody>
        {[
          { size: 'S', chest: 39.0, frontLength: 27.5, shoulder: 16.5 },
          { size: 'M', chest: 41.0, frontLength: 28.0, shoulder: 17.3 },
          { size: 'L', chest: 43.0, frontLength: 28.5, shoulder: 18.0 },
          { size: 'XL', chest: 45.0, frontLength: 29.0, shoulder: 18.8 },
          { size: 'XXL', chest: 47.0, frontLength: 29.5, shoulder: 19.5 },
        ].map((row) => (
          <tr
            key={row.size}
            className={selectedSize === row.size ? 'selected-row' : ''}
            onClick={() => setSelectedSize(row.size)}
            style={{ cursor: 'pointer' }}
          >
            <td>
              <input
                type="radio"
                name="size"
                checked={selectedSize === row.size}
                onChange={() => setSelectedSize(row.size)}
              />
            </td>
            <td>{row.size}</td>
            <td>{row.chest}</td>
            <td>{row.frontLength}</td>
            <td>{row.shoulder}</td>
          </tr>
        ))}
      </tbody>
    </table>}
    
  {ismeasure && <div><p className='htm-title'>How to Measure Yourself</p>

    <img className='htm-img' src={how_to_measure} alt='missing'/></div>}
    

  </OffcanvasBody>
</Offcanvas> 
    </div>


  );
};

export default Tshirt;
