import React from 'react'
import { useNavigate } from 'react-router-dom';
import '../styles/homeutility.scss';
import hbanner from '../assets/h-banner.webp';


import h_fb_1 from '../assets/h-fb-1.webp';
import h_fb_2 from '../assets/h-fb-2.webp';
import h_fb_3 from '../assets/h-fb-3.webp';
import h_fb_4 from '../assets/h-fb-4.webp';
import h_fb_5 from '../assets/h-fb-5.webp';

import getinspired from '../assets/getinspired.png'

import h_gi_1 from '../assets/h-gi-1.webp';
import h_gi_2 from '../assets/h-gi-2.webp';
import h_gi_3 from '../assets/h-gi-3.webp';


import h_nsy_1_1 from '../assets/h-nsy-1-1.webp';
import h_nsy_1_2 from '../assets/h-nsy-1-2.webp';
import h_nsy_2_1 from '../assets/h-nsy-2-1.webp';
import h_nsy_2_2 from '../assets/h-nsy-2-2.webp';
import h_nsy_3_1 from '../assets/h-nsy-3-1.webp';
import h_nsy_3_2 from '../assets/h-nsy-3-2.webp';


const h_nsy_1 = [
   { src: h_nsy_1_1, alt:'row 1 item1'},
   { src: h_nsy_1_2, alt:'row 1 item2'}
];

const h_nsy_2 = [
   { src: h_nsy_2_1, alt:'row 2 item1'},
   { src: h_nsy_2_2, alt:'row 2 item2'}
];

const h_nsy_3 = [
   { src: h_nsy_3_1, alt:'row 3 item1'},
   { src: h_nsy_3_2, alt:'row 3 item2'}
];

const h_nsy = [h_nsy_1, h_nsy_2, h_nsy_3];

const h_gi = [h_gi_1, h_gi_2, h_gi_3];

const h_fb = [h_fb_1, h_fb_2, h_fb_3, h_fb_4, h_fb_5];

const Homeutilities = () => {
   const navigate = useNavigate();

  return (
    <div className='home-container'>
      <div className='img-holder'>
         <img src={hbanner} alt='home banner'/>
      </div>
     

     <div className='second-section'>
        <div className='nice-to-see'>
         <h2 className='nsy-title'>nice to see you come in</h2>
         <div className='nice-grid'>
            {h_nsy.map((Row, index) => (
               <div key={index} className='nice-grid-row'>
                   {Row.map((img, itemIndex) => (
                      <img 
                      key={itemIndex}
                      src={img.src}
                      className='nice-grid-img'
                      alt={img.alt}/>
                   ))}
               </div>

            ))}
                </div>
         </div>

         <div className='side-contents'>
            <p onClick={() => navigate('./furnishing')} className='side-main'>Furnishings & Bed Linen</p>

            <div>
               <p>Bed Sheets</p>
               <p>Bedding Sets & Bed Covers</p>
               <p>Blankets, Quilts & Dohars</p>
               <p>Pillows & Pillow Covers</p>
               <p>Cushions & Cushion Covers</p>
               <p>Curtains</p>
               <p>Mats & Dhurries</p>
               <p>Carpets</p>
            </div>
            
           <p className='side-main'>Bath & Bed Linen</p>
             
             <div>
               <p>Towels & Towel Sets</p>
               <p>Bath Robes</p>
               <p>Bathroom Accessories</p>
               <p>Shower Curtains</p>
               <p>Bath Rugs</p>
             </div>
            <p className='side-main'>Home Décor</p>

            <div>
               <p>Pooja Essentials</p>
               <p>Laptop Table</p>
               <p>Ottomans</p>
               <p>Artificial Flowers & Plants</p>
               <p>Candles & Candle Holders</p>
               <p>Clocks</p>
               <p>Planters & Garden Accessories</p>
               <p>Home Fragrances</p>
               <p>Mirrors</p>
               <p>Wall Art</p>
               <p>Wall Décor</p>
               <p>Wall Shelves</p>
               <p>Showpieces & Vases</p>
            </div>
           
              <p className='side-main'> Lamps & Lighting</p>
              <div>
               <p>Floor Lamps</p>
               <p>Table Lamps</p>
               <p>Wall Lamp & String Lights</p>
               <p>Bathroom Lights & Outdoor Lamps</p>
               <p>Ceiling Lamps</p>
              </div>
            
              <p className='side-main'>Kitchen & Table</p>
              <div>
               <p>Dinnerware</p>
               <p>Cups & Mugs</p>
               <p>Water Bottles</p>
               <p>Bakeware</p>
               <p>Trays & Serveware</p>
               <p>Bar & Drinkware</p>
               <p>Cookware & Kitchen Tools</p>
               <p>Kitchen Storage</p>
               <p>Table Covers & Furnishings</p>
              </div>

             <p className='side-main'>Storage & Organisers</p>
             <div>
               <p>Organisers</p>
               <p>Hooks & Holders</p>
             </div>

         </div>
     </div>
     

        <div className='get-inspired'>

         <div className='g-ins'>
            <img src={getinspired} alt='missing'/>
         </div>

        <div className='gi-row'>
         {h_gi.map((img, index) => (
            <img key={index} src={img} alt='img-missing' className='gi-img'/>
         ))}

        </div>
       </div>

        <div className='fb'>
           <h3 className='fb-title'>featured brands</h3>
           <div className='fb-row'>
              {h_fb.map((img, itemindex) => (
               <img key={itemindex} src={img} alt='missing' className='fb-img'/>
              ))}
           </div>
        </div>
    </div>
  )
}

export default Homeutilities